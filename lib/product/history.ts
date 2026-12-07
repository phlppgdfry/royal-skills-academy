import {
  changedCriteria,
  completeExperiment,
  parseProductNote,
  validProductNote,
  type ProductDraft,
} from "./drafts";
// Structural event type avoids a runtime dependency on the progress schema.
type Event = {
  id: string;
  type: string;
  entityId: string;
  occurredAt: string;
  payload: unknown;
};
export function productHistory(events: Event[], ventureId: string) {
  return events.flatMap((e) => {
    if (
      e.type !== "reflection-saved" ||
      !e.entityId.startsWith("product-lab:") ||
      typeof e.payload !== "object" ||
      e.payload === null ||
      !("text" in e.payload) ||
      typeof e.payload.text !== "string" ||
      !validProductNote(e.entityId, e.payload.text)
    )
      return [];
    const draft = parseProductNote(e.payload.text);
    return draft.ventureId === ventureId
      ? [
          {
            eventId: e.id,
            entityId: e.entityId,
            occurredAt: e.occurredAt,
            draft,
          },
        ]
      : [];
  });
}
export function productHistoryErrors(events: Event[]) {
  const errors: string[] = [];
  const earlier = new Map<string, { entityId: string; draft: ProductDraft }>();
  const latest = new Map<string, ProductDraft>();
  for (const e of events) {
    if (e.type !== "reflection-saved" || !e.entityId.startsWith("product-lab:"))
      continue;
    const p = e.payload as { text: string };
    if (!validProductNote(e.entityId, p.text)) continue;
    const d = parseProductNote(p.text),
      before = latest.get(e.entityId);
    if (
      before &&
      (before.ventureId !== d.ventureId || before.worksheet !== d.worksheet)
    )
      errors.push(
        "Een productwerkblad mag niet naar een andere venture of werkvorm verschuiven.",
      );
    if (
      d.worksheet === "experiment" &&
      before?.worksheet === "experiment" &&
      changedCriteria(before, d).length &&
      !d.revisionReason.trim()
    )
      errors.push(
        "Geef een reden voor de criteriumwijziging; de eerdere versie blijft bewaard.",
      );
    if (d.worksheet === "decision" && d.experimentEventId) {
      const ref = earlier.get(d.experimentEventId);
      if (
        !ref ||
        ref.draft.worksheet !== "experiment" ||
        ref.draft.ventureId !== d.ventureId
      )
        errors.push(
          "Kies een eerder bewaarde proefversie van dezelfde venture.",
        );
      else if (d.execution === "performed" && !completeExperiment(ref.draft))
        errors.push(
          "Een resultaat vraagt eerst een volledig bewaard proefplan met criteria en grenzen.",
        );
    }
    earlier.set(e.id, { entityId: e.entityId, draft: d });
    latest.set(e.entityId, d);
  }
  return errors;
}
