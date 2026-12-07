import type { ProductDraft } from "./drafts";
export function assumptionPriority(importance: number, strength: number) {
  return importance * (3 - strength);
}
export function priceContribution(price: number | null, cost: number | null) {
  return price === null || cost === null ? null : price - cost;
}
export function retentionResult(
  d: Extract<ProductDraft, { worksheet: "retention" }>,
) {
  const issues: string[] = [];
  const days = (start: string, end: string) =>
    start && end
      ? Math.floor((Date.parse(end) - Date.parse(start)) / 86400000) + 1
      : NaN;
  if (!d.cohort.trim() || !d.definition.trim())
    issues.push("Definieer cohort en waardeactie.");
  if (!d.cohortStart || !d.cohortEnd || d.cohortStart > d.cohortEnd)
    issues.push("Vul een geldige cohortperiode in.");
  if (!d.observedThrough)
    issues.push("Vul in tot welke datum je werkelijk kon waarnemen.");
  if (d.size === null) issues.push("Cohortomvang is onbekend.");
  const lengths = d.windows.map((w) => days(w.start, w.end));
  if (lengths.some((n) => !Number.isFinite(n) || n <= 0))
    issues.push("Vul volledige geldige vervolgvensters in.");
  if (lengths.every(Number.isFinite) && lengths[0] !== lengths[1])
    issues.push(
      "Ongelijke vensterlengtes zijn niet als dezelfde reeks vergelijkbaar.",
    );
  if (
    d.windows.some((w) => w.start && d.cohortEnd && w.start <= d.cohortEnd) ||
    (d.windows[0].end &&
      d.windows[1].start &&
      d.windows[1].start <= d.windows[0].end)
  )
    issues.push(
      "Vervolgvensters moeten na het cohort liggen en niet overlappen.",
    );
  if (
    d.windows.some(
      (w) => w.returned !== null && d.size !== null && w.returned > d.size,
    )
  )
    issues.push("Een terugkeeraantal overschrijdt de vaste cohortomvang.");
  return {
    issues,
    ratios: d.windows.map((w) => ({
      returned: w.returned,
      size: d.size,
      complete: Boolean(
        w.end && d.observedThrough && w.end <= d.observedThrough,
      ),
      percent:
        issues.length ||
        !w.end ||
        !d.observedThrough ||
        w.end > d.observedThrough ||
        d.size === null ||
        d.size === 0 ||
        w.returned === null
          ? null
          : (100 * w.returned) / d.size,
    })),
  };
}
