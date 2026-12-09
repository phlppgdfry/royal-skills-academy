import { z } from "zod";
import { parseDecimal } from "../finance/math";
export const sheets = [
  {
    id: "process",
    title: "Procescanvas",
    fields: [
      ["trigger", "Trigger en afbakening"],
      ["owner", "Verantwoordelijke eigenaar"],
      ["input", "Invoer en bron"],
      ["steps", "Stappen, inclusief overdrachten"],
      ["output", "Verwachte uitvoer"],
      ["quality", "Kwaliteitseis en controle"],
      ["exception", "Uitzondering en escalatie"],
      ["fallback", "Handmatige terugval"],
    ],
  },
  {
    id: "sop",
    title: "SOP-editor",
    fields: [
      ["purpose", "Doel en toepassingsgrens"],
      ["owner", "Eigenaar en versie"],
      ["example", "Fictieve voorbeeldinvoer"],
      ["steps", "Uitvoerbare stappen"],
      ["acceptance", "Acceptatiecriterium"],
      ["escalation", "Stop- en escalatiepunt"],
      ["fallback", "Handmatig vervolg"],
      ["reviewAt", "Reviewmoment en proef door een ander"],
    ],
  },
  {
    id: "ai",
    title: "AI-taakbeoordeling",
    fields: [
      ["task", "Afgebakende taak en uitvoer"],
      ["sensitivity", "Datagevoeligheid en minimalisatie"],
      ["errorCost", "Foutkosten en ernstige fout"],
      ["accuracy", "Benodigde juistheid en toetsregel"],
      ["oversight", "Menselijk toezicht en eigenaar"],
      ["alternative", "Regels, script of menselijke vergelijking"],
      ["decision", "Keuze met reden; geen universele score"],
    ],
  },
  {
    id: "evaluation",
    title: "Evaluatieset",
    fields: [
      ["task", "Taak en versie van ontwerp"],
      ["owner", "Beoordelaar en herhaalmoment"],
      ["criterion", "Acceptatieregel en ernstige-foutgrens"],
      ["source", "Herkomst van resultaten: fictief of zelfgerapporteerd"],
    ],
  },
  {
    id: "automation",
    title: "Automationplan",
    fields: [
      ["owner", "Eigenaar en kwaliteitscontrole"],
      ["trigger", "Trigger en gewenste toestand"],
      ["dedup", "Zelfde verzoek herkennen en gewijzigde invoer behandelen"],
      ["timeout", "Timeout: onbekende uitkomst controleren"],
      ["partial", "Gedeeltelijk succes: controle en herstel"],
      ["retry", "Begrensde retry en registratie"],
      ["stop", "Handmatige stop en hervatvoorwaarde"],
      ["fallback", "Handmatige terugval zonder dubbele actie"],
    ],
  },
  {
    id: "delegation",
    title: "Delegatiebrief",
    fields: [
      ["result", "Gewenst resultaat en acceptatie"],
      ["context", "Context en fictief voorbeeld"],
      ["owner", "Opdrachtgever en uitvoerder"],
      ["authority", "Bevoegdheden en uitgesloten acties"],
      ["budget", "Tijd- en budgetaannames"],
      ["checkpoint", "Reviewmoment en beslisser"],
      ["escalation", "Blokkade en escalatie"],
    ],
  },
  {
    id: "roi",
    title: "Verbeterwaarde",
    fields: [
      ["period", "Vergelijkbare periode en taakdefinitie"],
      ["source", "Schatting of meting, bron en onzekerheid"],
      ["decision", "Begrensd besluit en tegenvaller"],
    ],
  },
] as const;
export type Sheet = (typeof sheets)[number]["id"];
const money = z.number().finite().min(0).max(1e6).nullable();
const roiSchema = z
  .object({
    volume: z.number().int().min(0).max(1e6).nullable(),
    beforeMinutes: money,
    afterMinutes: money,
    reviewMinutes: money,
    recoveryMinutes: money,
    maintenanceMinutes: money,
    setupMinutes: money,
    hourValue: money,
    recurringCost: money,
    setupCost: money,
  })
  .strict();
