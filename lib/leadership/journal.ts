import { z } from "zod";
export const leadershipSheets = [
  {
    id: "decision",
    title: "Beslislogboek",
    fields: [
      ["context", "Context en taakgrens"],
      ["goal", "Doel en beperkingen"],
      ["options", "Opties, inclusief niets doen"],
      ["evidence", "Bewijs, herkomst en onbekenden"],
      ["assumptions", "Aannames vóór de uitkomst"],
      ["reversibility", "Reversibiliteit en herstelkosten"],
      ["tradeoff", "Gekozen optie en bewuste trade-off"],
      ["signals", "Vroege signalen en heroverwegingsgrens"],
      ["reviewDate", "Reviewdatum (JJJJ-MM-DD)"],
    ],
  },
  {
    id: "review",
    title: "Besluitreview",
    fields: [
      ["process", "Proceskwaliteit bij de toen beschikbare informatie"],
      ["outcome", "Uitkomst, bron en onzekerheid"],
      ["changed", "Gewijzigde aannames en tegenbewijs"],
      ["learning", "Wat was pech of geluk, wat was beïnvloedbaar?"],
      ["next", "Volgende stap zonder het oorspronkelijke besluit te wijzigen"],
      ["reviewDate", "Datum van deze review (JJJJ-MM-DD)"],
    ],
  },
  {
    id: "quarter",
    title: "Kwartaaldoel",
    fields: [
      ["period", "Kwartaal en context"],
      ["outcome", "Gewenste uitkomst en meetdefinitie"],
      ["baseline", "Baseline, bron en onbekenden"],
      ["activity", "Activiteit als middel, geen uitkomst"],
      ["notDoing", "Wat doen we bewust niet?"],
      ["limits", "Tijd, capaciteit en overige grenzen"],
      ["weekly", "Eerstvolgende weekkeuze en reviewmoment"],
    ],
  },
  {
    id: "roles",
    title: "Rollen en overdracht",
    fields: [
      ["mode", "Solo of samenwerking; geen echte roltoewijzing"],
      ["result", "Gewenst resultaat en acceptatie"],
      ["owner", "Eigenaar en wie beslist"],
      ["rights", "Zelf beslissen versus eerst overleggen"],
      ["handoff", "Overdracht: invoer, uitvoer en ontvanger"],
      ["dependency", "Afhankelijkheid, escalatie en terugval"],
    ],
  },
  {
    id: "premortem",
    title: "Premortem",
    fields: [
      ["context", "Voorstel en denkbeeldige mislukking"],
      ["owner", "Procesverantwoordelijke en reviewmoment"],
    ],
  },
] as const;
export type LeadershipSheet = (typeof leadershipSheets)[number]["id"];
const id = z.string().regex(/^[a-zA-Z0-9][a-zA-Z0-9._:-]{0,99}$/);
const risk = z
  .object({
    failure: z.string().max(80),
    likelihood: z.enum(["unknown", "low", "medium", "high"]),
    impact: z.string().max(80),
    signal: z.string().max(80),
    action: z.string().max(80),
    owner: z.string().max(60),
  })
  .strict();
