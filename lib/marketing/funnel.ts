export const stageNames = [
  "Bezoekers",
  "Leads",
  "Gesprekken",
  "Klanten",
] as const;
export type FunnelStage = {
  count: number | null;
  definition: string;
  start: string;
  end: string;
};
export function calculateFunnel(stages: FunnelStage[]) {
  const issues: string[] = [];
  const validDate = (s: string) =>
    /^\d{4}-\d{2}-\d{2}$/.test(s) &&
    Number.isFinite(Date.parse(s)) &&
    new Date(s).toISOString().slice(0, 10) === s;
  if (stages.length !== 4) issues.push("Vier stappen zijn nodig.");
  if (stages.some((s) => !s.definition.trim()))
    issues.push("Definieer iedere stap en gebruik één genest cohort.");
  if (
    stages.some(
      (s) => !validDate(s.start) || !validDate(s.end) || s.start > s.end,
    )
  )
    issues.push("Vul geldige begin- en einddatums in.");
  if (
    stages.some((s) => s.start !== stages[0]?.start || s.end !== stages[0]?.end)
  )
    issues.push(
      "Ongelijke perioden zijn geen gezamenlijke funnel; eerst vergelijkbaar maken.",
    );
  if (
    stages.some(
      (s) =>
        s.count !== null && (!Number.isSafeInteger(s.count) || s.count < 0),
    )
  )
    issues.push(
      "Aantallen moeten niet-negatieve gehele getallen zijn of onbekend blijven.",
    );
  const known = stages.filter((s) => s.count !== null);
  if (known.some((s, i) => i > 0 && s.count! > known[i - 1].count!))
    issues.push(
      "Een latere stap is groter dan een eerdere stap. Controleer cohort en definities.",
    );
  const pairs = [
    [0, 1],
    [1, 2],
    [2, 3],
    [0, 3],
  ];
  const ratios = pairs.map(([from, to]) => {
    const numerator = stages[to]?.count ?? null,
      denominator = stages[from]?.count ?? null;
    return {
      from,
      to,
      numerator,
      denominator,
      percent:
        issues.length ||
        numerator === null ||
        denominator === null ||
        denominator === 0
          ? null
          : (100 * numerator) / denominator,
    };
  });
  return {
    issues,
    ratios,
    smallSample: known.some((s) => s.count !== null && s.count < 30),
  };
}
