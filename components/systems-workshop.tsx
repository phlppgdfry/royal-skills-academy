"use client";
import { useDraftState } from "@/lib/progress/use-draft-state";
import { restorableWorksheet } from "@/lib/progress/drafts";
import Link from "next/link";
import { useState } from "react";
import { useProgress } from "./progress-provider";
import { eventBase } from "@/lib/progress/model";
import {
  sheets,
  blankWorkshop,
  workshopExample,
  workshopNotes,
  parseWorkshop,
  workshopEntityId,
  workshopSchema,
  missingWorkshop,
  roiLabels,
  parseROI,
  improvement,
  evaluationSummary,
  dryRun,
  faultCases,
  type Sheet,
  type Workshop,
} from "@/lib/leverage/workshop";
function Editor({ ventureId, sheet }: { ventureId: string; sheet: Sheet }) {
  const { progress, store, status } = useProgress();
  const saved = workshopNotes(progress.notes, ventureId)
    .map((n) => parseWorkshop(n.text))
    .find((d) => d.worksheet === sheet);
  const [draft, setDraft] = useDraftState<Workshop>(`systems:${ventureId}:${sheet}`, "draft",
    () => saved ?? blankWorkshop(sheet, ventureId),
    value => restorableWorksheet(blankWorkshop(sheet, ventureId), value),
  );
  const [roiFields, setROI] = useDraftState<Record<string, string>>(`systems:${ventureId}:${sheet}`, "roiFields", () =>
    Object.fromEntries(
      Object.entries(draft.roi).map(([k, v]) => [
        k,
        v === null ? "" : String(v).replace(".", ","),
      ]),
    ),
  );
  const [message, setMessage] = useState(""),
    [error, setError] = useState("");
  const [fault, setFault] = useState<(typeof faultCases)[number]>("normal");
  const [trace, setTrace] = useState<string[]>([]);
  const definition = sheets.find((s) => s.id === sheet)!;
  let roi: Workshop["roi"] | undefined,
    roiError = "";
  try {
    roi = parseROI(roiFields);
  } catch (e) {
    roiError =
      e instanceof Error && "issues" in e
        ? String((e as { issues: { message: string }[] }).issues[0]?.message)
        : e instanceof Error
          ? e.message
          : "Controleer de getallen.";
  }
  const value = roi ? improvement(roi) : undefined;
  const update = (d: Workshop) => {
    setDraft(d);
    setMessage("");
    setError("");
  };
  const number = (n: number | null | undefined) =>
    n === null || n === undefined
      ? "Onbekend"
      : n.toLocaleString("nl-BE", { maximumFractionDigits: 2 });
  return (
    <form
      className="workspace-form"
      onSubmit={(e) => {
        e.preventDefault();
        try {
          const d = workshopSchema.parse({
            ...draft,
            roi: sheet === "roi" ? parseROI(roiFields) : draft.roi,
          });
          if (
            !store.dispatch({
              ...eventBase(workshopEntityId(d)),
              type: "reflection-saved",
              payload: { text: JSON.stringify(d) },
            })
          )
            throw Error(
              "Bewaren lukte niet; herstel opslag via Instellingen. Je open invoer blijft staan.",
            );
          store.clearDraft(`systems:${ventureId}:${sheet}`);
          setError("");
          setMessage(
            status === "session"
              ? "Alleen in dit tabblad bewaard; exporteer vóór sluiten."
              : "Werkblad opgeslagen in deze browser.",
          );
        } catch (e) {
          setError(
            e instanceof Error && "issues" in e
              ? String(
                  (e as { issues: { message: string }[] }).issues[0]?.message,
                )
              : e instanceof Error
                ? e.message
                : "Controleer je invoer.",
          );
        }
      }}
    >
      <section className="module-panel">
        <h2>{definition.title}</h2>
        <p>
          Concepten mogen onvolledig zijn. “Zelfreview ingevuld” vereist alle
          genoemde velden; dit bewijst geen uitvoering of kwaliteit. Maximaal
          220 tekens per toelichting. Bewaar vóór werkblad- of venturewisseling.
        </p>
        <fieldset disabled={status === "blocked"}>
          <label htmlFor="systems-kind">Soort invoer</label>
          <select
            id="systems-kind"
            value={draft.kind}
            onChange={(e) =>
              update({ ...draft, kind: e.target.value as Workshop["kind"] })
            }
          >
            <option value="practice">Fictieve oefening</option>
            <option value="real">Eigen invoer, zelfgerapporteerd</option>
          </select>
          <button
            className="button button-secondary"
            type="button"
            onClick={() => {
              const d = workshopExample(sheet, ventureId, draft.recordId);
              update(d);
              setROI(
                Object.fromEntries(
                  Object.entries(d.roi).map(([k, v]) => [
                    k,
                    v === null ? "" : String(v).replace(".", ","),
                  ]),
                ),
              );
              setMessage("Fictief voorbeeld geladen; nog niet opgeslagen.");
              setTrace([]);
            }}
          >
            Laad fictief werkbladvoorbeeld
          </button>
          {definition.fields.map(([key, label]) => (
            <div className="lab-field" key={key}>
              <label htmlFor={`systems-${key}`}>{label}</label>
              <textarea
                id={`systems-${key}`}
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
            </div>
          ))}
          {sheet === "evaluation" && (
            <>
              <h3>Tien evaluatievoorbeelden</h3>
              <p>
                Verwacht gedrag en ernstige fout staan vóór beoordeling vast.
                Resultaten zijn door jou ingevuld, geen betaalde modelrun.
                Maximaal 60 tekens per rijveld; gebruik fictieve, korte
                gevallen. “Niet uitgevoerd” telt niet als geslaagd.
              </p>
              {draft.rows.map((r, i) => (
                <section className="finance-week" key={i}>
                  <h4>Voorbeeld {i + 1}</h4>
                  {(["input", "expected", "severe", "result"] as const).map(
                    (key, j) => (
                      <div className="lab-field" key={key}>
                        <label htmlFor={`eval-${i}-${key}`}>
                          {
                            [
                              "Invoer",
                              "Verwacht gedrag",
                              "Ernstige fout",
                              "Waargenomen resultaat",
                            ][j]
                          }{" "}
                          · voorbeeld {i + 1}
                        </label>
                        <input
                          id={`eval-${i}-${key}`}
                          value={r[key]}
                          maxLength={60}
                          onChange={(e) =>
                            update({
                              ...draft,
                              rows: draft.rows.map((row, k) =>
                                k === i
                                  ? { ...row, [key]: e.target.value }
                                  : row,
                              ),
                            })
                          }
                        />
                      </div>
                    ),
                  )}
                  <label htmlFor={`eval-${i}-verdict`}>
                    Beoordeling · voorbeeld {i + 1}
                  </label>
                  <select
                    id={`eval-${i}-verdict`}
                    value={r.verdict}
                    onChange={(e) =>
                      update({
                        ...draft,
                        rows: draft.rows.map((row, k) =>
                          k === i
                            ? {
                                ...row,
                                verdict: e.target.value as typeof row.verdict,
                              }
                            : row,
                        ),
                      })
                    }
                  >
                    <option value="not-run">Niet uitgevoerd</option>
                    <option value="pass">Voldoet volgens mijn review</option>
                    <option value="fail">Voldoet niet</option>
                    <option value="critical">Ernstige fout</option>
                  </select>
                </section>
              ))}
              <p className="note-box">
                {evaluationSummary(draft.rows).assessed}/10 beoordeeld;{" "}
                {evaluationSummary(draft.rows).passed}/10 volgens zelfreview
                voldaan; {evaluationSummary(draft.rows).critical} ernstige
                fouten. Een kleine set bewijst geen algemene juistheid.
                Onderzoek iedere ernstige fout afzonderlijk.
              </p>
            </>
          )}
          {sheet === "automation" && (
            <section className="note-box">
              <h3>Deterministische droge proef</h3>
              <p>
                Deze vaste oefenpaden voeren je vrije tekst niet uit en testen
                geen echte integratie. Eigenaar: Noor; controle: bron en status
                vóór vervolg; terugval: handmatig met dezelfde vraag-ID.
              </p>
              <label htmlFor="systems-fault">Foutscenario</label>
              <select
                id="systems-fault"
                value={fault}
                onChange={(e) => {
                  setFault(e.target.value as typeof fault);
                  setTrace([]);
                }}
              >
                {faultCases.map((f, i) => (
                  <option key={f} value={f}>
                    {
                      [
                        "Normale vraag",
                        "Dubbele trigger",
                        "Timeout, uitkomst onbekend",
                        "Gedeeltelijk succes",
                        "Handmatige stop",
                      ][i]
                    }
                  </option>
                ))}
              </select>
              <button
                className="button button-secondary"
                type="button"
                onClick={() => setTrace(dryRun(fault))}
              >
                Doorloop droge proef
              </button>
              {trace.length > 0 && (
                <ol aria-live="polite">
                  {trace.map((t) => (
                    <li key={t}>{t}</li>
                  ))}
                </ol>
              )}
              <p>
                De getoonde trace is tijdelijk. Neem de relevante observatie
                zelf in het plan op en bewaar; dit is geen uitvoeringslog.
              </p>
            </section>
          )}
          {sheet === "roi" && (
            <>
              <h3>Netto verbeterwaarde per gelijke periode</h3>
              <p>
                Netto minuten = volume × (tijd vóór − uitvoering ná − controle
                ná − verwacht herstel ná) − onderhoud per periode. Netto waarde
                = netto minuten / 60 × veronderstelde uurwaarde − overige
                terugkerende kosten. Eenmalige opzetwaarde = opzetminuten / 60 ×
                uurwaarde + overige opzetkosten. Terugverdientijd = opzetwaarde
                / positieve netto periodewaarde.
              </p>
              <p>
                EUR, geen belastingmodel. Uurwaarde is een aanname, vrijgekomen
                tijd geen ontvangen geld. Kosten tellen alleen mee als ze niet
                al in tijdposten zitten. Gelijke periode en gelijke kwaliteit
                vereist; de berekening bewijst geen ROI. Leeg blijft onbekend;
                gehele volumes. Notatie 1234,56 of 1234.56, geen duizendtallen.
                Maximaal 1 miljoen per veld, twee decimalen; afronding alleen
                bij weergave.
              </p>
              {Object.entries(roiLabels).map(([k, label]) => (
                <div className="lab-field" key={k}>
                  <label htmlFor={`roi-${k}`}>{label}</label>
                  <input
                    id={`roi-${k}`}
                    inputMode="decimal"
                    value={roiFields[k] ?? ""}
                    onChange={(e) => {
                      setROI((f) => ({ ...f, [k]: e.target.value }));
                      setMessage("");
                    }}
                  />
                </div>
              ))}
              {roiError && (
                <p role="status" className="error-text">
                  {roiError}
                </p>
              )}
              <div className="note-box" aria-live="polite">
                <p>Netto minuten per periode: {number(value?.netMinutes)}.</p>
                <p>
                  Netto geschatte waarde: {number(value?.netValue)} EUR per
                  periode.
                </p>
                <p>Eenmalige opzetwaarde: {number(value?.setupValue)} EUR.</p>
                <p>
                  Terugverdientijd:{" "}
                  {value?.netValue !== null &&
                  value?.netValue !== undefined &&
                  value.netValue <= 0
                    ? "geen eindige terugverdientijd bij niet-positieve netto waarde"
                    : `${number(value?.payback)} perioden`}
                  .
                </p>
                <p>
                  Het fictieve voorbeeld raamt 4 taken: 4×(8−2−3−1)−20 = −12
                  minuten; −12/60×30−5 = −11 EUR. Nu niet automatiseren is een
                  verdedigbare oefenkeuze.
                </p>
              </div>
            </>
          )}
          <div className="lab-field">
            <label htmlFor="systems-review">Mijn onderbouwde zelfreview</label>
            <textarea
              id="systems-review"
              value={draft.review}
              maxLength={160}
              rows={3}
              onChange={(e) => update({ ...draft, review: e.target.value })}
            />
          </div>
          <label htmlFor="systems-status">Bewaarstatus</label>
          <select
            id="systems-status"
            value={draft.status}
            onChange={(e) =>
              update({ ...draft, status: e.target.value as Workshop["status"] })
            }
          >
            <option value="draft">Concept, kan onvolledig zijn</option>
            <option value="ready">
              Zelfreview ingevuld, geen onafhankelijke goedkeuring
            </option>
          </select>
          <details>
            <summary>Wat ontbreekt voor zelfreview?</summary>
            {missingWorkshop(draft).length ? (
              <ul>
                {missingWorkshop(draft).map((m) => (
                  <li key={m}>{m}</li>
                ))}
              </ul>
            ) : (
              <p>
                Alle vereiste tekstvelden zijn ingevuld. Dat verifieert de
                inhoud of uitvoering niet.
              </p>
            )}
          </details>
          <button className="button button-primary">Bewaar werkblad</button>
        </fieldset>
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
          . Kies zelf missie en fictief/werkelijk bewijs; deze handeling geeft
          geen lab-XP.
        </p>
      </section>
    </form>
  );
}
export function SystemsWorkshop() {
  const { progress, store, status } = useProgress();
  const [sheet, setSheet] = useDraftState<Sheet>(`systems:selection:${progress.profile.activeVentureId ?? "general"}`, "sheet", "process", value => sheets.some(s => s.id === value));
  if (status === "loading") return <p>Je werkplaats laden…</p>;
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
        <label htmlFor="systems-venture">Focusventure voor dit proces</label>
        <select
          id="systems-venture"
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
        <Link href="/ventures/">Andere venture toevoegen</Link>
      </section>
      <p className="note-box">
        Observeer en vereenvoudig eerst één bestaand proces. Geen actieve AI,
        integratie, bericht of betaling. Vul uitsluitend geanonimiseerde of
        fictieve gegevens in. Open wijzigingen gaan bij navigatie verloren;
        bewaar bewust en exporteer regelmatig.
      </p>
      <div className="lab-tabs" aria-label="Werkbladen">
        {sheets.map((s) => (
          <button
            type="button"
            key={s.id}
            aria-pressed={sheet === s.id}
            className="button button-secondary"
            onClick={() => setSheet(s.id)}
          >
            {s.title}
          </button>
        ))}
      </div>
      {active ? (
        <Editor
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