export const leadershipSchema = z
  .object({
    version: z.literal(1),
    recordId: z.uuid(),
    ventureId: id,
    worksheet: z.enum(["decision", "review", "quarter", "roles", "premortem"]),
    kind: z.enum(["practice", "real"]),
    status: z.enum(["draft", "ready"]),
    values: z.record(z.string(), z.string().max(220)),
    review: z.string().max(160),
    referenceEventId: id.nullable(),
    evidenceEventIds: z.array(id).max(3),
    risks: z.array(risk).length(5),
  })
  .strict()
  .superRefine((d, c) => {
    const keys = leadershipSheets
      .find((s) => s.id === d.worksheet)!
      .fields.map((f) => f[0]);
    if (
      Object.keys(d.values).length !== keys.length ||
      keys.some((k) => !Object.hasOwn(d.values, k))
    )
      c.addIssue({
        code: "custom",
        message: "Velden passen niet bij het werkblad.",
      });
    if (d.worksheet !== "review" && d.referenceEventId !== null)
      c.addIssue({
        code: "custom",
        message: "Alleen een review verwijst naar een besluitversie.",
      });
    if (d.worksheet === "review" && !d.referenceEventId)
      c.addIssue({
        code: "custom",
        message: "Kies eerst een bewaard besluit van dezelfde venture.",
      });
    if (
      d.worksheet !== "premortem" &&
      d.risks.some(
        (r) =>
          r.failure ||
          r.impact ||
          r.signal ||
          r.action ||
          r.owner ||
          r.likelihood !== "unknown",
      )
    )
      c.addIssue({
        code: "custom",
        message: "Risicoregels horen alleen bij de premortem.",
      });
    if (
      d.values.reviewDate &&
      !z.iso.date().safeParse(d.values.reviewDate).success
    )
      c.addIssue({
        code: "custom",
        message: "Gebruik een geldige reviewdatum: JJJJ-MM-DD.",
      });
    if (new Set(d.evidenceEventIds).size !== d.evidenceEventIds.length)
      c.addIssue({
        code: "custom",
        message: "Koppel ieder bewijs slechts eenmaal.",
      });
    if (d.status === "ready")
      for (const message of missingLeadership(d))
        c.addIssue({ code: "custom", message });
    if (JSON.stringify(d).length > 4000)
      c.addIssue({
        code: "custom",
        message:
          "Werkblad te lang; kort de toelichtingen in (maximaal 4000 tekens).",
      });
  });
export type LeadershipDraft = z.infer<typeof leadershipSchema>;
export function missingLeadership(d: {
  worksheet: LeadershipSheet;
  values: Record<string, string>;
  review: string;
  risks: z.infer<typeof risk>[];
}) {
  const errors = leadershipSheets
    .find((s) => s.id === d.worksheet)!
    .fields.filter(([k]) => !d.values[k]?.trim())
    .map(([, label]) => `Vul in: ${label}.`);
  if (!d.review.trim()) errors.push("Vul de zelfreview in.");
  if (d.worksheet === "premortem")
    d.risks.forEach((r, i) => {
      if (
        ![r.failure, r.impact, r.signal, r.action, r.owner].every((v) =>
          v.trim(),
        )
      )
        errors.push(
          `Risico ${i + 1}: scenario, impact, signaal, maatregel en eigenaar vereist.`,
        );
    });
  return errors;
}
export const leadershipEntityId = (d: { recordId: string }) =>
  `leadership-lab:${d.recordId}`;
export const parseLeadership = (raw: string) =>
  leadershipSchema.parse(JSON.parse(raw));
