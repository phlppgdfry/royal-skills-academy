import { z } from "zod";
const text = z.string().max(180);
const base = {
  recordId: z.uuid(),
  version: z.literal(1),
  ventureId: z.string().regex(/^[a-zA-Z0-9][a-zA-Z0-9._:-]{0,99}$/),
  kind: z.enum(["practice", "real"]),
  review: text,
};
const option = z.enum(["a", "b", "c"]);
export const marketingDraftSchema = z
  .discriminatedUnion("worksheet", [
    z
      .object({
        ...base,
        worksheet: z.literal("positioning"),
        segment: text,
        problem: text,
        alternative: text,
        difference: text,
        evidence: text,
        unknowns: text,
      })
      .strict(),
    z
      .object({
        ...base,
        worksheet: z.literal("messages"),
        audience: text,
        variants: z
          .array(
            z.object({ claim: text, evidence: text, limits: text }).strict(),
          )
          .length(3),
        selected: option,
        reason: text,
      })
      .strict(),
    z
      .object({
        ...base,
        worksheet: z.literal("channels"),
        behavior: text,
        options: z
          .array(
            z
              .object({ channel: text, effort: text, assumption: text })
              .strict(),
          )
          .length(3),
        chosen: option,
        route: text,
      })
      .strict(),
    z
      .object({
        ...base,
        worksheet: z.literal("experiment"),
        audience: text,
        hypothesis: text,
        metric: text,
        denominator: text,
        start: z.union([z.literal(""), z.iso.date()]),
        end: z.union([z.literal(""), z.iso.date()]),
        plannedCount: z.number().int().nonnegative().max(1e9).nullable(),
        budget: z.number().finite().nonnegative().max(1e9).nullable(),
        effort: text,
        rule: text,
        confounders: text,
      })
      .strict(),
  ])
  .superRefine((d, ctx) => {
    if (d.worksheet === "experiment" && d.start && d.end && d.start > d.end)
      ctx.addIssue({
        code: "custom",
        message: "De einddatum ligt vóór de startdatum.",
      });
  });
