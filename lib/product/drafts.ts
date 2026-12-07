import { z } from "zod";
import { productLabel } from "./fields";
const text = z.string().max(180),
  id = z.string().regex(/^[a-zA-Z0-9][a-zA-Z0-9._:-]{0,99}$/),
  date = z.union([z.literal(""), z.iso.date()]);
const amount = z.number().finite().nonnegative().max(1e9).nullable(),
  count = z.number().int().nonnegative().max(1e9).nullable();
const base = {
  version: z.literal(1),
  recordId: z.uuid(),
  ventureId: id,
  kind: z.enum(["practice", "real"]),
  review: text,
};
export const productDraftSchema = z
  .discriminatedUnion("worksheet", [
    z
      .object({
        ...base,
        worksheet: z.literal("problem"),
        audience: text,
        context: text,
        observations: text,
        source: text,
        alternative: text,
        unknowns: text,
      })
      .strict(),
    z
      .object({
        ...base,
        worksheet: z.literal("assumptions"),
        assumptions: z
          .array(
            z
              .object({
                claim: text,
                importance: z.number().int().min(1).max(3),
                strength: z.number().int().min(0).max(3),
                evidence: text,
                nextTest: text,
              })
              .strict(),
          )
          .length(3),
        selected: z.enum(["a", "b", "c"]),
        reason: text,
      })
      .strict(),
    z
      .object({
        ...base,
        worksheet: z.literal("experiment"),
        hypothesis: text,
        population: text,
        step: text,
        start: date,
        end: date,
        outcome: text,
        minEvidence: text,
        stop: text,
        ethics: text,
        alternatives: text,
        revisionReason: text,
      })
      .strict(),
    z
      .object({
        ...base,
        worksheet: z.literal("pricing"),
        value: text,
        alternative: text,
        options: z
          .array(
            z
              .object({
                scope: text,
                price: amount,
                cost: amount,
                hours: amount,
                assumption: text,
              })
              .strict(),
          )
          .length(3),
        nextTest: text,
      })
      .strict(),
    z
      .object({
        ...base,
        worksheet: z.literal("decision"),
        experimentEventId: z.union([z.literal(""), id]),
        execution: z.enum(["not-run", "performed"]),
        result: text,
        counterEvidence: text,
        interpretation: text,
        choice: z.enum(["pending", "continue", "adjust", "stop"]),
        nextStep: text,
      })
      .strict(),
    z
      .object({
        ...base,
        worksheet: z.literal("retention"),
        cohort: text,
        definition: text,
        cohortStart: date,
        cohortEnd: date,
        size: count,
        observedThrough: date,
        windows: z
          .array(z.object({ start: date, end: date, returned: count }).strict())
          .length(2),
        limitations: text,
      })
      .strict(),
  ])
  .superRefine((d, ctx) => {
    if (d.worksheet === "experiment" && d.start && d.end && d.start > d.end)
      ctx.addIssue({
        code: "custom",
        message: "De einddatum ligt vóór de startdatum.",
      });
    if (d.worksheet === "decision") {
      if (d.execution === "not-run" && d.choice !== "pending")
        ctx.addIssue({
          code: "custom",
          message:
            "Een niet-uitgevoerde proef blijft plan; kies Nog geen besluit.",
        });
      if (
        d.execution === "performed" &&
        (!d.experimentEventId ||
          !d.result.trim() ||
          !d.counterEvidence.trim() ||
          !d.interpretation.trim() ||
          !d.nextStep.trim() ||
          d.choice === "pending")
      )
        ctx.addIssue({
          code: "custom",
          message:
            "Koppel een planversie en vul resultaat, tegenbewijs, uitleg, keuze en vervolgstap in.",
        });
    }
  });
export type ProductDraft = z.infer<typeof productDraftSchema>;
export type ProductSheet = ProductDraft["worksheet"];
export type ExperimentDraft = Extract<
  ProductDraft,
  { worksheet: "experiment" }
>;
export const productSheets: {
  id: ProductSheet;
  title: string;
  missionId: string;
}[] = [
  { id: "problem", title: "Probleemkaart", missionId: "emperor-w09-mission" },
  {
    id: "assumptions",
    title: "Assumptiemap",
    missionId: "emperor-w11-mission",
  },
  { id: "experiment", title: "Proefplan", missionId: "emperor-w11-mission" },
  { id: "pricing", title: "Prijsopties", missionId: "emperor-w12-mission" },
  { id: "retention", title: "Retentie", missionId: "emperor-w13-mission" },
  {
    id: "decision",
    title: "Validatiebesluit",
    missionId: "emperor-w13-mission",
  },
];
export const productEntityId = (d: {
  recordId: string;
  worksheet: ProductSheet;
}) => `product-lab:${d.recordId}:${d.worksheet}`;
export const parseProductNote = (raw: string) =>
  productDraftSchema.parse(JSON.parse(raw));