export function validLeadership(entityId: string, raw: string) {
  try {
    return leadershipEntityId(parseLeadership(raw)) === entityId;
  } catch {
    return false;
  }
}
type Event = {
  id: string;
  type: string;
  entityId: string;
  occurredAt: string;
  localDate: string;
  payload: unknown;
};
export function leadershipHistory(events: Event[], ventureId: string) {
  return events.flatMap((e) => {
    if (
      e.type !== "reflection-saved" ||
      !e.entityId.startsWith("leadership-lab:")
    )
      return [];
    const p = e.payload as { text?: unknown };
    if (typeof p?.text !== "string" || !validLeadership(e.entityId, p.text))
      return [];
    const d = parseLeadership(p.text);
    return d.ventureId === ventureId
      ? [{ eventId: e.id, occurredAt: e.occurredAt, draft: d }]
      : [];
  });
}
export function leadershipHistoryErrors(events: Event[]) {
  const errors: string[] = [];
  const earlier = new Map<string, { e: Event; d?: LeadershipDraft }>();
  const originals = new Map<string, string>();
  for (const e of events) {
    let d: LeadershipDraft | undefined;
    if (
      e.type === "reflection-saved" &&
      e.entityId.startsWith("leadership-lab:")
    ) {
      const p = e.payload as { text?: unknown };
      if (typeof p?.text !== "string" || !validLeadership(e.entityId, p.text))
        continue;
      d = parseLeadership(p.text);
      const original = originals.get(e.entityId);
      if (original !== undefined && original !== p.text)
        errors.push(
          "Een bewaard leiderschapswerkblad is onveranderlijk. Maak een nieuw werkblad of een aparte review.",
        );
      originals.set(e.entityId, p.text);
      if (d.worksheet === "review") {
        const ref = d.referenceEventId
          ? earlier.get(d.referenceEventId)
          : undefined;
        if (
          !ref?.d ||
          ref.d.worksheet !== "decision" ||
          ref.d.ventureId !== d.ventureId ||
          ref.d.kind !== d.kind ||
          ref.d.status !== "ready" ||
          ref.e.occurredAt > e.occurredAt
        )
          errors.push(
            "Een review vraagt een eerder volledig bewaard besluit van dezelfde venture en bewijssoort.",
          );
        if (ref && d.values.reviewDate && d.values.reviewDate < ref.e.localDate)
          errors.push(
            "Een review kan niet vóór de vastlegging van het besluit liggen.",
          );
      }
      for (const eid of d.evidenceEventIds) {
        const ref = earlier.get(eid);
        const payload = ref?.e.payload as { text?: string } | undefined;
        let other: Record<string, unknown> | undefined;
        try {
          other = payload?.text ? JSON.parse(payload.text) : undefined;
        } catch {
          /* Invalid evidence stays unresolved and is rejected below. */
        }
        if (
          !ref ||
          ref.e.type !== "reflection-saved" ||
          !/^((marketing|product|finance)-lab):/.test(ref.e.entityId) ||
          other?.ventureId !== d.ventureId ||
          ref.e.occurredAt > e.occurredAt
        )
          errors.push(
            "Koppel een eerder bewaard marketing-, product- of financewerkblad van dezelfde venture.",
          );
      }
    }
    earlier.set(e.id, { e, d });
  }
  return errors;
}
export function blankLeadership(
  worksheet: LeadershipSheet,
  ventureId: string,
  referenceEventId: string | null = null,
): LeadershipDraft {
  return {
    version: 1,
    recordId: crypto.randomUUID(),
    ventureId,
    worksheet,
    kind: "practice",
    status: "draft",
    values: Object.fromEntries(
      leadershipSheets
        .find((s) => s.id === worksheet)!
        .fields.map(([k]) => [k, ""]),
    ),
    review: "",
    referenceEventId,
    evidenceEventIds: [],
    risks: Array.from({ length: 5 }, () => ({
      failure: "",
      likelihood: "unknown",
      impact: "",
      signal: "",
      action: "",
      owner: "",
    })),
  };
}
const examples: Record<LeadershipSheet, Record<string, string>> = {
  decision: {
    context: "Fictief Havenlicht, solo; twee werkdagen voor een kleine proef.",
    goal: "Binnen twee weken betalingscontext leren; maximaal zes uur, geen nieuwe vaste kosten.",
    options:
      "A: beperkte gesprekken voorbereiden. B: klein productprototype. C: nu niet groeien en bestaande levering verbeteren.",
    evidence:
      "Twee fictieve vraagnotities, geen bewezen koopgedrag. Koppel alleen werkelijk bewaard werk van deze venture.",
    assumptions:
      "Bereikbare deelnemers en voldoende tijd worden verondersteld; vraag en betaling onbekend.",
    reversibility:
      "Een voorbereid gesprek kan worden uitgesteld; een vaste toezegging is minder eenvoudig te herstellen.",
    tradeoff:
      "Kies A binnen zes uur; stel prototype en uitbreiding uit. Ook C is verdedigbaar bij leverdruk.",
    signals:
      "Geen passende toegang of bestaande levering in gevaar: stop en heroverweeg.",
    reviewDate: "2026-12-27",
  },
  review: {
    process:
      "De oorspronkelijke grens was helder, maar bereikbaarheid niet gecontroleerd.",
    outcome:
      "Fictieve ongunstige uitkomst: geen passende deelnemer binnen de periode. Geen echte bedrijfsmeting.",
    changed:
      "Toegang bleek moeilijker dan aangenomen; de oorspronkelijke aanname blijft in het besluit zichtbaar.",
    learning:
      "Niet alleen pech: toegang was vooraf onderzoekbaar. Geen conclusie dat elk gesprek zinloos is.",
    next: "Nieuwe beperkte keuze: eerst toegang onderzoeken of niet groeien. Geen oude tekst aanpassen.",
    reviewDate: "2026-12-27",
  },
  quarter: {
    period: "Fictief eerste kwartaal; één solo-venture.",
    outcome:
      "Inzicht in terugkerend klantprobleem; toets op recente gebeurtenissen en betalingscontext.",
    baseline: "Onbekend; geen echte interviews of omzetgegevens aangeleverd.",
    activity:
      "Drie gesprekken voorbereiden als leeractiviteit, geen bewijs van klantvraag.",
    notDoing: "Geen nieuw platform, advertenties of vaste aanwerving.",
    limits: "Maximaal drie uur per week; bestaande levering gaat voor.",
    weekly: "Eén toegangshypothese onderzoeken en vrijdag heroverwegen.",
  },
  roles: {
    mode: "Solo: dezelfde persoon draagt onderzoek, levering en beslissing.",
    result: "Eén geanonimiseerd probleemoverzicht met bronnen en onbekenden.",
    owner: "Eigenaar beslist na afzonderlijke onderzoeks- en leveringscheck.",
    rights:
      "Zelf concept maken; geen externe belofte, uitgave of teamopdracht door dit werkblad.",
    handoff:
      "Van onderzoeksnotities naar een beslismemo met concrete open vragen.",
    dependency:
      "Bij leverdruk pauzeert onderzoek; eigen reviewmoment in agenda buiten deze app.",
  },
  premortem: {
    context:
      "Fictief mislukt: de kleine leerproef verdrong bestaande levering zonder inzicht op te leveren.",
    owner:
      "Solo-eigenaar controleert signalen iedere vrijdag; geen team aangesteld.",
  },
};
export function leadershipExample(
  sheet: LeadershipSheet,
  ventureId: string,
  ref: string | null = null,
) {
  const d = blankLeadership(sheet, ventureId, ref);
  d.values = { ...examples[sheet] };
  d.review =
    "Zelfreview: fictief, grenzen expliciet. Geen bewezen leiderschapsniveau, opdracht of uitvoering.";
  if (sheet === "premortem")
    d.risks = [
      {
        failure: "Geen toegang tot passende deelnemers",
        likelihood: "unknown",
        impact: "Leerdoel blijft open",
        signal: "Geen bevestigde toegang",
        action: "Eerst één toegangshypothese onderzoeken",
        owner: "Solo-eigenaar",
      },
      {
        failure: "Bestaande levering loopt vertraging op",
        likelihood: "medium",
        impact: "Meer herstel en ontevredenheid",
        signal: "Open leverwerk boven eigen tijdgrens",
        action: "Proef pauzeren, levering herstellen",
        owner: "Solo-eigenaar",
      },
      {
        failure: "Prototype wordt doel op zich",
        likelihood: "medium",
        impact: "Bouwtijd zonder nieuw bewijs",
        signal: "Meer bouwuren, geen nieuwe observatie",
        action: "Bouwstop en oorspronkelijke vraag herlezen",
        owner: "Solo-eigenaar",
      },
      {
        failure: "Aannames worden als feiten behandeld",
        likelihood: "unknown",
        impact: "Te stellige conclusie",
        signal: "Bron ontbreekt bij conclusie",
        action: "Bron en onzekerheid expliciet maken",
        owner: "Reviewerrol",
      },
      {
        failure: "Review wordt telkens uitgesteld",
        likelihood: "low",
        impact: "Geen gerichte bijsturing",
        signal: "Afgesproken reviewmoment voorbij",
        action: "Korte proces- en uitkomstreview",
        owner: "Beslisserrol",
      },
    ];
  return leadershipSchema.parse(d);
}
export function dueDecision(date: string, today: string) {
  return (
    z.iso.date().safeParse(date).success &&
    z.iso.date().safeParse(today).success &&
    date <= today
  );
}
export function leadershipSummary(d: LeadershipDraft) {
  return (
    `${leadershipSheets.find((s) => s.id === d.worksheet)!.title} · ${d.kind === "practice" ? "fictieve oefening" : "eigen invoer, zelfgerapporteerd"}\n` +
    leadershipSheets
      .find((s) => s.id === d.worksheet)!
      .fields.map(([k, label]) => `${label}: ${d.values[k] || "open"}`)
      .join("\n") +
    `\nZelfreview: ${d.review || "open"}`
  );
}
