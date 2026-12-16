import { z } from "zod";
const id = z.string().regex(/^[a-zA-Z0-9][a-zA-Z0-9._:-]{0,99}$/);
const required = (max: number) =>
  z.string().trim().min(1, "Vul ieder reflectieveld in.").max(max);
const base = {
  version: z.literal(1),
  recordId: z.uuid(),
  ventureId: id.nullable(),
};
export const guidanceSchema = z
  .discriminatedUnion("mode", [
    z
      .object({
        ...base,
        mode: z.literal("mentor"),
        lessonId: id.nullable().optional(),
        domain: z.enum([
          "queen",
          "king",
          "emperor",
          "financial",
          "leverage",
          "leadership",
          "capital",
        ]),
        need: z.enum(["understand", "practice", "evidence"]),
        goal: required(400),
        observation: required(400),
        uncertainty: required(400),
        nextStep: required(400),
      })
      .strict(),
    z
      .object({
        ...base,
        mode: z.literal("weekbrief"),
        ventureId: id,
        week: z.string().regex(/^\d{4}-W(?:0[1-9]|[1-4]\d|5[0-3])$/),
        kind: z.enum(["practice", "real", "mixed"]),
        learned: required(600),
        did: required(600),
        observed: required(600),
        decision: required(600),
        nextStep: required(300),
        confirmed: z.literal(true),
      })
      .strict(),
  ])
  .refine(
    (d) => JSON.stringify(d).length <= 4000,
    "Reflectie maximaal 4000 tekens.",
  );
export type GuidanceNote = z.infer<typeof guidanceSchema>;
export const guidanceId = (d: { recordId: string }) => `guidance:${d.recordId}`;
export const parseGuidance = (raw: string) =>
  guidanceSchema.parse(JSON.parse(raw));
export function validGuidance(entityId: string, raw: string) {
  try {
    return guidanceId(parseGuidance(raw)) === entityId;
  } catch {
    return false;
  }
}
export function guidanceSummary(d: GuidanceNote) {
  return d.mode === "mentor"
    ? `Begeleide reflectie (vaste regels, zelfgerapporteerd)\nDoel: ${d.goal}\nObservatie: ${d.observation}\nOnzeker: ${d.uncertainty}\nVolgende stap: ${d.nextStep}`
    : `Weekbrief ${d.week} · ${d.kind === "practice" ? "oefening" : d.kind === "mixed" ? "gemengd, zie eigen toelichting" : "werkelijk, zelfgerapporteerd"}\nGeleerd: ${d.learned}\nGedaan: ${d.did}\nGezien: ${d.observed}\nBesluit: ${d.decision}\nVolgende stap: ${d.nextStep}`;
}
