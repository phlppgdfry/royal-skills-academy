import { z } from "zod";
import { isMoney, parseDecimal } from "../finance/math";
export const scenarioNames = ["Base", "Upside", "Downside"];
const money = z
  .number()
  .finite()
  .min(-1e9)
  .max(1e9)
  .refine((n) => isMoney(n, true), "Maximaal twee decimalen.")
  .nullable();
const positive = money.refine(
  (n) => n === null || n >= 0,
  "Gebruik een niet-negatief bedrag.",
);
const alt = z
  .object({
    name: z.string().max(40),
    initial: positive,
    setupHours: positive,
    hoursPerPeriod: positive,
    flows: z.array(z.array(money).length(3)).length(3),
    risk: z.string().max(80),
    assumption: z.string().max(80),
  })
  .strict();
const evidence = z
  .object({
    request: z.string().max(60),
    missing: z.string().max(60),
    redFlag: z.string().max(60),
    stop: z.string().max(60),
    owner: z.string().max(40),
  })
  .strict();
const id = z.string().regex(/^[a-zA-Z0-9][a-zA-Z0-9._:-]{0,99}$/);
export const capitalSchema = z
  .object({
    version: z.literal(1),
    recordId: z.uuid(),
    ventureId: id,
    worksheet: z.enum(["allocation", "diligence"]),
    kind: z.enum(["practice", "real"]),
    status: z.enum(["draft", "ready"]),
    context: z.string().max(180),
    source: z.string().max(180),
    period: z.enum(["week", "month", "year"]),
    ratePeriod: z.enum(["week", "month", "year"]),
    ratePercent: money,
    periods: z.number().int().min(1).max(3),
    cash: positive,
    buffer: positive,
    alternatives: z.array(alt).length(4),
    diligence: z.array(evidence).length(3),
    decisionEventId: id.nullable(),
    choice: z.number().int().min(0).max(3).nullable(),
    reason: z.string().max(180),
    rejected: z.string().max(180),
    uncertainty: z.string().max(180),
    signals: z.string().max(180),
    reviewDate: z.union([z.literal(""), z.iso.date()]),
    review: z.string().max(160),
  })
  .strict()
  .superRefine((d, c) => {
    if (
      d.worksheet === "diligence" &&
      d.alternatives.some(
        (a) =>
          a.name ||
          a.initial !== null ||
          a.setupHours !== null ||
          a.hoursPerPeriod !== null ||
          a.risk ||
          a.assumption ||
          a.flows.flat().some((v) => v !== null),
      )
    )
      c.addIssue({
        code: "custom",
        message: "Financiële invoer hoort alleen in het allocatieblad.",
      });
    if (
      d.worksheet === "diligence" &&
      ([d.cash, d.buffer, d.ratePercent, d.choice].some((v) => v !== null) ||
        [d.reason, d.rejected, d.uncertainty, d.signals, d.reviewDate].some(
          (v) => v,
        ))
    )
      c.addIssue({
        code: "custom",
        message: "Allocatiegetallen en memo horen alleen in het allocatieblad.",
      });
    if (
      d.worksheet === "allocation" &&
      d.diligence.some((r) => Object.values(r).some((v) => v))
    )
      c.addIssue({
        code: "custom",
        message: "Diligencevragen horen in het diligencecanvas.",
      });
    if (d.status === "ready") {
      if (!d.context.trim() || !d.source.trim() || !d.review.trim())
        c.addIssue({
          code: "custom",
          message: "Vul context, bron en zelfreview in.",
        });
      if (d.worksheet === "allocation") {
        if (
          d.period !== d.ratePeriod ||
          d.ratePercent === null ||
          d.ratePercent <= -100 ||
          d.ratePercent > 10000
        )
          c.addIssue({
            code: "custom",
            message:
              "Gebruik gelijke perioden en een perioderente groter dan −100% en maximaal 10000%.",
          });
        if (
          d.alternatives.some(
            (a) =>
              !a.name.trim() ||
              !a.risk.trim() ||
              !a.assumption.trim() ||
              [
                a.initial,
                a.setupHours,
                a.hoursPerPeriod,
                ...a.flows.flatMap((row) => row.slice(0, d.periods)),
              ].some((v) => v === null),
          )
        )
          c.addIssue({
            code: "custom",
            message:
              "Beschrijf vier alternatieven met inzet, tijd, scenario-kasstromen, risico en aannames.",
          });
        if (
          d.cash === null ||
          d.buffer === null ||
          d.choice === null ||
          ![d.reason, d.rejected, d.uncertainty, d.signals, d.reviewDate].every(
            (v) => v.trim(),
          )
        )
          c.addIssue({
            code: "custom",
            message:
              "Vul kas, buffer en het volledige allocatiememo met keuze, afwijzingen, onzekerheid, signalen en reviewdatum in.",
          });
      } else if (
        d.diligence.some((r) => Object.values(r).some((v) => !v.trim()))
      )
        c.addIssue({
          code: "custom",
          message:
            "Vul per diligencevraag bewijsverzoek, ontbrekend gegeven, rode vlag, stopcriterium en eigenaar in.",
        });
    }
    if (JSON.stringify(d).length > 4000)
      c.addIssue({
        code: "custom",
        message:
          "Werkblad te lang voor één notitie; kort toelichtingen in (maximaal 4000 tekens).",
      });
  });