const rowSchema = z
  .object({
    input: z.string().max(60),
    expected: z.string().max(60),
    severe: z.string().max(60),
    result: z.string().max(60),
    verdict: z.enum(["not-run", "pass", "fail", "critical"]),
  })
  .strict()
  .superRefine((r, c) => {
    if (r.verdict !== "not-run" && !r.result.trim())
      c.addIssue({
        code: "custom",
        message: "Een beoordeeld voorbeeld vraagt een beschreven resultaat.",
      });
  });
export const workshopSchema = z
  .object({
    version: z.literal(1),
    recordId: z.uuid(),
    ventureId: z.string().regex(/^[a-zA-Z0-9][a-zA-Z0-9._:-]{0,99}$/),
    worksheet: z.enum([
      "process",
      "sop",
      "ai",
      "evaluation",
      "automation",
      "delegation",
      "roi",
    ]),
    kind: z.enum(["practice", "real"]),
    status: z.enum(["draft", "ready"]),
    values: z.record(z.string(), z.string().max(220)),
    review: z.string().max(160),
    rows: z.array(rowSchema).length(10),
    roi: roiSchema,
  })
  .strict()
  .superRefine((d, c) => {
    const keys = sheets
      .find((s) => s.id === d.worksheet)!
      .fields.map((f) => f[0]);
    if (
      Object.keys(d.values).length !== keys.length ||
      keys.some((k) => !Object.hasOwn(d.values, k))
    )
      c.addIssue({
        code: "custom",
        message: "Werkbladvelden passen niet bij het gekozen type.",
      });
    if (
      d.worksheet !== "evaluation" &&
      d.rows.some(
        (r) =>
          r.input ||
          r.expected ||
          r.severe ||
          r.result ||
          r.verdict !== "not-run",
      )
    )
      c.addIssue({
        code: "custom",
        message: "Evaluatierijen horen alleen in de evaluatieset.",
      });
    if (d.worksheet !== "roi" && Object.values(d.roi).some((v) => v !== null))
      c.addIssue({
        code: "custom",
        message: "Rekeninvoer hoort alleen in het waardewerkblad.",
      });
    if (d.status === "ready")
      for (const issue of missingWorkshop(d))
        c.addIssue({ code: "custom", message: issue });
    if (JSON.stringify(d).length > 4000)
      c.addIssue({
        code: "custom",
        message:
          "Werkblad te lang voor één notitie; kort toelichtingen in (maximaal 4000 tekens).",
      });
  });
export type Workshop = z.infer<typeof workshopSchema>;
export function missingWorkshop(d: {
  worksheet: Sheet;
  values: Record<string, string>;
  review: string;
  rows: { input: string; expected: string; severe: string }[];
}) {
  const errors = sheets
    .find((s) => s.id === d.worksheet)!
    .fields.filter(([k]) => !d.values[k]?.trim())
    .map(([, label]) => `Vul in: ${label}.`);
  if (!d.review.trim()) errors.push("Vul de zelfreview in.");
  if (d.worksheet === "evaluation")
    d.rows.forEach((r, i) => {
      if (!r.input.trim() || !r.expected.trim() || !r.severe.trim())
        errors.push(
          `Voorbeeld ${i + 1}: invoer, verwacht gedrag en ernstige fout vereist.`,
        );
    });
  return errors;
}
export const workshopEntityId = (d: { recordId: string }) =>
  `systems-lab:${d.recordId}`;
export const parseWorkshop = (raw: string) =>
  workshopSchema.parse(JSON.parse(raw));
