import { z } from "zod";

/** Drafts are inert JSON, never executable content or completed learning events. */
export function validDraftValue(value: unknown, depth = 0): boolean {
  if (depth > 8) return false;
  if (value === null || typeof value === "boolean") return true;
  if (typeof value === "number") return Number.isFinite(value);
  if (typeof value === "string") return value.length <= 16000;
  if (Array.isArray(value)) return value.length <= 256 && value.every(v => validDraftValue(v, depth + 1));
  if (typeof value !== "object") return false;
  const entries = Object.entries(value);
  return entries.length <= 256 && entries.every(([k, v]) => !["__proto__", "constructor", "prototype"].includes(k) && k.length <= 100 && validDraftValue(v, depth + 1));
}

export const draftSchema = z.object({
  scope: z.string().regex(/^[A-Za-z0-9][A-Za-z0-9:._-]{0,255}$/),
  updatedAt: z.string().datetime(),
  values: z.record(z.string().regex(/^[a-zA-Z][a-zA-Z0-9_-]{0,63}$/), z.string().max(100000).refine(raw => {
    try { return validDraftValue(JSON.parse(raw)); } catch { return false; }
  })).refine(v => Object.keys(v).length > 0 && Object.keys(v).length <= 32),
}).strict();

export type Draft = z.infer<typeof draftSchema>;

/** Restore only the shape a field can render. Submission still uses domain validation. */
export function compatibleDraft(template: unknown, value: unknown): boolean {
  if (template === null) return value === null || typeof value === "string" || typeof value === "number";
  if (Array.isArray(template)) {
    if (!Array.isArray(value)) return false;
    return template.length
      ? value.length === template.length && value.every((v, i) => compatibleDraft(template[i], v))
      : value.every(v => typeof v === "string");
  }
  if (typeof template === "object" && template !== null) {
    if (typeof value !== "object" || value === null || Array.isArray(value)) return false;
    const entries = Object.entries(template);
    if (!entries.length || entries.every(([, v]) => typeof v === "string"))
      return Object.values(value).every(v => typeof v === "string");
    return entries.every(([k, v]) => Object.hasOwn(value, k) && compatibleDraft(v, (value as Record<string, unknown>)[k]));
  }
  return typeof template === typeof value;
}

/** An unfinished worksheet may deliberately fail submission criteria (e.g. no reference yet). */
export function restorableWorksheet(template: { version: number; ventureId: string; worksheet: string }, value: unknown): boolean {
  if (!compatibleDraft(template, value) || typeof value !== "object" || !value || Array.isArray(value)) return false;
  const record = value as Record<string, unknown>;
  return record.version === template.version && record.ventureId === template.ventureId && record.worksheet === template.worksheet;
}