export type CapitalDraft = z.infer<typeof capitalSchema>;
export const capitalEntityId = (d: { recordId: string }) =>
  `capital-lab:${d.recordId}`;
export const parseCapital = (raw: string) =>
  capitalSchema.parse(JSON.parse(raw));
export function validCapital(id: string, raw: string) {
  try {
    return capitalEntityId(parseCapital(raw)) === id;
  } catch {
    return false;
  }
}
export function capitalNotes<T extends { entityId: string; text: string }>(
  notes: T[],
  ventureId: string,
) {
  return notes.filter(
    (n) =>
      n.entityId.startsWith("capital-lab:") &&
      parseCapital(n.text).ventureId === ventureId,
  );
}
export function blankCapital(
  worksheet: CapitalDraft["worksheet"],
  ventureId: string,
  recordId = crypto.randomUUID(),
): CapitalDraft {
  return {
    version: 1,
    recordId,
    ventureId,
    worksheet,
    kind: "practice",
    status: "draft",
    context: "",
    source: "",
    period: "year",
    ratePeriod: "year",
    ratePercent: null,
    periods: 2,
    cash: null,
    buffer: null,
    alternatives: Array.from({ length: 4 }, () => ({
      name: "",
      initial: null,
      setupHours: null,
      hoursPerPeriod: null,
      flows: Array.from({ length: 3 }, () => [null, null, null]),
      risk: "",
      assumption: "",
    })),
    diligence: Array.from({ length: 3 }, () => ({
      request: "",
      missing: "",
      redFlag: "",
      stop: "",
      owner: "",
    })),
    decisionEventId: null,
    choice: null,
    reason: "",
    rejected: "",
    uncertainty: "",
    signals: "",
    reviewDate: "",
    review: "",
  };
}
export function capitalFields(d: CapitalDraft): Record<string, string> {
  const result: Record<string, string> = {};
  const walk = (v: unknown, path: string) => {
    if (Array.isArray(v)) v.forEach((v, i) => walk(v, `${path}.${i}`));
    else if (v && typeof v === "object")
      Object.entries(v).forEach(([k, v]) => walk(v, path ? `${path}.${k}` : k));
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
export function capitalFromFields(
  base: CapitalDraft,
  f: Record<string, string>,
) {
  const t = (k: string) => f[k] ?? "",
    m = (k: string, signed = false) => parseDecimal(t(k), signed);
  return capitalSchema.parse({
    ...base,
    context: t("context"),
    source: t("source"),
    kind: t("kind") || "practice",
    status: t("status") || "draft",
    period: t("period") || "year",
    ratePeriod: t("ratePeriod") || "year",
    ratePercent: m("ratePercent", true),
    periods: Number(t("periods") || 2),
    cash: m("cash"),
    buffer: m("buffer"),
    alternatives: base.alternatives.map((_, i) => ({
      name: t(`alternatives.${i}.name`),
      initial: m(`alternatives.${i}.initial`),
      setupHours: m(`alternatives.${i}.setupHours`),
      hoursPerPeriod: m(`alternatives.${i}.hoursPerPeriod`),
      flows: [0, 1, 2].map((s) =>
        [0, 1, 2].map((p) => m(`alternatives.${i}.flows.${s}.${p}`, true)),
      ),
      risk: t(`alternatives.${i}.risk`),
      assumption: t(`alternatives.${i}.assumption`),
    })),
    diligence: base.diligence.map((_, i) =>
      Object.fromEntries(
        ["request", "missing", "redFlag", "stop", "owner"].map((k) => [
          k,
          t(`diligence.${i}.${k}`),
        ]),
      ),
    ),
    decisionEventId: t("decisionEventId") || null,
    choice: t("choice") === "" ? null : Number(t("choice")),
    reason: t("reason"),
    rejected: t("rejected"),
    uncertainty: t("uncertainty"),
    signals: t("signals"),
    reviewDate: t("reviewDate"),
    review: t("review"),
  });
}
export function capitalExample(
  sheet: CapitalDraft["worksheet"],
  ventureId: string,
  recordId?: string,
  variant: "reserve" | "invest" | "stop" = "reserve",
) {
  const d = blankCapital(sheet, ventureId, recordId);
  d.context =
    "Fictief Bronhaven: vier exclusieve alternatieven voor dezelfde beperkte middelen; geen echte investering.";
  d.source =
    "Eigen oefenaannames, EUR exclusief belastingen; jaarlijkse eindkasstromen, geen echte rente of marktdata.";
  d.review =
    "Zelfreview: fictief, kas en tijd apart, geen zekere waarde of professionele goedkeuring.";
  if (sheet === "allocation") {
    d.ratePercent = 10;
    d.cash = 2500;
    d.buffer = 2000;
    const a = (
      name: string,
      initial: number,
      setupHours: number,
      hours: number,
      base: number,
      up: number,
      down: number,
      risk: string,
      assumption: string,
    ) => ({
      name,
      initial,
      setupHours,
      hoursPerPeriod: hours,
      flows: [
        [base, base, null],
        [up, up, null],
        [down, down, null],
      ],
      risk,
      assumption,
    });
    d.alternatives = [
      a(
        "Nieuwe proef",
        1000,
        20,
        10,
        600,
        800,
        300,
        "Toegang en uitvoering onzeker.",
        "Twee gelijke jaarstromen; geen restwaarde.",
      ),
      a(
        "Bestaande levering verbeteren",
        300,
        6,
        3,
        250,
        350,
        50,
        "Verbetering kan tegenvallen.",
        "Alleen extra netto kas tegenover niets wijzigen.",
      ),
      a(
        "Buffer reserveren",
        0,
        0,
        0,
        0,
        0,
        0,
        "Inflatie en gemiste kansen buiten dit model.",
        "Geld blijft in kas; geen rendement verondersteld.",
      ),
      a(
        "Uitstellen of stoppen",
        0,
        0,
        0,
        0,
        0,
        0,
        "Leerwinst en gemiste kansen kwalitatief.",
        "Geen aanvullende inzet of toekomstige projectkasstromen.",
      ),
    ];
    d.choice = 2;
    d.reason =
      "Reserveer nu: proef verlaagt startkas tot 1500, onder eigen buffer 2000. Geen automatische rangschikking.";
    d.rejected =
      "Nieuwe proef: kasdruk. Verbetering kan passend zijn na bewijs. Uitstel blijft alternatief.";
    d.uncertainty =
      "Vraag, echte kasstromen, bufferbehoefte en tijd zijn nog aannames.";
    d.signals =
      "Herzie bij bevestigde toegang of andere kasruimte; geen actie zonder nieuwe afweging.";
    d.reviewDate = "2027-01-03";
  } else
    d.diligence = [
      {
        request: "Onderbouwde kasstromen en aansluiting op administratie",
        missing: "Nog geen echte stukken beschikbaar",
        redFlag: "Omzet wordt als vrije kas gepresenteerd",
        stop: "Niet verder bij niet-verklaard verschil",
        owner: "Fictieve analist",
      },
      {
        request: "Proces, klantenafhankelijkheid en overdraagbaarheid",
        missing: "Geen onafhankelijke operationele observatie",
        redFlag: "Alles hangt af van vertrekkende eigenaar",
        stop: "Pauzeer tot afhankelijkheid is onderzocht",
        owner: "Fictieve eigenaar",
      },
      {
        request: "Integratieplan, bevoegdheden en ontbrekende expertise",
        missing: "Juridische en fiscale beoordeling ontbreekt",
        redFlag: "Onbevestigde verplichtingen of toegang",
        stop: "Geen toezegging of aankoop zonder deskundige controle",
        owner: "Fictieve beslisser",
      },
    ];
  if (sheet === "allocation" && variant === "invest") {
    d.cash = 5000;
    d.choice = 1;
    d.reason =
      "Fictief beperkt verbeteren: voldoende kas boven eigen grens en beperkte uren; bewijs en uitvoering blijven aannames.";
    d.rejected =
      "Nieuwe proef vraagt meer inzet; reserve of uitstel blijven passend bij ander bewijs.";
  }
  if (sheet === "allocation" && variant === "stop") {
    for (const a of d.alternatives.slice(0, 2)) {
      a.flows = [
        [0, 0, null],
        [0, 0, null],
        [0, 0, null],
      ];
      a.assumption =
        "Expliciete oefenaanname: nul extra kas, geen gemeten resultaat.";
    }
    d.choice = 3;
    d.reason =
      "Fictief stoppen: onder deze expliciete nul-kasaannames leveren extra projectkosten geen waarde; geen verdere projectuitvoering.";
    d.rejected =
      "Investeren vraagt extra inzet zonder gemodelleerde ontvangst. Reserveren is financieel ook verdedigbaar.";
  }
  return capitalSchema.parse(d);
}
export function capitalSummary(d: CapitalDraft) {
  return (
    `Allocatiewerkplaats · ${d.kind === "practice" ? "fictieve oefening" : "eigen invoer, zelfgerapporteerd"}\n${d.context}\nBron: ${d.source}\nStartkas ${d.cash ?? "onbekend"} EUR; eigen kasgrens ${d.buffer ?? "onbekend"} EUR.\nPeriode ${d.period}; renteperiode ${d.ratePeriod}; rente ${d.ratePercent ?? "onbekend"}%; ${d.periods} perioden\n` +
    (d.worksheet === "allocation"
      ? d.alternatives
          .map(
            (a, i) =>
              `${i + 1}. ${a.name || "onbenoemd"}: initieel ${a.initial ?? "onbekend"} EUR, opzet ${a.setupHours ?? "onbekend"} uur, per periode ${a.hoursPerPeriod ?? "onbekend"} uur; stromen base/upside/downside ${a.flows
                .map((row) =>
                  row
                    .slice(0, d.periods)
                    .map((v) => v ?? "onbekend")
                    .join(", "),
                )
                .join(" / ")} EUR; risico ${a.risk}; aanname ${a.assumption}`,
          )
          .join("\n") +
        `\nKeuze: ${d.choice === null ? "open" : d.alternatives[d.choice].name}\nReden: ${d.reason}\nAfgewezen: ${d.rejected}\nOnzeker: ${d.uncertainty}\nSignalen: ${d.signals}\nReview: ${d.reviewDate}`
      : d.diligence
          .map(
            (r, i) =>
              `${i + 1}. ${r.request}; ontbreekt ${r.missing}; rode vlag ${r.redFlag}; stop ${r.stop}; eigenaar ${r.owner}`,
          )
          .join("\n")) +
    `\nZelfreview: ${d.review}`
  );
}
