import { z } from "zod";
import {
  parseDecimal,
  parseCount,
  isMoney,
  type Period,
  type Scenario,
} from "./math";
const text = z.string().max(180),
  date = z.union([z.literal(""), z.iso.date()]);
const money = z
  .number()
  .finite()
  .min(0)
  .max(1e9)
  .refine((n) => isMoney(n), "Maximaal twee decimalen.")
  .nullable();
const count = z.number().int().min(0).max(1e6).nullable();
const scenarioSchema = z
  .object({
    price: money,
    cogsPerUnit: money,
    otherVariablePerUnit: money,
    fixedCosts: money,
    units: count,
    cash: money,
    receipts: money,
    payments: money,
    acquisitionSpend: money,
    newCustomers: count,
    contributionPerCustomer: z
      .number()
      .finite()
      .min(-1e9)
      .max(1e9)
      .refine((n) => isMoney(n, true))
      .nullable(),
    ltvPeriods: z.number().int().min(0).max(120).nullable(),
  })
  .strict();
export const financeDraftSchema = z
  .object({
    version: z.literal(1),
    recordId: z.uuid(),
    ventureId: z.string().regex(/^[a-zA-Z0-9][a-zA-Z0-9._:-]{0,99}$/),
    kind: z.enum(["practice", "real"]),
    currency: z.literal("EUR"),
    taxTreatment: z.literal("excluded-learning"),
    period: z.enum(["week", "month", "year"]),
    start: date,
    end: date,
    costDefinition: text,
    source: text,
    scenarios: z.array(scenarioSchema).length(3),
    cashOpening: money,
    cashStart: date,
    weeks: z
      .array(z.object({ receipts: money, payments: money }).strict())
      .length(13),
    npv: z
      .object({
        investment: money,
        ratePercent: z.number().finite().min(-100).max(10000).nullable(),
        periods: z.number().int().min(1).max(3),
        cashflows: z
          .array(
            z
              .number()
              .finite()
              .min(-1e9)
              .max(1e9)
              .refine((n) => isMoney(n, true))
              .nullable(),
          )
          .length(3),
      })
      .strict(),
    decision: z.enum(["pending", "continue", "adjust", "stop"]),
    reason: text,
    unknowns: text,
    review: text,
  })
  .strict();
export type FinanceDraft = z.infer<typeof financeDraftSchema>;
export const financeEntityId = (d: { recordId: string }) =>
  `finance-lab:${d.recordId}`;
export const parseFinanceNote = (raw: string) =>
  financeDraftSchema.parse(JSON.parse(raw));