export type MarketingDraft = z.infer<typeof marketingDraftSchema>;
export type Worksheet = MarketingDraft["worksheet"];
export const sheets: { id: Worksheet; title: string; missionId: string }[] = [
  { id: "positioning", title: "Positionering", missionId: "king-w05-mission" },
  { id: "messages", title: "Drie boodschappen", missionId: "king-w06-mission" },
  { id: "channels", title: "Kanaalkeuze", missionId: "king-w07-mission" },
  { id: "experiment", title: "Experimentplan", missionId: "king-w08-mission" },
];
export const marketingEntityId = (d: {
  recordId: string;
  worksheet: Worksheet;
}) => `marketing-lab:${d.recordId}:${d.worksheet}`;
export function getMarketingNotes<T extends { entityId: string; text: string }>(
  notes: T[],
  ventureId: string,
) {
  return notes.filter(
    (n) =>
      n.entityId.startsWith("marketing-lab:") &&
      parseMarketingNote(n.text).ventureId === ventureId,
  );
}
export function parseMarketingNote(raw: string) {
  return marketingDraftSchema.parse(JSON.parse(raw));
}
export function validateMarketingNote(entityId: string, raw: string) {
  try {
    return marketingEntityId(parseMarketingNote(raw)) === entityId;
  } catch {
    return false;
  }
}
export function draftToFields(d: MarketingDraft): Record<string, string> {
  const result: Record<string, string> = {};
  const walk = (value: unknown, path: string) => {
    if (Array.isArray(value)) value.forEach((v, i) => walk(v, `${path}.${i}`));
    else if (value !== null && typeof value === "object")
      Object.entries(value).forEach(([k, v]) =>
        walk(v, path ? `${path}.${k}` : k),
      );
    else result[path] = value === null ? "" : String(value);
  };
  walk(d, "");
  return result;
}
export function fieldsToDraft(
  worksheet: Worksheet,
  ventureId: string,
  kind: "practice" | "real",
  fields: Record<string, string>,
): MarketingDraft {
  const t = (k: string) => fields[k] ?? "";
  const num = (k: string) => {
    const s = t(k).trim();
    if (!s) return null;
    if (!/^\d+(?:[.,]\d+)?$/.test(s))
      throw new Error("Gebruik een niet-negatief getal of leeg voor onbekend.");
    return Number(s.replace(",", "."));
  };
  const b = {
    recordId: fields.recordId || crypto.randomUUID(),
    version: 1,
    ventureId,
    worksheet,
    kind,
    review: t("review"),
  };
  let value: unknown;
  if (worksheet === "positioning")
    value = {
      ...b,
      segment: t("segment"),
      problem: t("problem"),
      alternative: t("alternative"),
      difference: t("difference"),
      evidence: t("evidence"),
      unknowns: t("unknowns"),
    };
  else if (worksheet === "messages")
    value = {
      ...b,
      audience: t("audience"),
      variants: [0, 1, 2].map((i) => ({
        claim: t(`variants.${i}.claim`),
        evidence: t(`variants.${i}.evidence`),
        limits: t(`variants.${i}.limits`),
      })),
      selected: t("selected") || "a",
      reason: t("reason"),
    };
  else if (worksheet === "channels")
    value = {
      ...b,
      behavior: t("behavior"),
      options: [0, 1, 2].map((i) => ({
        channel: t(`options.${i}.channel`),
        effort: t(`options.${i}.effort`),
        assumption: t(`options.${i}.assumption`),
      })),
      chosen: t("chosen") || "a",
      route: t("route"),
    };
  else
    value = {
      ...b,
      audience: t("audience"),
      hypothesis: t("hypothesis"),
      metric: t("metric"),
      denominator: t("denominator"),
      start: t("start"),
      end: t("end"),
      plannedCount: num("plannedCount"),
      budget: num("budget"),
      effort: t("effort"),
      rule: t("rule"),
      confounders: t("confounders"),
    };
  const result = marketingDraftSchema.safeParse(value);
  if (!result.success)
    throw new Error(
      result.error.issues.find((i) => i.code === "custom")?.message ??
        "Controleer datums, aantallen en veldlengtes (maximaal 180 tekens).",
    );
  if (JSON.stringify(result.data).length > 4000)
    throw new Error(
      "Het werkblad is samen te lang. Kort enkele velden in; je open invoer blijft behouden.",
    );
  return result.data;
}
export function missingFields(d: MarketingDraft) {
  return Object.entries(draftToFields(d))
    .filter(
      ([k, v]) =>
        !["version", "ventureId", "worksheet", "kind", "budget"].includes(k) &&
        !v.trim(),
    )
    .map(([k]) => k);
}
function fieldLabel(key: string) {
  const names: Record<string, string> = {
    segment: "Segment",
    problem: "Probleem",
    alternative: "Alternatieven",
    difference: "Relevant verschil",
    evidence: "Bewijs",
    unknowns: "Onbekenden",
    audience: "Doelgroep",
    selected: "Gekozen boodschap",
    reason: "Reden en begripstoets",
    behavior: "Doelgroepgedrag",
    chosen: "Gekozen kanaal",
    route: "Route",
    hypothesis: "Hypothese",
    metric: "Primaire teller",
    denominator: "Noemer en cohort",
    start: "Beginperiode",
    end: "Eindperiode",
    plannedCount: "Gepland aantal",
    budget: "Budgetaanname EUR",
    effort: "Inspanning",
    rule: "Vooraf gekozen beslisregel",
    confounders: "Verstoringen",
    review: "Zelfreview",
  };
  const variant = key.match(/^variants\.(\d)\.(claim|evidence|limits)$/);
  if (variant)
    return `Boodschap ${String.fromCharCode(65 + Number(variant[1]))} · ${{ claim: "Belofte", evidence: "Bewijs", limits: "Grenzen" }[variant[2]]}`;
  const channel = key.match(/^options\.(\d)\.(channel|effort|assumption)$/);
  if (channel)
    return `Kanaal ${String.fromCharCode(65 + Number(channel[1]))} · ${{ channel: "Route", effort: "Inspanning", assumption: "Aannames" }[channel[2]]}`;
  return names[key] ?? key;
}
export function marketingSummary(d: MarketingDraft) {
  const title = sheets.find((s) => s.id === d.worksheet)!.title;
  return (
    `${title} · ${d.kind === "practice" ? "fictieve oefening" : "eigen gegevens, zelfgerapporteerd"}\n` +
    Object.entries(draftToFields(d))
      .filter(
        ([k]) =>
          !["version", "recordId", "ventureId", "worksheet", "kind"].includes(
            k,
          ),
      )
      .map(
        ([k, v]) => `${fieldLabel(k)}: ${v || "onbekend / nog niet ingevuld"}`,
      )
      .join("\n")
  );
}
export function fictionalDraft(worksheet: Worksheet, ventureId: string) {
  const examples: Record<Worksheet, Record<string, string>> = {
    positioning: {
      segment: "Vrijwilligers die hun eerste buurtactiviteit plannen.",
      problem: "Hypothese: taakafspraken zijn verspreid over een chat.",
      alternative: "Chatgroep, papier of niets veranderen.",
      difference: "Eén invulbare lijst met eigenaar en datum per taak.",
      evidence:
        "Een fictief productvoorbeeld toont de velden; geen effectmeting.",
      unknowns:
        "Behoefte, bereikbaarheid en gebruiksgemak nog niet onderzocht.",
      review:
        "Zelfreview: segment en levering concreet; effect en koopvraag blijven open.",
    },
    messages: {
      audience:
        "Eerste buurtorganisatoren, hetzelfde aanbod voor alle varianten.",
      "variants.0.claim": "Zet bij elke taak een eigenaar en datum.",
      "variants.0.evidence": "Voorbeeld van de aanwezige velden.",
      "variants.0.limits": "Team vult zelf in; geen bewezen effect.",
      "variants.1.claim":
        "Bekijk afgesproken taken op één lijst naast je chat.",
      "variants.1.evidence": "Getoonde lijststructuur.",
      "variants.1.limits": "Team moet afspraken blijven bijwerken.",
      "variants.2.claim":
        "Begin je eerste buurtactiviteit met een invulbare taakindeling.",
      "variants.2.evidence": "Fictief voorbeeld van een startindeling.",
      "variants.2.limits": "Geen garantie op foutloos evenement.",
      selected: "a",
      reason: "A noemt een concrete handeling die we op begrip kunnen toetsen.",
      review:
        "Zelfreview: dezelfde doelgroep en levering; geen verzonnen testimonials.",
    },
    channels: {
      behavior:
        "Hypothese: nieuwe organisatoren zoeken voorbeelden bij het voorbereiden.",
      "options.0.channel": "Voorbeeldpagina bij een informatievraag.",
      "options.0.effort": "Twee uur conceptwerk; onderhoud nog onbekend.",
      "options.0.assumption": "Zoekvraag en vindbaarheid onbekend.",
      "options.1.channel": "Passende gemeenschap, alleen met passende toegang.",
      "options.1.effort": "Afstemming en beheer vragen tijd.",
      "options.1.assumption": "Toegang en behoefte nog niet bevestigd.",
      "options.2.channel": "Advertentieconcept, nog niet uitvoeren.",
      "options.2.effort": "Budget en productietijd nog onbekend.",
      "options.2.assumption": "Kosten en relevante reacties niet onderzocht.",
      chosen: "a",
      route:
        "Informatievraag → voorbeeld → productuitleg → vrijwillige vervolgstap.",
      review:
        "Zelfreview: eerst begrip onderzoeken, geen kanaalresultaat claimen.",
    },
    experiment: {
      audience:
        "Drie vrijwillige oefenpersonen passend bij eerste buurtorganisatoren.",
      hypothesis:
        "Kijkers kunnen eigenaar en datum van een taak correct uitleggen.",
      metric: "Aantal kijkers dat beide velden correct uitlegt.",
      denominator:
        "Aantal deelnemers dat het voorbeeld werkelijk zag; gepland en bereikt apart loggen.",
      start: "2026-12-07",
      end: "2026-12-13",
      plannedCount: "3",
      budget: "0",
      effort:
        "Maximaal twee uur voorbereiding en gesprekken; geen live distributie.",
      rule: "Bij minstens 2 van 3 duidelijke reacties een gebruikstest overwegen; anders uitleg herschrijven. Eigen leervuistregel.",
      confounders:
        "Kleine geselecteerde groep, bekenden, hints en concept in plaats van echt gebruik.",
      review:
        "Zelfreview: begripstest, geen marktvalidatie. Plan is fictief en wordt niet automatisch uitgevoerd.",
    },
  };
  return fieldsToDraft(worksheet, ventureId, "practice", examples[worksheet]);
}
