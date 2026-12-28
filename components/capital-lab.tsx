"use client";
import { useDraftState } from "@/lib/progress/use-draft-state";
import Link from "next/link";
import { useState } from "react";
import { useProgress } from "./progress-provider";
import { eventBase } from "@/lib/progress/model";
import { eur, type Period } from "@/lib/finance/math";
import { leadershipHistory, leadershipSummary } from "@/lib/leadership/journal";
import {
  blankCapital,
  capitalExample,
  capitalFields,
  capitalFromFields,
  capitalNotes,
  parseCapital,
  capitalEntityId,
  capitalSummary,
  scenarioNames,
  type CapitalDraft,
} from "@/lib/capital/drafts";
import { periodicNPV, scenarioRange, liquidity } from "@/lib/capital/models";
const periods: Record<Period, string> = {
  week: "week",
  month: "maand",
  year: "jaar",
};
function Sheet({
  ventureId,
  sheet,
}: {
  ventureId: string;
  sheet: CapitalDraft["worksheet"];
}) {
  const { progress, store, status } = useProgress();
  const note = capitalNotes(progress.notes, ventureId)
    .map((n) => parseCapital(n.text))
    .find((d) => d.worksheet === sheet);
  const [base] = useState(() => note ?? blankCapital(sheet, ventureId));
  const [fields, setFields] = useDraftState(`capital:${ventureId}:${sheet}`, "fields", () => capitalFields(base)),
    [error, setError] = useState(""),
    [message, setMessage] = useState("");
  const [alternative, setAlternative] = useDraftState(`capital:${ventureId}:${sheet}`, "alternative", 0, value => typeof value === "number" && Number.isInteger(value) && value >= 0 && value < 4);
  const decisions = leadershipHistory(progress.events, ventureId).filter(
    (h) => h.draft.worksheet === "decision" && h.draft.status === "ready",
  );
  const update = (k: string, v: string) => {
    setFields((f) => ({ ...f, [k]: v }));
    setMessage("");
    setError("");
  };
  let draft: CapitalDraft | undefined,
    previewError = "";
  try {
    draft = capitalFromFields(base, fields);
  } catch (e) {
    previewError = errorText(e);
  }
  const results = draft?.alternatives.map((a) =>
    a.flows.map((flows) =>
      periodicNPV(
        a.initial,
        flows.slice(0, draft.periods),
        draft.ratePercent,
        draft.period,
        draft.ratePeriod,
      ),
    ),
  );
  const text = (key: string, label: string, max = 180) => (
    <div className="lab-field" key={key}>
      <label htmlFor={`capital-${key}`}>{label}</label>
      <textarea
        id={`capital-${key}`}
        maxLength={max}
        rows={3}
        value={fields[key] ?? ""}
        onChange={(e) => update(key, e.target.value)}
      />
    </div>
  );
  const input = (
    key: string,
    label: string,
    type: "text" | "date" = "text",
  ) => (
    <div className="lab-field" key={key}>
      <label htmlFor={`capital-${key}`}>{label}</label>
      <input
        id={`capital-${key}`}
        type={type}
        inputMode={type === "text" ? "decimal" : undefined}
        value={fields[key] ?? ""}
        onChange={(e) => update(key, e.target.value)}
        placeholder={type === "text" ? "Onbekend" : undefined}
      />
    </div>
  );
  return (
    <form
      className="workspace-form"
      onSubmit={(e) => {
        e.preventDefault();
        try {
          const d = capitalFromFields(base, fields);
          if (
            !store.dispatch({
              ...eventBase(capitalEntityId(d)),
              type: "reflection-saved",
              payload: { text: JSON.stringify(d) },
            })
          )
            throw Error(
              "Bewaren lukte niet. Herstel opslag of controleer de gekoppelde besluitversie; open invoer blijft staan.",
            );
          store.clearDraft(`capital:${ventureId}:${sheet}`);
          setError("");
          setMessage(
            status === "session"
              ? "Alleen in dit tabblad bewaard; exporteer vóór sluiten."
              : "Allocatiewerkblad opgeslagen in deze browser.",
          );
        } catch (e) {
          setError(errorText(e));
        }
      }}
    >
      <section className="module-panel">
        <h2>
          {sheet === "allocation"
            ? "Alternatieven en allocatiememo"
            : "Diligencecanvas"}
        </h2>
        <p>
          Bewaar vóór wisselen, navigeren of herladen. Concept mag onvolledig
          zijn; volledige zelfreview controleert velden, geen professionele
          juistheid. Dit werkblad is wijzigbaar; je eerdere bewaarde events
          blijven in de backup. Leg een definitieve afweging apart vast in het{" "}
          <Link className="text-link" href="/labs/leadership/">
            beslislogboek
          </Link>
          .
        </p>
        <fieldset disabled={status === "blocked"}>
          <label htmlFor="capital-kind">Soort invoer</label>
          <select
            id="capital-kind"
            value={fields.kind}
            onChange={(e) => update("kind", e.target.value)}
          >
            <option value="practice">Fictieve oefening</option>
            <option value="real">
              Eigen invoer en aannames, zelfgerapporteerd
            </option>
          </select>
          <button
            className="button button-secondary"
            type="button"
            onClick={() => {
              setFields(
                capitalFields(capitalExample(sheet, ventureId, base.recordId)),
              );
              setMessage("Fictief voorbeeld geladen; nog niet opgeslagen.");
              setError("");
            }}
          >
            Laad fictief allocatievoorbeeld
          </button>
          {sheet === "allocation" && (
            <div className="button-row">
              {(
                [
                  ["invest", "Oefen investeren"],
                  ["reserve", "Oefen reserveren"],
                  ["stop", "Oefen stoppen"],
                ] as const
              ).map(([v, label]) => (
                <button
                  type="button"
                  className="button button-secondary"
                  key={v}
                  onClick={() => {
                    setFields(
                      capitalFields(
                        capitalExample(sheet, ventureId, base.recordId, v),
                      ),
                    );
                    setMessage(
                      "Fictief keuzescenario geladen; nog niet opgeslagen. Geen advies of uitvoering.",
                    );
                    setError("");
                  }}
                >
                  {label}
                </button>
              ))}
            </div>
          )}
          {text("context", "Zakelijke context en afbakening")}
          {text(
            "source",
            "Bron, fictief-label, kostenpakket en ontbrekende posten",
          )}
          {sheet === "allocation" ? (
            <>
              <p>
                Vier wederzijds exclusieve alternatieven voor dezelfde middelen,
                geen opgetelde portefeuille. Neem eigen onderneming, buffer en
                uitstel/stop expliciet mee. EUR exclusief belastingen;
                kasstromen zijn extra netto ontvangsten min betalingen tegenover
                de nuloptie. Opzet op t=0; latere stromen op einde periode. Geen
                afschrijving als kaspost, geen terminalwaarde of IRR. Tijd
                apart, niet automatisch in EUR gewaardeerd.
              </p>
              <div className="finance-two">
                <div>
                  <label htmlFor="capital-period">Kasstroomperiode</label>
                  <select
                    id="capital-period"
                    value={fields.period}
                    onChange={(e) => update("period", e.target.value)}
                  >
                    {Object.entries(periods).map(([v, n]) => (
                      <option key={v} value={v}>
                        {n}
                      </option>
                    ))}
                  </select>
                </div>
                <div>
                  <label htmlFor="capital-ratePeriod">
                    Periode van de discontovoet
                  </label>
                  <select
                    id="capital-ratePeriod"
                    value={fields.ratePeriod}
                    onChange={(e) => update("ratePeriod", e.target.value)}
                  >
                    {Object.entries(periods).map(([v, n]) => (
                      <option key={v} value={v}>
                        {n}
                      </option>
                    ))}
                  </select>
                </div>
              </div>
              {input(
                "ratePercent",
                "Fictieve discontovoet per gekozen periode (%)",
              )}
              <label htmlFor="capital-periods">
                Aantal gemodelleerde perioden
              </label>
              <select
                id="capital-periods"
                value={fields.periods}
                onChange={(e) => update("periods", e.target.value)}
              >
                {[1, 2, 3].map((n) => (
                  <option key={n} value={n}>
                    {n}
                  </option>
                ))}
              </select>
              {input("cash", "Beschikbare startkas EUR")}
              {input(
                "buffer",
                "Eigen minimale kasgrens EUR (aanname, geen norm)",
              )}
              <p>
                NPV = −initiële inzet + som(kasstroom_t / (1 + perioderente)^t).
                Rente groter dan −100%; dezelfde periodiciteit vereist. Een
                periodewijziging rekent niets om. Eén illustratieve voet geldt
                voor alle opties; dit is geen risicokalibratie. 10% in het
                voorbeeld is fictief, geen actuele marktrente of aanbevolen
                rendement.
              </p>
              <label htmlFor="capital-alternative">
                Te bewerken alternatief
              </label>
              <select
                id="capital-alternative"
                value={alternative}
                onChange={(e) => setAlternative(Number(e.target.value))}
              >
                {[0, 1, 2, 3].map((i) => (
                  <option key={i} value={i}>
                    {i + 1} · {fields[`alternatives.${i}.name`] || "Onbenoemd"}
                  </option>
                ))}
              </select>
              <section className="finance-week">
                <h3>Alternatief {alternative + 1}</h3>
                {text(
                  `alternatives.${alternative}.name`,
                  "Naam van dit alternatief",
                  40,
                )}
                {input(
                  `alternatives.${alternative}.initial`,
                  "Initiële geldinzet op t=0 EUR",
                )}
                {input(
                  `alternatives.${alternative}.setupHours`,
                  "Eenmalig tijdsbeslag uren",
                )}
                {input(
                  `alternatives.${alternative}.hoursPerPeriod`,
                  "Tijdsbeslag uren per gekozen periode",
                )}
                {text(
                  `alternatives.${alternative}.risk`,
                  "Specifieke risico’s en uitvoerbaarheid",
                  80,
                )}
                {text(
                  `alternatives.${alternative}.assumption`,
                  "Aannames, verliescapaciteit en tegenbewijs",
                  80,
                )}
                {scenarioNames.map((name, s) => (
                  <section key={name}>
                    <h4>{name} · netto kasstromen EUR</h4>
                    {Array.from(
                      { length: Number(fields.periods || 2) },
                      (_, i) =>
                        input(
                          `alternatives.${alternative}.flows.${s}.${i}`,
                          `${name} · einde periode ${i + 1}`,
                        ),
                    )}
                  </section>
                ))}
              </section>
              <h3>Vergelijking en modelbereik</h3>
              <p>
                De scenarioband is minimum–maximum van deze drie ingevulde
                scenario's, geen kansverdeling of zeker waarderingsbereik. Bij
                een onbekend scenario blijft de band onbekend. PV is alleen de
                waarde van de gemodelleerde projectkasstromen, geen volledige
                bedrijfswaardering. Ontbrekende latere kasstromen/restwaarde
                worden niet stil geschat.
              </p>
              <div className="finance-two">
                {draft?.alternatives.map((a, i) => {
                  const ns = results![i],
                    pv = a.flows.map((f) =>
                      periodicNPV(
                        0,
                        f.slice(0, draft.periods),
                        draft.ratePercent,
                        draft.period,
                        draft.ratePeriod,
                      ),
                    ),
                    band = scenarioRange(ns),
                    pvBand = scenarioRange(pv),
                    cash = liquidity(
                      draft.cash,
                      a.initial,
                      a.flows[2].slice(0, draft.periods),
                      draft.buffer,
                    );
                  return (
                    <section className="finance-week" key={i}>
                      <h4>
                        {i + 1} · {a.name || "Onbenoemd"}
                      </h4>
                      {ns.map((n, s) => (
                        <p key={s}>
                          {scenarioNames[s]} NPV: {eur(n)}.
                        </p>
                      ))}
                      <p>
                        NPV-scenarioband:{" "}
                        {band
                          ? `${eur(band.low)} tot ${eur(band.high)}`
                          : "Onbekend"}
                        .
                      </p>
                      <p>
                        PV-projectkasstromen:{" "}
                        {pvBand
                          ? `${eur(pvBand.low)} tot ${eur(pvBand.high)}`
                          : "Onbekend"}
                        .
                      </p>
                      <p>
                        Laagste gemodelleerde kas na inzet en downside-stromen:{" "}
                        {eur(cash.minimum)}. Ruimte boven eigen kasgrens:{" "}
                        {eur(cash.bufferGap)}.
                      </p>
                      <p>
                        Kascontrole alleen op t=0 en periode-einden;
                        tussentijdse tekorten en overige bedrijfsstromen
                        ontbreken. Geen automatisch advies of gerangschikte
                        winnaar.
                      </p>
                    </section>
                  );
                })}
              </div>
              <h3>Gevoeligheid van het geselecteerde alternatief</h3>
              <p>
                Alleen de discontovoet verandert met vijf procentpunten;
                basisstromen blijven gelijk. Geen risicokalibratie of
                kansschatting. Niet-positieve of gemengde kasstromen hoeven niet
                hetzelfde gevoeligheidspatroon te hebben als positieve stromen.
              </p>
              {[-5, 0, 5].map((delta) => {
                const rate =
                  draft?.ratePercent === null ||
                  draft?.ratePercent === undefined
                    ? null
                    : draft.ratePercent + delta;
                const a = draft?.alternatives[alternative];
                return (
                  <p key={delta}>
                    Rente {rate === null ? "onbekend" : `${rate}%`} per{" "}
                    {periods[(fields.ratePeriod || "year") as Period]}:{" "}
                    {eur(
                      a && draft
                        ? periodicNPV(
                            a.initial,
                            a.flows[0].slice(0, draft.periods),
                            rate,
                            draft.period,
                            draft.ratePeriod,
                          )
                        : null,
                    )}
                    .
                  </p>
                );
              })}
              <h3>Allocatiememo</h3>
              <label htmlFor="capital-choice">
                Gekozen optie (geen uitvoering)
              </label>
              <select
                id="capital-choice"
                value={fields.choice}
                onChange={(e) => update("choice", e.target.value)}
              >
                <option value="">Nog geen keuze</option>
                {[0, 1, 2, 3].map((i) => (
                  <option value={i} key={i}>
                    {i + 1} · {fields[`alternatives.${i}.name`] || "Onbenoemd"}
                  </option>
                ))}
              </select>
              {text("reason", "Reden, kasruimte en uitvoering")}
              {text(
                "rejected",
                "Afgewezen alternatieven en opportuniteitskosten",
              )}
              {text(
                "uncertainty",
                "Onzekerheid en benodigde aanvullende informatie",
              )}
              {text(
                "signals",
                "Herzieningssignalen en begrensde volgende stap",
              )}
              {input("reviewDate", "Reviewdatum", "date")}
            </>
          ) : (
            <>
              <p>
                Drie eigen oefenvragen over financiële informatie, operatie en
                integratie. Beschrijf wat je zou willen controleren; de app
                vraagt geen echte documenten op en benadert geen account.
                Gebruik geen privégegevens. Een ingevuld canvas is geen
                afgeronde diligence of juridisch/fiscaal oordeel.
              </p>
              {[0, 1, 2].map((i) => (
                <section className="finance-week" key={i}>
                  <h3>Bewijsverzoek {i + 1}</h3>
                  {(
                    ["request", "missing", "redFlag", "stop", "owner"] as const
                  ).map((k, j) =>
                    text(
                      `diligence.${i}.${k}`,
                      [
                        "Gewenst bewijs",
                        "Ontbrekende gegevens",
                        "Rode vlag",
                        "Stopcriterium",
                        "Verantwoordelijke oefenrol",
                      ][j],
                      k === "owner" ? 40 : 60,
                    ),
                  )}
                </section>
              ))}
            </>
          )}
          <label htmlFor="capital-decisionEventId">
            Koppel eerder volledig Leadership-besluit van deze venture
          </label>
          <select
            id="capital-decisionEventId"
            value={fields.decisionEventId}
            onChange={(e) => update("decisionEventId", e.target.value)}
          >
            <option value="">Geen koppeling</option>
            {decisions.map((h, i) => (
              <option key={h.eventId} value={h.eventId}>
                Besluit {i + 1} · {h.occurredAt.slice(0, 16).replace("T", " ")}{" "}
                UTC ·{" "}
                {h.draft.kind === "practice" ? "fictief" : "zelfgerapporteerd"}
              </option>
            ))}
          </select>
          {draft?.decisionEventId && (
            <details>
              <summary>Lees de gekoppelde oorspronkelijke afweging</summary>
              <p style={{ whiteSpace: "pre-wrap" }}>
                {decisions.find((h) => h.eventId === draft.decisionEventId)
                  ? leadershipSummary(
                      decisions.find(
                        (h) => h.eventId === draft.decisionEventId,
                      )!.draft,
                    )
                  : "Gekoppelde versie niet beschikbaar; bewaren vraagt een geldige eerdere versie."}
              </p>
            </details>
          )}
          {text("review", "Mijn onderbouwde zelfreview", 160)}
          <label htmlFor="capital-status">Bewaarstatus</label>
          <select
            id="capital-status"
            value={fields.status}
            onChange={(e) => update("status", e.target.value)}
          >
            <option value="draft">Concept, kan onvolledig zijn</option>
            <option value="ready">
              Zelfreview ingevuld, geen onafhankelijke goedkeuring
            </option>
          </select>
          <p className="small muted">
            Notatie 1234,56 of 1234.56, maximaal twee decimalen en 1 miljard per
            numeriek veld, geen duizendtallen. Leeg blijft onbekend. Kasstromen
            mogen negatief zijn. EUR-weergave twee decimalen; NPV blijft
            ongerond tot weergave. Buffer en tijd zijn eigen aannames, geen
            professionele normen.
          </p>
          <button className="button button-primary">
            Bewaar allocatiewerkblad
          </button>
          <button
            className="button button-secondary"
            type="button"
            disabled={!draft}
            onClick={() => {
              if (!draft) return;
              const blob = new Blob([capitalSummary(draft)], {
                  type: "text/plain;charset=utf-8",
                }),
                url = URL.createObjectURL(blob),
                a = document.createElement("a");
              a.href = url;
              a.download = "royal-skills-allocatiememo.txt";
              a.click();
              URL.revokeObjectURL(url);
              setMessage(
                "Huidige geldige invoer aangeboden als tekstdownload; dit bewaart geen nieuwe versie.",
              );
            }}
          >
            Download huidige memo-invoer
          </button>
        </fieldset>
        {previewError && (
          <p role="status" className="error-text">
            Berekening/zelfreview niet beschikbaar: {previewError}
          </p>
        )}
        {error && (
          <p role="alert" className="error-text">
            {error}
          </p>
        )}
        {message && (
          <p role="status" className="success-message">
            {message}
          </p>
        )}
        <p>
          <Link className="text-link" href="/ventures/">
            Neem bewaard werk over als praktijkobservatie
          </Link>
          . Kies zelf missie en soort bewijs; geen lab-XP.
        </p>
      </section>
    </form>
  );
}
function errorText(e: unknown) {
  return e instanceof Error && "issues" in e
    ? String((e as { issues: { message: string }[] }).issues[0]?.message)
    : e instanceof Error
      ? e.message
      : "Controleer de invoer.";
}
export function CapitalLab() {
  const { progress, store, status } = useProgress();
  const [sheet, setSheet] = useDraftState<CapitalDraft["worksheet"]>(`capital:selection:${progress.profile.activeVentureId ?? "general"}`, "sheet", "allocation", value => value === "allocation" || value === "diligence");
  if (status === "loading") return <p>Je allocatiewerk laden…</p>;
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
        <label htmlFor="capital-venture">Focusventure voor allocatie</label>
        <select
          id="capital-venture"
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
        Zakelijke leermodellen met fictieve aannames. Geen persoonlijk
        beleggingsadvies, live marktdata, financieringsaanvraag of transactie.
        Bewaar vóór wisselen/navigeren en exporteer regelmatig.
      </p>
      <div className="lab-tabs">
        <button
          type="button"
          className="button button-secondary"
          aria-pressed={sheet === "allocation"}
          onClick={() => setSheet("allocation")}
        >
          Alternatieven en memo
        </button>
        <button
          type="button"
          className="button button-secondary"
          aria-pressed={sheet === "diligence"}
          onClick={() => setSheet("diligence")}
        >
          Diligencecanvas
        </button>
      </div>
      {active ? (
        <Sheet
          key={`${active.id}:${sheet}`}
          ventureId={active.id}
          sheet={sheet}
        />
      ) : (
        <p>Kies eerst één venture als context.</p>
      )}
    </>
  );
}
