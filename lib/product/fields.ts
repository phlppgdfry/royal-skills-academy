import type { ProductSheet } from "./drafts";
export type ProductField = {
  key: string;
  type?:
    | "date"
    | "number"
    | "choice"
    | "importance"
    | "strength"
    | "execution"
    | "verdict"
    | "reference";
};
export const productFieldConfig: Record<ProductSheet, ProductField[]> = {
  problem: [
    "audience",
    "context",
    "observations",
    "source",
    "alternative",
    "unknowns",
  ].map((key) => ({ key })),
  assumptions: [
    ...[0, 1, 2].flatMap((i) => [
      { key: `assumptions.${i}.claim` },
      { key: `assumptions.${i}.importance`, type: "importance" as const },
      { key: `assumptions.${i}.strength`, type: "strength" as const },
      { key: `assumptions.${i}.evidence` },
      { key: `assumptions.${i}.nextTest` },
    ]),
    { key: "selected", type: "choice" },
    { key: "reason" },
  ],
  experiment: [
    ...["hypothesis", "population", "step"].map((key) => ({ key })),
    { key: "start", type: "date" },
    { key: "end", type: "date" },
    ...[
      "outcome",
      "minEvidence",
      "stop",
      "ethics",
      "alternatives",
      "revisionReason",
    ].map((key) => ({ key })),
  ],
  pricing: [
    { key: "value" },
    { key: "alternative" },
    ...[0, 1, 2].flatMap((i) => [
      { key: `options.${i}.scope` },
      { key: `options.${i}.price`, type: "number" as const },
      { key: `options.${i}.cost`, type: "number" as const },
      { key: `options.${i}.hours`, type: "number" as const },
      { key: `options.${i}.assumption` },
    ]),
    { key: "nextTest" },
  ],
  retention: [
    { key: "cohort" },
    { key: "definition" },
    { key: "cohortStart", type: "date" },
    { key: "cohortEnd", type: "date" },
    { key: "size", type: "number" },
    { key: "observedThrough", type: "date" },
    ...[0, 1].flatMap((i) => [
      { key: `windows.${i}.start`, type: "date" as const },
      { key: `windows.${i}.end`, type: "date" as const },
      { key: `windows.${i}.returned`, type: "number" as const },
    ]),
    { key: "limitations" },
  ],
  decision: [
    { key: "experimentEventId", type: "reference" },
    { key: "execution", type: "execution" },
    { key: "result" },
    { key: "counterEvidence" },
    { key: "interpretation" },
    { key: "choice", type: "verdict" },
    { key: "nextStep" },
  ],
};
export function productLabel(key: string) {
  const labels: Record<string, string> = {
    audience: "Doelgroep en taak",
    context: "Context en probleemhypothese",
    observations: "Concrete observaties of gemarkeerde oefengevallen",
    source: "Bron en selectie",
    alternative: "Huidige alternatieven en wat goed werkt",
    unknowns: "Onbekenden en tegenvoorbeeld",
    hypothesis: "Hypothese",
    population: "Populatie en context",
    step: "Kleine teststap en eventuele begeleiding",
    start: "Begin meetperiode",
    end: "Einde meetperiode",
    outcome: "Eén primaire uitkomst met teller en noemer",
    minEvidence: "Minimum bruikbaar bewijs en doorgaancriterium",
    stop: "Stop- en aanpascriteria",
    ethics: "Ethische grenzen",
    alternatives: "Mogelijke andere verklaringen",
    revisionReason: "Reden voor wijziging van eerder bewaarde criteria",
    value: "Waardehypothese",
    nextTest: "Eerstvolgende test",
    cohort: "Vaste cohortdefinitie",
    definition: "Gelijke definitie van de waardeactie",
    size: "Cohortomvang (leeg is onbekend)",
    cohortStart: "Begin cohortperiode",
    cohortEnd: "Einde cohortperiode",
    observedThrough: "Waargenomen tot en met",
    limitations: "Beperkingen en ontbrekende gegevens",
    experimentEventId: "Eerder bewaarde proefversie",
    execution: "Uitvoeringsstatus",
    result: "Werkelijk resultaat of expliciet fictieve uitkomst",
    counterEvidence: "Tegenbewijs en wat ontbreekt",
    interpretation: "Interpretatie en alternatieve verklaring",
    choice: "Besluit",
    nextStep: "Begrensde vervolgstap",
    review: "Mijn onderbouwde zelfreview",
    selected: "Gekozen aanname",
    reason: "Waarom deze aanname eerst?",
  };
  const match = key.match(/^(assumptions|options|windows)\.(\d)\.(.+)$/);
  if (match) {
    const [, group, index, field] = match;
    const titles: Record<string, string> = {
      assumptions: "Aanname",
      options: "Prijsoptie",
      windows: "Vervolgvenster",
    };
    const sub: Record<string, string> = {
      claim: "Uitspraak",
      importance: "Belangrijkheid 1–3",
      strength: "Bewijssterkte 0–3, zelf ingeschat",
      evidence: "Feitelijk bewijs en bron",
      nextTest: "Eerstvolgende test",
      scope: "Levering en voorwaarden",
      price: "Prijs EUR (leeg is onbekend)",
      cost: "Directe leverkosten EUR (leeg is onbekend)",
      hours: "Inzet uren (leeg is onbekend)",
      assumption: "Waarde, alternatief en open aanname",
      start: "Begindatum",
      end: "Einddatum",
      returned: "Unieke terugkeerders (leeg is onbekend)",
    };
    return `${titles[group]} ${group === "windows" ? Number(index) + 1 : String.fromCharCode(65 + Number(index))} · ${sub[field] ?? field}`;
  }
  return labels[key] ?? key;
}
