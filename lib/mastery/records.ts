import { z } from "zod";
import { arenaResult } from "./arena";
export const capstoneStages = [
  { id: 1, week: 49, title: "Voorstel en baseline", fields: ["Probleem, segment en huidig alternatief", "Baseline met bron/datum; wat blijft onbekend?", "Proefplan, tijd/budget en oorspronkelijke beslisregel"] },
  { id: 2, week: 50, title: "Aanbod en praktijkproef", fields: ["Aanbod, belofte en passend kanaal", "Log: gepland, uitgevoerd, noemers en datums", "Uitkomsten, tegenbewijs en beperking"] },
  { id: 3, week: 51, title: "Economie en uitvoering", fields: ["Rekenbijlage: prijs, kosten, eigen tijd, kas en perioden", "Proces, kwaliteitsgrens, eigenaar en terugval", "Besluitmemo: alternatieven, middelen en review"] },
  { id: 4, week: 52, title: "Portfolio en verdediging", fields: ["Claims gekoppeld aan bewijs en baseline", "Sterkste tegenargument en wat onbekend blijft", "Vervolgbesluit met reden, grenzen en reviewdatum"] },
] as const;
export const capstoneCriteria = [
  { id: "evidence", title: "Bewijskwaliteit", anchor: "Bron/datum, herkomst en bereik van claims zijn controleerbaar." },
  { id: "coherence", title: "Samenhang", anchor: "Probleem, aanbod, acquisitie en uitvoering sluiten op elkaar aan." },
  { id: "execution", title: "Uitvoering", anchor: "Gepland en uitgevoerd zijn gescheiden; uitgevoerde handelingen of een onderbouwde stop zijn gedocumenteerd." },
  { id: "uncertainty", title: "Onzekerheid", anchor: "Aannames, tegenbewijs en alternatieve verklaringen zijn zichtbaar." },
  { id: "economics", title: "Financiële logica", anchor: "Kostenafbakening, eigen tijd, kas en perioden zijn consequent." },
  { id: "reflection", title: "Reflectie", anchor: "Oorspronkelijke criteria blijven intact; vervolg en verbetering zijn onderbouwd." },
] as const;
const id = z.string().regex(/^[a-zA-Z0-9][a-zA-Z0-9._:-]{0,99}$/);
const field = z.string().max(600);
const criteria = z.array(z.object({ id: z.enum(["evidence", "coherence", "execution", "uncertainty", "economics", "reflection"]), score: z.number().int().min(0).max(4), evidence: z.string().max(160) }).strict()).length(6).refine(rows => new Set(rows.map(r => r.id)).size === 6, "Zes unieke criteria vereist.");
export const masterySchema = z.discriminatedUnion("mode", [
  z.object({ version: z.literal(1), mode: z.literal("arena"), recordId: z.uuid(), ventureId: id.nullable(), path: z.array(z.string()).length(3), reflection: z.string().trim().min(1).max(1200) }).strict().refine(d => { try { return arenaResult(d.path).complete; } catch { return false; } }, "Ongeldig arenapad."),
  z.object({ version: z.literal(1), mode: z.literal("capstone"), recordId: z.uuid(), ventureId: id, stage: z.number().int().min(1).max(4), status: z.enum(["draft", "ready"]), kind: z.enum(["practice", "real", "mixed"]), fields: z.array(field).length(3), sources: z.string().max(400), assumptions: z.string().max(400), decision: z.enum(["pending", "continue", "adapt", "stop"]), criteria: criteria.optional() }).strict().superRefine((d, ctx) => {
    if (d.status === "ready" && (![...d.fields, d.sources, d.assumptions].every(v => v.trim()) || (d.stage === 4 && (d.decision === "pending" || !d.criteria?.every(r => r.evidence.trim()))))) ctx.addIssue({ code: "custom", message: "Een volledige fase vraagt drie velden, bronnen en aannames; verdediging ook besluit en zes onderbouwde zelfscores." });
    if (d.stage !== 4 && d.criteria) ctx.addIssue({ code: "custom", message: "Rubric hoort bij fase vier." });
  }),
]).refine(d => JSON.stringify(d).length <= 4000, "Maximaal 4000 tekens per vastlegging.");
export type MasteryRecord = z.infer<typeof masterySchema>;
export type CapstoneRecord = Extract<MasteryRecord, { mode: "capstone" }>;
export const masteryId = (d: { recordId: string }) => `mastery:${d.recordId}`;
export const parseMastery = (raw: string) => masterySchema.parse(JSON.parse(raw));
export function validMastery(entityId: string, raw: string) { try { return masteryId(parseMastery(raw)) === entityId; } catch { return false; } }
type ReflectionEvent = { id: string; entityId: string; type: string; occurredAt: string; payload: object };

// Snapshot chronology comes from the event log, never from display-note ordering.
export function masteryHistory(events: readonly ReflectionEvent[]) {
  return events.flatMap(event => {
    if (event.type !== "reflection-saved" || !event.entityId.startsWith("mastery:") || !("text" in event.payload) || typeof event.payload.text !== "string") return [];
    return [{ id: event.id, entityId: event.entityId, updatedAt: event.occurredAt, data: parseMastery(event.payload.text) }];
  });
}

export function masteryHistoryErrors(events: readonly ReflectionEvent[]) {
  const seen = new Set<string>();
  const errors: string[] = [];
  for (const event of events) {
    if (event.type !== "reflection-saved" || !event.entityId.startsWith("mastery:")) continue;
    if (seen.has(event.entityId)) errors.push("Een masteryvastlegging is onveranderlijk; bewaar een nieuwe versie.");
    seen.add(event.entityId);
  }
  return errors;
}

export function capstoneResult(records: CapstoneRecord[]) {
  if (new Set(records.map(d => d.ventureId)).size > 1) throw Error("Beoordeel één venture tegelijk.");
  const latest = capstoneStages.map(s => records.filter(d => d.stage === s.id).at(-1));
  const completed = latest.filter(d => d?.status === "ready").length;
  const final = latest[3];
  const finalIndex = final ? records.indexOf(final) : -1;
  const needsDefenseReview = Boolean(final && latest.slice(0, 3).some(d => d && records.indexOf(d) > finalIndex));
  const score = final?.criteria?.reduce((sum, r) => sum + r.score, 0) ?? null;
  return {
    latest, completed, score, needsDefenseReview,
    passed: !needsDefenseReview && completed === 4 && score !== null && score >= 18 && Boolean(final?.criteria?.every(r => r.score > 0 && r.evidence.trim())),
    kind: latest.every(d => d === undefined) ? "Nog geen bewijs vastgelegd" : latest.some(d => d?.kind !== "real") ? "Oefening of gemengd" : "Werkelijk, zelfgerapporteerd",
  };
}