export function validFinanceNote(entityId: string, raw: string) {
  try {
    return financeEntityId(parseFinanceNote(raw)) === entityId;
  } catch {
    return false;
  }
}
export function financeNotes<T extends { entityId: string; text: string }>(
  notes: T[],
  ventureId: string,
) {
  return notes.filter(
    (n) =>
      n.entityId.startsWith("finance-lab:") &&
      parseFinanceNote(n.text).ventureId === ventureId,
  );
}
export function financeFields(d: FinanceDraft): Record<string, string> {
  const result: Record<string, string> = {};
  const walk = (v: unknown, path: string) => {
    if (Array.isArray(v)) v.forEach((value, i) => walk(value, `${path}.${i}`));
    else if (v !== null && typeof v === "object")
      Object.entries(v).forEach(([k, value]) =>
        walk(value, path ? `${path}.${k}` : k),
      );
    else
      result[path] =
        v === null
          ? ""
          : typeof v === "number"
            ? String(v).replace(".", ",")
            : String(v);
  };
  walk(d, "");
  return result;
}
export const scenarioKeys = [
  "price",
  "cogsPerUnit",
  "otherVariablePerUnit",
  "fixedCosts",
  "units",
  "cash",
  "receipts",
  "payments",
  "acquisitionSpend",
  "newCustomers",
  "contributionPerCustomer",
  "ltvPeriods",
] as const;
export function financeFromFields(
  ventureId: string,
  recordId: string,
  kind: "practice" | "real",
  fields: Record<string, string>,
) {
  const t = (k: string) => fields[k] ?? "",
    m = (k: string, signed = false) => parseDecimal(t(k), signed),
    c = (k: string) => parseCount(t(k));
  const scenarios: Scenario[] = [0, 1, 2].map(
    (i) =>
      Object.fromEntries(
        scenarioKeys.map((k) => [
          k,
          ["units", "newCustomers", "ltvPeriods"].includes(k)
            ? c(`scenarios.${i}.${k}`)
            : m(`scenarios.${i}.${k}`, k === "contributionPerCustomer"),
        ]),
      ) as Scenario,
  );
  const value = {
    version: 1,
    recordId,
    ventureId,
    kind,
    currency: "EUR",
    taxTreatment: "excluded-learning",
    period: t("period") || "month",
    start: t("start"),
    end: t("end"),
    costDefinition: t("costDefinition"),
    source: t("source"),
    scenarios,
    cashOpening: m("cashOpening"),
    cashStart: t("cashStart"),
    weeks: Array.from({ length: 13 }, (_, i) => ({
      receipts: m(`weeks.${i}.receipts`),
      payments: m(`weeks.${i}.payments`),
    })),
    npv: {
      investment: m("npv.investment"),
      ratePercent: m("npv.ratePercent", true),
      periods: Number(t("npv.periods") || 2),
      cashflows: [0, 1, 2].map((i) => m(`npv.cashflows.${i}`, true)),
    },
    decision: t("decision") || "pending",
    reason: t("reason"),
    unknowns: t("unknowns"),
    review: t("review"),
  };
  const result = financeDraftSchema.safeParse(value);
  if (!result.success)
    throw new Error(
      result.error.issues[0]?.message ??
        "Controleer bedragen, datums en aantallen.",
    );
  if (JSON.stringify(result.data).length > 4000)
    throw new Error(
      "Het rekenblad is samen te lang; kort de toelichtingen in. Je invoer blijft staan.",
    );
  return result.data;
}
export function financeFixture(
  ventureId: string,
  recordId = crypto.randomUUID(),
): FinanceDraft {
  const s = (
    price: number,
    cogsPerUnit: number,
    otherVariablePerUnit: number,
    fixedCosts: number,
    units: number,
    receipts: number,
    payments: number,
  ) => ({
    price,
    cogsPerUnit,
    otherVariablePerUnit,
    fixedCosts,
    units,
    cash: 30000,
    receipts,
    payments,
    acquisitionSpend: 1200,
    newCustomers: 6,
    contributionPerCustomer: 50,
    ltvPeriods: 8,
  });
  return financeDraftSchema.parse({
    version: 1,
    recordId,
    ventureId,
    kind: "practice",
    currency: "EUR",
    taxTreatment: "excluded-learning",
    period: "month",
    start: "2026-10-01",
    end: "2026-10-31",
    costDefinition:
      "COGS variabel; overige variabele kosten apart. Vaste kosten bevatten acquisitie: niet dubbel aftrekken. Rente, afschrijving en belastingen buiten model.",
    source:
      "Fictieve losse stressaannames, geen sluitende administratie of bedrijfsdata. Kas en CAC zijn aparte aannames; geen bewijs van kanaalwerking.",
    scenarios: [
      s(100, 30, 10, 3000, 50, 3000, 8000),
      s(110, 25, 10, 3000, 60, 7000, 6000),
      s(90, 35, 15, 3300, 40, 2000, 9000),
    ],
    cashOpening: 5000,
    cashStart: "2026-10-05",
    weeks: Array.from({ length: 13 }, (_, i) => ({
      receipts: i === 0 ? 1000 : i === 1 ? 500 : 1000,
      payments: i === 0 ? 1500 : i === 1 ? 2000 : 900,
    })),
    npv: {
      investment: 1000,
      ratePercent: 10,
      periods: 2,
      cashflows: [600, 600, null],
    },
    decision: "pending",
    reason:
      "Onderzoek welke prijs-, volume- of inningsaanname het besluit kantelt; geen automatische investering.",
    unknowns:
      "Vraag, echte kosten, klantduur, betaalgedrag en belastingeffecten onbekend.",
    review:
      "Zelfreview: definities gelijk, scenario’s fictief, winst en kas apart; geen professionele goedkeuring.",
  });
}
export function financeSummary(d: FinanceDraft) {
  return (
    `Finance Lab · ${d.kind === "practice" ? "fictieve oefening" : "eigen gegevens, zelfgerapporteerd"}\nEUR exclusief belastingen; ${periodLabel(d.period)} ${d.start || "onbekend"}–${d.end || "onbekend"}\nKostendefinitie: ${d.costDefinition || "nog open"}\nBron: ${d.source || "nog open"}\n` +
    d.scenarios
      .map(
        (s, i) =>
          `${["Base", "Upside", "Downside"][i]}: prijs ${s.price ?? "onbekend"}, COGS/eenheid ${s.cogsPerUnit ?? "onbekend"}, overige variabele/eenheid ${s.otherVariablePerUnit ?? "onbekend"}, vaste kosten ${s.fixedCosts ?? "onbekend"}, volume ${s.units ?? "onbekend"}, ontvangsten ${s.receipts ?? "onbekend"}, betalingen ${s.payments ?? "onbekend"}`,
      )
      .join("\n") +
    `\nKasplan: start ${d.cashStart || "onbekend"}, beginsaldo ${d.cashOpening ?? "onbekend"} EUR.\n` +
    d.weeks
      .map(
        (w, i) =>
          `Week ${i + 1}: ontvangst ${w.receipts ?? "onbekend"}, betaling ${w.payments ?? "onbekend"}`,
      )
      .join("\n") +
    `\nKeuze: ${{ pending: "nog geen besluit", continue: "beperkt doorgaan", adjust: "aanpassen of uitstellen", stop: "stoppen" }[d.decision]}\nReden: ${d.reason || "nog open"}\nOnbekenden: ${d.unknowns || "nog open"}\nZelfreview: ${d.review || "nog open"}`
  );
}
export const periodLabel = (p: Period) =>
  ({ week: "week", month: "maand", year: "jaar" })[p];