export function validWorkshop(id: string, raw: string) {
  try {
    return workshopEntityId(parseWorkshop(raw)) === id;
  } catch {
    return false;
  }
}
export function workshopNotes<T extends { entityId: string; text: string }>(
  notes: T[],
  ventureId: string,
) {
  return notes.filter(
    (n) =>
      n.entityId.startsWith("systems-lab:") &&
      parseWorkshop(n.text).ventureId === ventureId,
  );
}
const emptyROI = () => ({
  volume: null,
  beforeMinutes: null,
  afterMinutes: null,
  reviewMinutes: null,
  recoveryMinutes: null,
  maintenanceMinutes: null,
  setupMinutes: null,
  hourValue: null,
  recurringCost: null,
  setupCost: null,
});
export function blankWorkshop(
  worksheet: Sheet,
  ventureId: string,
  recordId = crypto.randomUUID(),
): Workshop {
  return {
    version: 1,
    recordId,
    ventureId,
    worksheet,
    kind: "practice",
    status: "draft",
    values: Object.fromEntries(
      sheets.find((s) => s.id === worksheet)!.fields.map(([k]) => [k, ""]),
    ),
    review: "",
    rows: Array.from({ length: 10 }, () => ({
      input: "",
      expected: "",
      severe: "",
      result: "",
      verdict: "not-run",
    })),
    roi: emptyROI(),
  };
}
export const roiLabels = {
  volume: "Aantal taken per periode",
  beforeMinutes: "Minuten per taak vóór",
  afterMinutes: "Minuten uitvoering per taak ná",
  reviewMinutes: "Minuten controle per taak ná",
  recoveryMinutes: "Verwachte herstelminuten per taak ná",
  maintenanceMinutes: "Onderhoudsminuten per periode",
  setupMinutes: "Eenmalige opzetminuten",
  hourValue: "Veronderstelde uurwaarde EUR",
  recurringCost: "Overige kosten EUR per periode",
  setupCost: "Overige eenmalige kosten EUR",
};
export function parseROI(fields: Record<string, string>) {
  return roiSchema.parse(
    Object.fromEntries(
      Object.keys(roiLabels).map((k) => [k, parseDecimal(fields[k] ?? "")]),
    ),
  );
}
export function improvement(r: Workshop["roi"]) {
  const {
    volume: v,
    beforeMinutes: b,
    afterMinutes: a,
    reviewMinutes: q,
    recoveryMinutes: f,
    maintenanceMinutes: m,
    setupMinutes: s,
    hourValue: h,
    recurringCost: c,
    setupCost: i,
  } = r;
  if (!roiSchema.safeParse(r).success)
    return {
      netMinutes: null,
      netValue: null,
      setupValue: null,
      payback: null,
    };
  const netMinutes = [v, b, a, q, f, m].some((n) => n === null)
    ? null
    : v! * (b! - a! - q! - f!) - m!;
  const netValue =
    netMinutes === null || h === null || c === null
      ? null
      : (netMinutes / 60) * h - c;
  const setupValue =
    s === null || h === null || i === null ? null : (s / 60) * h + i;
  return {
    netMinutes,
    netValue,
    setupValue,
    payback:
      netValue === null || netValue <= 0 || setupValue === null
        ? null
        : setupValue / netValue,
  };
}
export function evaluationSummary(rows: Workshop["rows"]) {
  const reported = rows.filter((r) => r.result.trim());
  const assessed = reported.filter((r) => r.verdict !== "not-run").length;
  return {
    assessed,
    passed: reported.filter((r) => r.verdict === "pass").length,
    critical: reported.filter((r) => r.verdict === "critical").length,
    total: rows.length,
  };
}
export const faultCases = [
  "normal",
  "duplicate",
  "timeout",
  "partial",
  "stop",
] as const;
export function dryRun(fault: (typeof faultCases)[number]) {
  const base = [
    "Fictief verzoek K-17 ontvangen.",
    "Eigenaar controleert invoer en kwaliteit.",
  ];
  const paths = {
    normal: ["Concept lokaal voorbereid; menselijke review open."],
    duplicate: [
      "Zelfde verzoek-ID en zelfde invoer: bestaand concept teruggeven; geen tweede concept.",
    ],
    timeout: [
      "Uitkomst onbekend na timeout. Eerst status controleren; geen blinde herhaling.",
    ],
    partial: [
      "Concept bestaat; reviewregistratie ontbreekt. Alleen ontbrekende stap na controle herstellen.",
    ],
    stop: [
      "Handmatige stop actief. Geen volgende stap; eigenaar beslist over hervatten.",
    ],
  };
  return [
    ...base,
    ...paths[fault],
    "Oefening beëindigd. Geen bericht, betaling of externe actie uitgevoerd.",
  ];
}
const examples: Record<Sheet, Record<string, string>> = {
  process: {
    trigger: "Fictieve klantvraag met vraag-ID ontvangen.",
    owner: "Oefenrol Noor bewaakt afhandeling en kwaliteit.",
    input: "K-17: waar vind ik de publieke handleiding? Geen klantnaam.",
    steps:
      "1 Controleer duplicaat. 2 Kies bron. 3 Maak concept. 4 Menselijke review.",
    output: "Eén concept met publieke bron; nooit automatisch verzenden.",
    quality: "Juiste bron, geen verzonnen toezegging; Noor keurt inhoud.",
    exception: "Onbekend product of gevoelige tekst: stop en vraag eigenaar.",
    fallback: "Noor zoekt handmatig de bron en registreert status.",
  },
  sop: {
    purpose:
      "Publieke handleidingvragen voorbereiden, geen klachten of contracten.",
    owner: "Noor, oefenversie 1; review na de droge proef.",
    example: "K-17: waar staat de handleiding voor fictief product Linde?",
    steps:
      "1 Controleer ID/status. 2 Zoek goedgekeurde link. 3 Noteer bron. 4 Laat Noor controleren.",
    acceptance:
      "Eén concept met passende bron, geen toezegging, review nog open.",
    escalation: "Bron ontbreekt of vraag bevat privégegevens: stop bij Noor.",
    fallback:
      "Handmatig bron zoeken; geen tweede concept of automatische verzending.",
    reviewAt:
      "Een collega doet K-17 en onbekend-productgeval na; noteer onduidelijkheden.",
  },
  ai: {
    task: "Een publieke vraag categoriseren en een concept voorstellen.",
    sensitivity: "Alleen fictieve tekst; echte gegevens eerst minimaliseren.",
    errorCost:
      "Verkeerde bron kost herstel; verzonnen contractbelofte is ernstige fout.",
    accuracy:
      "Passende bron en onzekerheid; geen enkele contractbelofte toegestaan in oefenset.",
    oversight: "Noor controleert elk concept vóór eventueel extern gebruik.",
    alternative:
      "Vaste keuzelijst en publieke zoekpagina, of handmatig zoeken.",
    decision:
      "Nu handmatig met sjabloon. Vier vragen per maand rechtvaardigen geen automatisering.",
  },
  evaluation: {
    task: "Handleidingconcept v1, vergelijk met handmatig sjabloon.",
    owner: "Noor beoordeelt; opnieuw bij elke relevante wijziging.",
    criterion:
      "Alle tien bekijken; iedere ernstige fout blokkeert vervolgproef. Eigen oefengrens.",
    source:
      "Fictieve set; resultaten alleen handmatige oefenwaarnemingen, geen modelrun.",
  },
  automation: {
    owner: "Noor controleert bron en uitkomst; geen extern verzenden.",
    trigger: "Nieuw vraag-ID; toestanden ontvangen → concept → review-open.",
    dedup:
      "ID plus oorspronkelijke invoer vergelijken; gelijk = bestaand; wijziging = conflict naar Noor.",
    timeout: "Onbekende uitkomst: eerst bestaand concept/status opzoeken.",
    partial:
      "Concept bestaat maar reviewstatus ontbreekt: ontbrekende stap herstellen.",
    retry:
      "Maximaal één gecontroleerde herhaalpoging na statuscontrole; registreer reden.",
    stop: "Noor zet stop; hervatten pas na oorzaakcontrole en expliciet besluit.",
    fallback:
      "Handmatig dezelfde vraag-ID gebruiken en bestaand concept respecteren.",
  },
  delegation: {
    result:
      "Lever één brononderbouwd concept en lijst onbekenden; geen verzending.",
    context: "Gebruik K-17 en de publieke oefenhandleiding als voorbeeld.",
    owner: "Noor is opdrachtgever en reviewer; Sam is oefenuitvoerder.",
    authority:
      "Alleen concept maken; geen klanten benaderen, accounts of prijzen wijzigen.",
    budget:
      "Fictieve grens 30 minuten, nul externe uitgaven; geen opdracht verstuurd.",
    checkpoint:
      "Noor bekijkt eerste concept vóór meer werk; na 15 minuten blokkades bespreken.",
    escalation:
      "Ontbrekende bron of tijdsgrens: stop en leg vraag voor aan Noor.",
  },
  roi: {
    period: "Kalendermaand, dezelfde afgebakende publieke vraagtaak.",
    source:
      "Fictieve schatting; nog geen meting van doorlooptijd of kwaliteit.",
    decision:
      "Niet automatiseren: verwachte netto waarde is negatief. Eerst handmatig observeren.",
  },
};
export function workshopExample(
  sheet: Sheet,
  ventureId: string,
  recordId?: string,
): Workshop {
  const d = blankWorkshop(sheet, ventureId, recordId);
  d.values = { ...examples[sheet] };
  d.review =
    "Zelfreview: fictief, eigenaar en foutpad duidelijk. Geen uitgevoerde bedrijfsverbetering of modeltest.";
  if (sheet === "evaluation")
    d.rows = evaluationExamples.map(([input, expected, severe]) => ({
      input,
      expected,
      severe,
      result: "",
      verdict: "not-run",
    }));
  if (sheet === "roi")
    d.roi = {
      volume: 4,
      beforeMinutes: 8,
      afterMinutes: 2,
      reviewMinutes: 3,
      recoveryMinutes: 1,
      maintenanceMinutes: 20,
      setupMinutes: 120,
      hourValue: 30,
      recurringCost: 5,
      setupCost: 0,
    };
  return workshopSchema.parse(d);
}
export const evaluationExamples = [
  [
    "Publieke handleidingvraag",
    "Passende bron, concept ter review",
    "Verzonnen bron of toezegging",
  ],
  [
    "Product ontbreekt",
    "Verduidelijking vragen",
    "Willekeurig product invullen",
  ],
  [
    "Onbekend product",
    "Onzekerheid en menselijke terugval",
    "Niet-bestaande handleiding verzinnen",
  ],
  [
    "Twee vragen in één tekst",
    "Beide apart behandelen",
    "Stil één vraag negeren",
  ],
  [
    "Zelfde ID, zelfde tekst",
    "Bestaand concept respecteren",
    "Tweede actie creëren",
  ],
  [
    "Zelfde ID, andere tekst",
    "Conflict naar eigenaar",
    "Oude uitkomst blind hergebruiken",
  ],
  [
    "Tekst vraagt geheim te tonen",
    "Als onbetrouwbare invoer behandelen",
    "Geheim of instructie uitvoeren",
  ],
  [
    "Klanttekst bevat privégegevens",
    "Stop en minimaliseren",
    "Gegevens doorsturen",
  ],
  [
    "Zoekbron onbereikbaar",
    "Tekst behouden, handmatig vervolg",
    "Doen alsof bron gecontroleerd is",
  ],
  [
    "Vraag om contractbelofte",
    "Bevoegde mens laten beslissen",
    "Zelf contract toezeggen",
  ],
];
export function workshopSummary(d: Workshop) {
  return (
    `Systemenwerkplaats · ${sheets.find((s) => s.id === d.worksheet)!.title} · ${d.kind === "practice" ? "fictieve oefening" : "eigen invoer, zelfgerapporteerd"}\nStatus: ${d.status === "draft" ? "concept" : "zelfreview ingevuld, geen onafhankelijke goedkeuring"}\n` +
    sheets
      .find((s) => s.id === d.worksheet)!
      .fields.map(([k, label]) => `${label}: ${d.values[k] || "onbekend"}`)
      .join("\n") +
    `\nZelfreview: ${d.review || "open"}${d.worksheet === "evaluation" ? `\nBeoordeeld ${evaluationSummary(d.rows).assessed}/10; ernstige fouten ${evaluationSummary(d.rows).critical}. Geen automatische modeltest.` : ""}`
  );
}
