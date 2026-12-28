"use client";
import { useDraftState } from "@/lib/progress/use-draft-state";
import { restorableWorksheet } from "@/lib/progress/drafts";
import { financeSummary, parseFinanceNote } from "@/lib/finance/draft";
import { marketingSummary, parseMarketingNote } from "@/lib/marketing/drafts";
import { productSummary, parseProductNote } from "@/lib/product/drafts";
import Link from "next/link";
import { useState } from "react";
import { useProgress } from "./progress-provider";
import { eventBase } from "@/lib/progress/model";
import { localDate } from "@/lib/progress/calendar";
import {
  leadershipSheets,
  blankLeadership,
  leadershipExample,
  leadershipSchema,
  leadershipEntityId,
  leadershipHistory,
  dueDecision,
  type LeadershipDraft,
  type LeadershipSheet,
} from "@/lib/leadership/journal";
const cases = [
  {
    id: "feedback",
    title: "Feedback",
    context:
      "Fictief: Sam leverde maandag een concept zonder bron; je moest het opnieuw controleren. De reden is onbekend.",
    choices: [
      [
        "Beschrijf het ontbrekende bronveld en het concrete herstelwerk; vraag naar de context.",
        "Dit maakt gedrag en effect bespreekbaar zonder intentie te verzinnen.",
      ],
      [
        "Plan eerst een rustig gesprek om feiten en verwachtingen samen te reconstrueren.",
        "Ook verdedigbaar: bij weinig context kan eerst luisteren passend zijn. Benoem daarna gedrag en afspraken.",
      ],
      [
        "Noem Sam lui en kondig zonder bevoegdheid een sanctie aan.",
        "Dit verwart observatie met persoonslabel en overschrijdt de oefenrol. Onderzoek feiten en bevoegdheid.",
      ],
    ],
  },
  {
    id: "priority",
    title: "Prioritering",
    context:
      "Fictief solo: zes uur beschikbaar; een leverprobleem vraagt aandacht, een nieuwe groeiproef is nog niet gestart.",
    choices: [
      [
        "Herstel eerst levering en stel de proef uit.",
        "Verdedigbaar als bestaande verplichtingen de beperkende factor zijn. Benoem wat je uitstelt.",
      ],
      [
        "Beperk de proef tot één uur als levering aantoonbaar binnen vijf uur past.",
        "Verdedigbaar onder die expliciete aanname. Kies een stopgrens als het herstel langer duurt.",
      ],
      [
        "Beloof beide volledig af zonder capaciteit te onderzoeken.",
        "Dit maakt de capaciteitsaanname onzichtbaar. Een belofte vervangt de afweging niet.",
      ],
    ],
  },
  {
    id: "interests",
    title: "Belangen",
    context:
      "Fictief: jij vraagt minder overleg; een samenwerkingspartner vraagt dagelijks contact. Haar onderliggende zorg is nog onbekend.",
    choices: [
      [
        "Vraag welk risico of welke behoefte achter dagelijks contact zit.",
        "Een standpunt is nog geen bevestigd belang. Onderzoek de zorg vóór een oplossing.",
      ],
      [
        "Stel een korte proef met schriftelijke update en vast escalatiepunt voor.",
        "Kan werkbaar zijn, mits je eerst toetst of dit de echte zorg afdekt. Geen opgelegde afspraak.",
      ],
      [
        "Verzin een noodsituatie om de ander onder druk te zetten.",
        "Misleiding levert geen onderbouwde, werkbare afspraak op. Respecteer een afwijzing.",
      ],
    ],
  },
  {
    id: "capacity",
    title: "Capaciteit",
    context:
      "Fictief: dertig verzoeken per dag en twintig zorgvuldige reviews. Een sneller conceptmodel lost de reviewstap nog niet op.",
    choices: [
      [
        "Beperk instroom of prioriteer transparant binnen bestaande afspraken.",
        "Verdedigbaar: maak de consequenties, eigenaar en urgente uitzondering concreet.",
      ],
      [
        "Onderzoek extra bevoegde reviewcapaciteit vóór je iets toezegt.",
        "Ook verdedigbaar als kosten, kwaliteit en toegang haalbaar zijn. Het is nog geen aanstelling.",
      ],
      [
        "Sla controles stil over om de wachtrij kleiner te laten lijken.",
        "Dit verschuift risico en verbergt kwaliteit. Meet achterstand en fouten apart.",
      ],
    ],
  },
] as const;
function Choices() {
  const [selected, setSelected] = useDraftState("leadership:choices", "selected", 0, value => typeof value === "number" && Number.isInteger(value) && value >= 0 && value < cases.length),
    [choice, setChoice] = useDraftState<number | null>(`leadership:choice:${selected}`, "choice", null, value => value === null || typeof value === "number" && Number.isInteger(value) && value >= 0 && value < cases[selected].choices.length),
    [reflection, setReflection] = useDraftState(`leadership:choice:${selected}`, "reflection", "");
  const c = cases[selected];
  return (
    <section className="module-panel">
      <h2>Keuzeoefeningen · meerdere afwegingen mogelijk</h2>
      <p>
        Vaste feedback, geen AI-score of XP. De keuze en open reflectie worden als
        automatisch concept bewaard; leg een bruikbare observatie bewust vast in je werkblad.
      </p>
      <label htmlFor="lead-case">Dilemma</label>
      <select
        id="lead-case"
        value={selected}
        onChange={(e) => {
          setSelected(Number(e.target.value));
        }}
      >
        {cases.map((c, i) => (
          <option value={i} key={c.id}>
            {c.title}
          </option>
        ))}
      </select>
      <p>{c.context}</p>
      <div className="button-row">
        {c.choices.map(([text], i) => (
          <button
            type="button"
            className="button button-secondary"
            aria-pressed={choice === i}
            key={text}
            onClick={() => setChoice(i)}
          >
            {text}
          </button>
        ))}
      </div>
      {choice !== null && (
        <p className="note-box" role="status">
          {c.choices[choice][1]}
        </p>
      )}
      <label htmlFor="lead-choice-review">
        Zelfreview: observatie, belangen, grens en volgende vraag
      </label>
      <textarea
        id="lead-choice-review"
        maxLength={1000}
        rows={3}
        value={reflection}
        onChange={(e) => setReflection(e.target.value)}
      />
    </section>
  );
}
function Journal({ ventureId }: { ventureId: string }) {
  const { progress, store, status } = useProgress();
  const history = leadershipHistory(progress.events, ventureId),
    decisions = history.filter(
      (h) => h.draft.worksheet === "decision" && h.draft.status === "ready",
    );
  const [sheet, setSheet] = useDraftState<LeadershipSheet>(`leadership:${ventureId}`, "sheet", "decision", value => leadershipSheets.some(s => s.id === value)),
    [draft, setDraft] = useDraftState(`leadership:${ventureId}:${sheet}`, "draft", blankLeadership(sheet, ventureId), value => restorableWorksheet(blankLeadership(sheet, ventureId), value)),
    [locked, setLocked] = useState(false),
    [message, setMessage] = useState(""),
    [error, setError] = useState("");
  const eligible = progress.events
    .filter(
      (e) =>
        e.type === "reflection-saved" &&
        /^(marketing|product|finance)-lab:/.test(e.entityId),
    )
    .filter((e) => {
      try {
        return (
          JSON.parse((e.payload as { text: string }).text).ventureId ===
          ventureId
        );
      } catch {
        return false;
      }
    });
  const fresh = (s: LeadershipSheet, reset = false, reference?: string) => {
    if (reset) {
      if (!window.confirm("Een nieuw werkblad starten? Download eerst een backup als je het huidige automatische concept wilt behouden.")) return;
      const ref = decisions.find(h => h.eventId === reference) ?? (s === "review" ? decisions.at(-1) : undefined);
      const d = blankLeadership(s, ventureId, ref?.eventId ?? null);
      if (ref) d.kind = ref.draft.kind;
      if (s === "review") d.values.reviewDate = localDate();
      store.saveDraft(`leadership:${ventureId}:${s}`, "draft", d);
      if (s === sheet) setDraft(d);
    }
    setSheet(s);
    setLocked(false);
    setMessage("Werkblad geopend; automatische concepten blijven per type behouden.");
    setError("");
  };
  const update = (d: LeadershipDraft) => {
    setDraft(d);
    setError("");
    setMessage("");
  };
  const changeRef = (eventId: string) => {
    const ref = decisions.find((h) => h.eventId === eventId);
    update({
      ...draft,
      referenceEventId: eventId || null,
      kind: ref?.draft.kind ?? draft.kind,
    });
  };
  return (
    <>
      <div className="lab-tabs" aria-label="Leiderschapswerkbladen">
        {leadershipSheets.map((s) => (
          <button
            type="button"
            key={s.id}
            className="button button-secondary"
            aria-pressed={sheet === s.id}
            onClick={() => fresh(s.id)}
          >
            {s.title}
          </button>
        ))}
      </div>
      <form
        className="workspace-form"
        onSubmit={(e) => {
          e.preventDefault();
          try {
            const d = leadershipSchema.parse(draft);
            if (
              !store.dispatch({
                ...eventBase(leadershipEntityId(d)),
                type: "reflection-saved",
                payload: { text: JSON.stringify(d) },
              })
            )
              throw Error(
                "Bewaren lukte niet. Controleer verplichte velden, besluitreferentie of opslag via Instellingen; open invoer blijft staan.",
              );
            store.clearDraft(`leadership:${ventureId}:${sheet}`);
            setLocked(true);
            setError("");
            setMessage(
              status === "session"
                ? "Alleen in dit tabblad vastgelegd; exporteer vóór sluiten."
                : "Origineel onveranderlijk vastgelegd in deze browser. Voeg later een aparte review toe.",
            );
          } catch (e) {
            setError(
              e instanceof Error && "issues" in e
                ? String(
                    (e as { issues: { message: string }[] }).issues[0]?.message,
                  )
                : e instanceof Error
                  ? e.message
                  : "Controleer de invoer.",
            );
          }
        }}
      >
        <section className="module-panel">
          <h2>{leadershipSheets.find((s) => s.id === sheet)!.title}</h2>
          <p>
            Open invoer wordt automatisch per werkblad en venture bewaard. Een bewaard
            werkblad blijft als origineel staan; maak voor nieuwe aannames een
            nieuw besluit of een review. Dit is lokale zelfrapportage, geen
            onafhankelijk auditbewijs.
          </p>
          <button
            className="button button-secondary"
            type="button"
            onClick={() => fresh(sheet, true)}
          >
            Nieuw werkblad van dit type
          </button>
          <fieldset disabled={status === "blocked" || locked || history.some(h => h.draft.recordId === draft.recordId)}>
            <label htmlFor="lead-kind">Soort invoer</label>
            <select
              id="lead-kind"
              value={draft.kind}
              disabled={sheet === "review"}
              onChange={(e) =>
                update({
                  ...draft,
                  kind: e.target.value as LeadershipDraft["kind"],
                })
              }
            >
              <option value="practice">Fictieve oefening</option>
              <option value="real">Eigen invoer, zelfgerapporteerd</option>
            </select>
            {sheet === "review" && (
              <>
                <label htmlFor="lead-reference">Oorspronkelijk besluit</label>
                <select
                  id="lead-reference"
                  value={draft.referenceEventId ?? ""}
                  onChange={(e) => changeRef(e.target.value)}
                >
                  <option value="">Kies een eerder volledig besluit</option>
                  {decisions.map((h, i) => (
                    <option value={h.eventId} key={h.eventId}>
                      Besluit {i + 1} ·{" "}
                      {h.occurredAt.slice(0, 16).replace("T", " ")} UTC ·{" "}
                      {h.draft.kind === "practice"
                        ? "fictief"
                        : "zelfgerapporteerd"}
                    </option>
                  ))}
                </select>
                {draft.kind === "real" && (
                  <p>
                    Schrijf de review van eigen invoer zelf. Een fictieve
                    voorbeeldreview hoort alleen bij een fictief besluit.
                  </p>
                )}
                {decisions.length === 0 && (
                  <p>
                    Bewaar eerst een besluit met volledige zelfreview. Concepten
                    blijven bewaard, maar zijn geen afgerond uitgangspunt voor
                    een review.
                  </p>
                )}
              </>
            )}
            <button
              className="button button-secondary"
              type="button"
              disabled={
                sheet === "review" &&
                (!draft.referenceEventId || draft.kind === "real")
              }
              onClick={() => {
                const d = leadershipExample(
                  sheet,
                  ventureId,
                  draft.referenceEventId,
                );
                d.kind = sheet === "review" ? draft.kind : "practice";
                if (sheet === "review") d.values.reviewDate = localDate();
                update(d);
                setMessage("Fictief voorbeeld geladen; nog niet opgeslagen.");
              }}
            >
              Laad fictief leiderschapsvoorbeeld
            </button>
            {leadershipSheets
              .find((s) => s.id === sheet)!
              .fields.map(([key, label]) => (
                <div className="lab-field" key={key}>
                  <label htmlFor={`lead-${key}`}>{label}</label>
                  {key === "reviewDate" ? (
                    <input
                      id={`lead-${key}`}
                      type="date"
                      value={draft.values[key]}
                      onChange={(e) =>
                        update({
                          ...draft,
                          values: { ...draft.values, [key]: e.target.value },
                        })
                      }
                    />
                  ) : (
                    <textarea
                      id={`lead-${key}`}
                      rows={3}
                      maxLength={220}
                      value={draft.values[key]}
                      onChange={(e) =>
                        update({
                          ...draft,
                          values: { ...draft.values, [key]: e.target.value },
                        })
                      }
                    />
                  )}
                </div>
              ))}
            {sheet === "premortem" && (
              <>
                <h3>Vijf concrete risico’s</h3>
                <p>
                  Kans is een kwalitatieve inschatting, geen gemeten frequentie.
                  Onbekend blijft onbekend. Geen optelling of vermenigvuldiging
                  tot risicoscore.
                </p>
                {draft.risks.map((r, i) => (
                  <section className="finance-week" key={i}>
                    <h4>Risico {i + 1}</h4>
                    {(
                      [
                        "failure",
                        "impact",
                        "signal",
                        "action",
                        "owner",
                      ] as const
                    ).map((k, j) => (
                      <div className="lab-field" key={k}>
                        <label htmlFor={`risk-${i}-${k}`}>
                          {
                            [
                              "Foutscenario",
                              "Impact",
                              "Vroeg signaal",
                              "Maatregel",
                              "Eigenaar",
                            ][j]
                          }{" "}
                          · risico {i + 1}
                        </label>
                        <input
                          id={`risk-${i}-${k}`}
                          maxLength={k === "owner" ? 60 : 80}
                          value={r[k]}
                          onChange={(e) =>
                            update({
                              ...draft,
                              risks: draft.risks.map((row, n) =>
                                n === i ? { ...row, [k]: e.target.value } : row,
                              ),
                            })
                          }
                        />
                      </div>
                    ))}
                    <label htmlFor={`risk-${i}-likelihood`}>
                      Kansinschatting · risico {i + 1}
                    </label>
                    <select
                      id={`risk-${i}-likelihood`}
                      value={r.likelihood}
                      onChange={(e) =>
                        update({
                          ...draft,
                          risks: draft.risks.map((row, n) =>
                            n === i
                              ? {
                                  ...row,
                                  likelihood: e.target
                                    .value as typeof row.likelihood,
                                }
                              : row,
                          ),
                        })
                      }
                    >
                      <option value="unknown">Onbekend</option>
                      <option value="low">Laag, kwalitatief</option>
                      <option value="medium">Middel, kwalitatief</option>
                      <option value="high">Hoog, kwalitatief</option>
                    </select>
                  </section>
                ))}
              </>
            )}
            <label htmlFor="lead-evidence-links">
              Bewaard venturebewijs koppelen (maximaal drie)
            </label>
            <select
              id="lead-evidence-links"
              multiple
              size={Math.min(5, Math.max(2, eligible.length))}
              value={draft.evidenceEventIds}
              onChange={(e) =>
                update({
                  ...draft,
                  evidenceEventIds: Array.from(
                    e.target.selectedOptions,
                    (o) => o.value,
                  ),
                })
              }
            >
              {eligible.map((e) => (
                <option key={e.id} value={e.id}>
                  {e.entityId.split(":")[0].replace("-lab", "")} ·{" "}
                  {e.occurredAt.slice(0, 16).replace("T", " ")} UTC ·{" "}
                  {JSON.parse((e.payload as { text: string }).text).kind ===
                  "practice"
                    ? "fictief"
                    : "zelfgerapporteerd"}
                </option>
              ))}
            </select>
            <p className="small muted">
              Alleen eerder bewaard marketing-, product- of financewerk van deze
              venture. Een koppeling verwijst naar de oorspronkelijke bewaarde
              versie; ze bewijst geen uitvoering of vraag. Met Ctrl/Cmd kun je
              meer selecteren.
            </p>
            <label htmlFor="lead-self-review">
              Mijn onderbouwde zelfreview
            </label>
            <textarea
              id="lead-self-review"
              maxLength={160}
              rows={3}
              value={draft.review}
              onChange={(e) => update({ ...draft, review: e.target.value })}
            />
            <label htmlFor="lead-status">Bewaarstatus</label>
            <select
              id="lead-status"
              value={draft.status}
              onChange={(e) =>
                update({
                  ...draft,
                  status: e.target.value as LeadershipDraft["status"],
                })
              }
            >
              <option value="draft">Concept, kan onvolledig zijn</option>
              <option value="ready">
                Zelfreview ingevuld, geen onafhankelijke goedkeuring
              </option>
            </select>
            <button className="button button-primary">
              Leg origineel vast
            </button>
          </fieldset>
          {error && (
            <p className="error-text" role="alert">
              {error}
            </p>
          )}
          {message && (
            <p className="success-message" role="status">
              {message}
            </p>
          )}
        </section>
      </form>
      <section className="module-panel">
        <h2>Bewaarde besluiten en werkbladen</h2>
        <p>
          Alleen expliciet opgeslagen versies staan hieronder. Een reviewdatum
          is een lokale herinnering, geen notificatie of uitgevoerde review.
        </p>
        {history.length ? (
          history.map((h, i) => (
            <details key={h.eventId}>
              <summary>
                {h.draft.worksheet === "decision" && h.draft.status === "ready"
                  ? `Besluit ${decisions.findIndex((d) => d.eventId === h.eventId) + 1}`
                  : `${leadershipSheets.find((s) => s.id === h.draft.worksheet)!.title} ${i + 1}`}{" "}
                · {h.occurredAt.slice(0, 16).replace("T", " ")} UTC ·{" "}
                {h.draft.kind === "practice" ? "fictief" : "zelfgerapporteerd"}
                {h.draft.worksheet === "decision" &&
                dueDecision(h.draft.values.reviewDate, localDate())
                  ? " · reviewdatum bereikt"
                  : ""}
              </summary>
              <p>
                {h.draft.status === "draft" ? "Concept" : "Zelfreview ingevuld"}
                ; geen onafhankelijke inhoudscontrole.
              </p>
              {h.draft.worksheet === "review" && (
                <p>
                  Review van besluit{" "}
                  {decisions.findIndex(
                    (d) => d.eventId === h.draft.referenceEventId,
                  ) + 1}
                  ; origineel blijft ongewijzigd.
                </p>
              )}
              {Object.entries(h.draft.values).map(([k, v]) => (
                <p key={k}>
                  <strong>
                    {
                      leadershipSheets
                        .find((s) => s.id === h.draft.worksheet)!
                        .fields.find(([id]) => id === k)?.[1]
                    }
                    :
                  </strong>{" "}
                  {v || "Open"}
                </p>
              ))}
              {h.draft.worksheet === "premortem" &&
                h.draft.risks.map((r, n) => (
                  <p key={n}>
                    Risico {n + 1}: {r.failure || "open"} · kans {r.likelihood}{" "}
                    · impact {r.impact || "open"} · signaal {r.signal || "open"}{" "}
                    · maatregel {r.action || "open"} · eigenaar{" "}
                    {r.owner || "open"}
                  </p>
                ))}
              <p>Zelfreview: {h.draft.review || "open"}</p>
              {h.draft.evidenceEventIds.map((eid) => {
                const e = progress.events.find((e) => e.id === eid)!;
                return (
                  <details key={eid}>
                    <summary>
                      Gekoppelde bewaarde{" "}
                      {e.entityId.split(":")[0].replace("-lab", "")}versie ·{" "}
                      {e.occurredAt.slice(0, 16).replace("T", " ")} UTC
                    </summary>
                    <p style={{ whiteSpace: "pre-wrap" }}>
                      {e.type === "reflection-saved"
                        ? e.entityId.startsWith("finance-lab:")
                          ? financeSummary(parseFinanceNote(e.payload.text))
                          : e.entityId.startsWith("marketing-lab:")
                            ? marketingSummary(
                                parseMarketingNote(e.payload.text),
                              )
                            : productSummary(parseProductNote(e.payload.text))
                        : ""}
                    </p>
                  </details>
                );
              })}
              {h.draft.worksheet === "decision" &&
                h.draft.status === "ready" && (
                  <button
                    type="button"
                    className="button button-secondary"
                    onClick={() => {
                      fresh("review", true, h.eventId);
                    }}
                  >
                    Review dit besluit
                  </button>
                )}
            </details>
          ))
        ) : (
          <p>Nog geen werkbladen vastgelegd.</p>
        )}
        <Link className="text-link" href="/ventures/">
          Koppel bewaard werk aan je weekmissie
        </Link>
      </section>
      <Choices />
    </>
  );
}
export function LeadershipLab() {
  const { progress, store, status } = useProgress();
  if (status === "loading") return <p>Je besliswerk laden…</p>;
  const active = progress.ventures.find(
    (v) => v.id === progress.profile.activeVentureId,
  );
  const choices = [
    ...new Map([
      ...progress.ventures.map((v) => [v.id, v.name] as const),
      ...["Reviewell", "SOLRIO", "QDocs", "Shatterpath"]
        .filter((n) => !progress.ventures.some((v) => v.id === n.toLowerCase()))
        .map((n) => [n.toLowerCase(), n] as const),
    ]).entries(),
  ];
  return (
    <>
      <section className="venture-toolbar">
        <label htmlFor="lead-venture">Focusventure voor dit besluit</label>
        <select
          id="lead-venture"
          value={active?.id ?? ""}
          disabled={status === "blocked"}
          onChange={(e) =>
            progress.ventures.some((v) => v.id === e.target.value)
              ? store.activateVenture(e.target.value)
              : store.chooseVenture(e.target.value)
          }
        >
          <option value="">Kies je context</option>
          {choices.map(([id, n]) => (
            <option key={id} value={id}>
              {n}
            </option>
          ))}
        </select>
      </section>
      <p className="note-box">
        Doel, afweging en latere uitkomst staan apart. Geen automatische
        teamberichten, afspraken of zakelijke uitvoering. Gebruik
        geanonimiseerde of fictieve gegevens; maak regelmatig een backup via
        Instellingen.
      </p>
      {active ? (
        <Journal key={active.id} ventureId={active.id} />
      ) : (
        <p>Kies eerst een venture als context.</p>
      )}
    </>
  );
}