export function validProductNote(entityId: string, raw: string) {
  try {
    return productEntityId(parseProductNote(raw)) === entityId;
  } catch {
    return false;
  }
}
export function productNotes<T extends { entityId: string; text: string }>(
  notes: T[],
  ventureId: string,
) {
  return notes.filter(
    (n) =>
      n.entityId.startsWith("product-lab:") &&
      parseProductNote(n.text).ventureId === ventureId,
  );
}
export function productFields(d: ProductDraft): Record<string, string> {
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
export function productFromFields(
  worksheet: ProductSheet,
  ventureId: string,
  kind: "practice" | "real",
  fields: Record<string, string>,
) {
  const t = (k: string) => fields[k] ?? "",
    num = (k: string) => {
      const s = t(k).trim();
      if (!s) return null;
      if (!/^\d+(?:[.,]\d+)?$/.test(s))
        throw new Error(
          "Gebruik een niet-negatief getal of leeg voor onbekend.",
        );
      return Number(s.replace(",", "."));
    };
  const b = {
    version: 1,
    recordId: fields.recordId || crypto.randomUUID(),
    ventureId,
    worksheet,
    kind,
    review: t("review"),
  };
  let value: unknown;
  if (worksheet === "problem")
    value = {
      ...b,
      audience: t("audience"),
      context: t("context"),
      observations: t("observations"),
      source: t("source"),
      alternative: t("alternative"),
      unknowns: t("unknowns"),
    };
  else if (worksheet === "assumptions")
    value = {
      ...b,
      assumptions: [0, 1, 2].map((i) => ({
        claim: t(`assumptions.${i}.claim`),
        importance: Number(t(`assumptions.${i}.importance`) || 1),
        strength: Number(t(`assumptions.${i}.strength`) || 0),
        evidence: t(`assumptions.${i}.evidence`),
        nextTest: t(`assumptions.${i}.nextTest`),
      })),
      selected: t("selected") || "a",
      reason: t("reason"),
    };
  else if (worksheet === "experiment")
    value = {
      ...b,
      hypothesis: t("hypothesis"),
      population: t("population"),
      step: t("step"),
      start: t("start"),
      end: t("end"),
      outcome: t("outcome"),
      minEvidence: t("minEvidence"),
      stop: t("stop"),
      ethics: t("ethics"),
      alternatives: t("alternatives"),
      revisionReason: t("revisionReason"),
    };
  else if (worksheet === "pricing")
    value = {
      ...b,
      value: t("value"),
      alternative: t("alternative"),
      options: [0, 1, 2].map((i) => ({
        scope: t(`options.${i}.scope`),
        price: num(`options.${i}.price`),
        cost: num(`options.${i}.cost`),
        hours: num(`options.${i}.hours`),
        assumption: t(`options.${i}.assumption`),
      })),
      nextTest: t("nextTest"),
    };
  else if (worksheet === "retention")
    value = {
      ...b,
      cohort: t("cohort"),
      definition: t("definition"),
      cohortStart: t("cohortStart"),
      cohortEnd: t("cohortEnd"),
      size: num("size"),
      observedThrough: t("observedThrough"),
      windows: [0, 1].map((i) => ({
        start: t(`windows.${i}.start`),
        end: t(`windows.${i}.end`),
        returned: num(`windows.${i}.returned`),
      })),
      limitations: t("limitations"),
    };
  else
    value = {
      ...b,
      experimentEventId: t("experimentEventId"),
      execution: t("execution") || "not-run",
      result: t("result"),
      counterEvidence: t("counterEvidence"),
      interpretation: t("interpretation"),
      choice: t("choice") || "pending",
      nextStep: t("nextStep"),
    };
  const result = productDraftSchema.safeParse(value);
  if (!result.success)
    throw new Error(
      result.error.issues.find((i) => i.code === "custom")?.message ??
        "Controleer datums, aantallen en veldlengtes (maximaal 180 tekens).",
    );
  if (JSON.stringify(result.data).length > 4000)
    throw new Error(
      "Dit werkblad is samen te lang. Kort enkele velden in; je invoer blijft staan.",
    );
  return result.data;
}
export const experimentKeys = [
  "hypothesis",
  "population",
  "step",
  "start",
  "end",
  "outcome",
  "minEvidence",
  "stop",
  "ethics",
  "alternatives",
] as const;
export function changedCriteria(
  before: ExperimentDraft,
  after: ExperimentDraft,
) {
  return experimentKeys.filter((k) => before[k] !== after[k]);
}
export function completeExperiment(d: ExperimentDraft) {
  return experimentKeys.every((k) => d[k].trim());
}
export function productSummary(d: ProductDraft, planLabel?: string) {
  return (
    `${productSheets.find((s) => s.id === d.worksheet)!.title} · ${d.kind === "practice" ? "fictieve oefening" : "eigen gegevens, zelfgerapporteerd"}\n` +
    Object.entries(productFields(d))
      .filter(
        ([k]) =>
          !["recordId", "version", "ventureId", "worksheet", "kind"].includes(
            k,
          ),
      )
      .map(
        ([k, v]) =>
          `${productLabel(k)}: ${k === "experimentEventId" ? (v ? planLabel || "Zie gekoppelde proefversie in Product Lab" : "nog geen plan gekozen") : k === "execution" ? (v === "not-run" ? "Plan, niet uitgevoerd" : "Uitgevoerd volgens invoer") : k === "choice" ? { pending: "Nog geen besluit", continue: "Doorgaan met begrensde stap", adjust: "Aanpassen", stop: "Stoppen" }[v] || v : v || "onbekend / nog open"}`,
      )
      .join("\n")
  );
}
export function productFixture(
  worksheet: ProductSheet,
  ventureId: string,
  experimentEventId = "",
  negative = false,
) {
  const values: Record<ProductSheet, Record<string, string>> = {
    problem: {
      audience: "Kleine reparatieclubs met wisselende vrijwilligers.",
      context:
        "Fictieve overdracht: Jo vraagt een collega naar de laatst uitgevoerde stap.",
      observations:
        "Oefening: bellen, een foto zoeken en een papieren kaart die soms voldoende is.",
      source: "Drie verzonnen verslagen; geen echt klantonderzoek.",
      alternative:
        "Papier, chatfoto en collegiaal overleg; die kunnen goed werken.",
      unknowns:
        "Frequentie, werkelijke hinder, toegang en betalingsbereidheid onbekend.",
      review:
        "Zelfreview: gedrag en hypothese apart; selectie en alternatieve controleverklaring open.",
    },
    assumptions: {
      "assumptions.0.claim": "Overnemers ervaren relevante informatiehinder.",
      "assumptions.0.importance": "3",
      "assumptions.0.strength": "1",
      "assumptions.0.evidence":
        "Alleen fictieve verslagen, geen werkelijk klantbewijs.",
      "assumptions.0.nextTest":
        "Een recente echte overdracht onderzoeken met toestemming.",
      "assumptions.1.claim": "De overnemer begrijpt een kaart zonder hints.",
      "assumptions.1.importance": "3",
      "assumptions.1.strength": "0",
      "assumptions.1.evidence": "Nog geen taakproef.",
      "assumptions.1.nextTest":
        "Drie passende oefenpersonen lezen een geanonimiseerde kaart.",
      "assumptions.2.claim":
        "Een afgebakende levering kan bij koper en capaciteit passen.",
      "assumptions.2.importance": "2",
      "assumptions.2.strength": "0",
      "assumptions.2.evidence": "Geen uitgaven of betaalgedrag onderzocht.",
      "assumptions.2.nextTest": "Gebruiker en betaler afzonderlijk verkennen.",
      selected: "b",
      reason:
        "Begrip heeft in dit eigen model hoge prioriteit; probleem en betaling blijven open.",
      review:
        "Zelfreview: belang × (3 − bewijs) is een ordenhulp, geen marktfitmeting.",
    },
    experiment: {
      hypothesis:
        "Passende deelnemers kunnen laatste stap en volgende verantwoordelijke zonder hints aanwijzen.",
      population:
        "Drie vrijwillige oefenpersonen, fictieve reparatieoverdracht.",
      step: "Toon één geanonimiseerde kaart; noteer taakuitvoering en alle gegeven hints.",
      start: "2026-12-07",
      end: "2026-12-13",
      outcome:
        "Aantal deelnemers dat beide velden juist aanwijst, van alle deelnemers die de taak uitvoerden.",
      minEvidence:
        "Eigen leervuistregel: minstens 2 correcte taakuitvoeringen uit 3; geen statistische zekerheid.",
      stop: "Bij onveilige handeling of benodigde gevoelige invoer stoppen; bij verwarring eerst aanpassen.",
      ethics:
        "Vrijwillige deelname, geen echte klantgegevens en geen noodzakelijke controles overslaan.",
      alternatives:
        "Selectie, hints, onbekende context en concept in plaats van werkelijk gebruik.",
      revisionReason: "",
      review: "Fictief plan; eerst bewust bewaren, geen uitvoering gestart.",
    },
    pricing: {
      value:
        "Hypothese: overdracht kan duidelijker worden; tijd en geldvoordeel onbekend.",
      alternative: "Papier en overleg; mogelijke overstaplast meenemen.",
      "options.0.scope": "Losse invulbare kaart, handmatige invoer.",
      "options.0.price": "12",
      "options.0.cost": "2",
      "options.0.hours": "",
      "options.0.assumption": "Gebruik en tijdsinzet nog onbekend.",
      "options.1.scope": "Eén begeleide inrichting, geen onbeperkte hulp.",
      "options.1.price": "40",
      "options.1.cost": "10",
      "options.1.hours": "1",
      "options.1.assumption":
        "Fictieve kosten; eigen tijd en overhead niet in bijdrage.",
      "options.2.scope":
        "Kleine afgebakende dienst, voorwaarden nog uitwerken.",
      "options.2.price": "75",
      "options.2.cost": "",
      "options.2.hours": "",
      "options.2.assumption":
        "Leverkosten onbekend, geen automatische optimale prijs.",
      nextTest:
        "De mogelijke koper en een concrete beperkte ruil onderzoeken, geen betaling starten.",
      review:
        "Zelfreview: bedragen fictief, bijdrage vóór ontbrekende kosten; geen marktprijsadvies.",
    },
    retention: {
      cohort:
        "Vijf fictieve starters uit één vaste week; geen echte gebruikers.",
      definition: "De juiste vastgelegde stap bij een overdracht terugvinden.",
      cohortStart: "2026-11-02",
      cohortEnd: "2026-11-08",
      size: "5",
      observedThrough: "2026-11-22",
      "windows.0.start": "2026-11-09",
      "windows.0.end": "2026-11-15",
      "windows.0.returned": "3",
      "windows.1.start": "2026-11-16",
      "windows.1.end": "2026-11-22",
      "windows.1.returned": "2",
      limitations:
        "Kleine groep en gelegenheid onbekend; vaste noemer en gelijke volledige vensters. Geen fitpercentage.",
      review:
        "Zelfreview: oefenratios 3/5 en 2/5, geen causaliteit of omzet bewezen.",
    },
    decision: {
      experimentEventId,
      execution: experimentEventId ? "performed" : "not-run",
      result: experimentEventId
        ? negative
          ? "Alternatieve fictieve uitkomst: 1 van 3 wees beide velden zonder hints aan; twee vonden papier voldoende."
          : "Alternatieve fictieve uitkomst: 3 van 3 wezen beide velden zonder hints aan."
        : "Nog geen proef uitgevoerd; eerst criteria bewaren.",
      counterEvidence: negative
        ? "Twee oefenpersonen hadden geen relevante hinder bij de papieren kaart."
        : "Kleine geselecteerde oefengroep; werkelijk gebruik, betaling en terugkeer onbekend.",
      interpretation: negative
        ? "De eerdere grens van 2 uit 3 is niet gehaald. Geen behoefte aannemen; huidige aanpak kan voldoende zijn."
        : "De eigen begripgrens is gehaald; dat is alleen een klein fictief begripssignaal.",
      choice: experimentEventId ? (negative ? "stop" : "continue") : "pending",
      nextStep: negative
        ? "Stop deze appuitbreiding voorlopig; alleen heroverwegen bij concreet nieuw probleembewijs."
        : "Alleen een beperkte gebruiksproef overwegen; niet opschalen en geen fit claimen.",
      review:
        "Zelfreview van fictieve uitkomst, geen werkelijk klantonderzoek of onafhankelijk oordeel.",
    },
  };
  return productFromFields(worksheet, ventureId, "practice", values[worksheet]);
}
