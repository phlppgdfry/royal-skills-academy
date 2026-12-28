"use client";
import { useDraftState } from "@/lib/progress/use-draft-state";
import Link from "next/link";
import { useState } from "react";
import { useUnsavedChanges, UNSAVED_MESSAGE } from "@/lib/progress/use-unsaved-changes";
import { getScenario, validPartialScenarioPath, type ScenarioStep } from "@/lib/content/scenario";
import { scenarioRubric } from "@/lib/content/scenario-catalog";
import { eventBase } from "@/lib/progress/model";
import { SCENARIO_ID } from "@/lib/content/catalog";
import { useProgress } from "./progress-provider";
function Runner({ scenarioId }: { scenarioId: string }) {
  const scenario = getScenario(scenarioId)!;
  const { progress, store, status } = useProgress();
  const rubric = scenarioRubric(scenario);
  const [selected, setSelected] = useDraftState<string | null>(`scenario:${scenarioId}`, "selected", null);
  const [path, setPath] = useDraftState<ScenarioStep[]>(`scenario:${scenarioId}`, "path", [], value => validPartialScenarioPath(value, scenarioId)),
    [started, setStarted] = useDraftState(`scenario:${scenarioId}`, "started", false);
  const [preparation, setPreparation] = useDraftState(`scenario:${scenarioId}`, "preparation", ""),
    [reflection, setReflection] = useDraftState(`scenario:${scenarioId}`, "reflection", "");
  const [ventureId, setVentureId] = useDraftState(`scenario:${scenarioId}`, "ventureId",
    progress.profile.activeVentureId ?? "",
  );
  const [criteria, setCriteria] = useDraftState(`scenario:${scenarioId}`, "criteria",
    rubric.map((c) => ({ id: c.id, score: 0, evidence: "" })),
  );
  const [message, setMessage] = useState(""),
    [error, setError] = useState("");
  const [savedInput, setSavedInput] = useState("");
  const draftInput = JSON.stringify({ preparation, reflection, ventureId, criteria, path });
  const dirty = Boolean(preparation || reflection || path.length || criteria.some(c => c.evidence)) && draftInput !== savedInput;
  useUnsavedChanges(dirty, true);
  const nodeId = path.reduce((id, step) => scenario.nodes.find(n => n.id === id)!.choices.find(c => c.id === step.choiceId)!.nextNodeId, scenario.initialNodeId);
  const node = scenario.nodes.find((n) => n.id === nodeId)!,
    choice = node.choices.find((c) => c.id === selected);
  const attempts = progress.events.filter(
    (e) => e.type === "scenario-completed" && e.entityId === scenarioId,
  );
  return (
    <div className="scenario-grid">
      <section className="scenario-conversation" aria-label="Scenario-oefening">
        <p className="section-label">
          Keuzeoefening · vooraf geschreven feedback
        </p>
        <p>{scenario.context}</p>
        {!started ? (
          <form
            onSubmit={(e) => {
              e.preventDefault();
              if (!preparation.trim()) {
                setError("Beschrijf eerst je eigen voorbereiding.");
                return;
              }
              setStarted(true);
              setError("");
            }}
          >
            <label htmlFor="scenario-venture">Koppeling voor deze poging</label>
            <select
              id="scenario-venture"
              value={ventureId}
              onChange={(e) => setVentureId(e.target.value)}
            >
              <option value="">Algemene oefening, geen venture</option>
              {progress.ventures.map((v) => (
                <option value={v.id} key={v.id}>
                  {v.name}
                </option>
              ))}
            </select>
            <label htmlFor="scenario-preparation">
              Wat zou je eerst vragen of onderzoeken, en waarom?
            </label>
            <textarea
              id="scenario-preparation"
              value={preparation}
              required
              maxLength={1000}
              rows={4}
              onChange={(e) => setPreparation(e.target.value)}
            />
            <p>
              Je voorbereiding wordt samen met een afgeronde poging bewaard.
              Open invoer blijft alleen op deze pagina; bewaar vóór navigeren.
            </p>
            <button
              className="button button-primary"
              disabled={status === "blocked"}
            >
              Start de keuzeoefening
            </button>
          </form>
        ) : (
          <>
            <p className="small muted">
              {node.speaker === "buyer"
                ? "Fictieve gesprekspartner / case"
                : "Nabespreking"}
            </p>
            <div className="buyer-message" aria-live="polite">
              {node.text}
            </div>
            {!node.terminal ? (
              <>
                <h2>Welke afweging maak je?</h2>
                <div className="scenario-choices">
                  {node.choices.map((o, i) => (
                    <button
                      key={o.id}
                      className={
                        selected === o.id
                          ? "scenario-choice selected"
                          : "scenario-choice"
                      }
                      disabled={selected !== null || status === "blocked"}
                      onClick={() => setSelected(o.id)}
                    >
                      <span>{String.fromCharCode(65 + i)}</span>
                      {o.text}
                    </button>
                  ))}
                </div>
                {choice && (
                  <div className="scenario-feedback" role="status">
                    <h3>Sta stil bij je keuze</h3>
                    <p>{choice.feedback}</p>
                    <button
                      className="button button-primary"
                      onClick={() => {
                        setPath((p) => [...p, { nodeId, choiceId: choice.id }]);
                        setSelected(null);
                      }}
                    >
                      Verder in de oefening
                    </button>
                  </div>
                )}
              </>
            ) : (
              <form
                onSubmit={(e) => {
                  e.preventDefault();
                  setError("");
                  if (
                    !reflection.trim() ||
                    criteria.some((c) => !c.evidence.trim())
                  ) {
                    setError(
                      "Vul reflectie en onderbouwing van ieder criterium in.",
                    );
                    return;
                  }
                  if (
                    !store.dispatch({
                      ...eventBase(scenarioId),
                      type: "scenario-completed",
                      payload: {
                        reflection: reflection.trim(),
                        path,
                        practice: {
                          preparation: preparation.trim(),
                          ventureId: ventureId || null,
                          reviewMode: "self-review",
                          criteria: criteria.map((c) => ({
                            ...c,
                            evidence: c.evidence.trim(),
                          })),
                        },
                      },
                      awardKey: `scenario:${scenarioId}`,
                    })
                  ) {
                    setError(
                      "Bewaren lukte niet; herstel opslag. Je invoer blijft staan.",
                    );
                    return;
                  }
                  store.clearDraft(`scenario:${scenarioId}`);
                  setSavedInput(draftInput);
                  setMessage(
                    store.getSnapshot().status === "session"
                      ? "Poging in dit tabblad bewaard; exporteer vóór sluiten."
                      : "Poging en zelfreview opgeslagen. Replay levert geen dubbele XP op.",
                  );
                }}
              >
                <h2>Onderbouw je eigen review</h2>
                <p>
                  0 ontbreekt · 1 oppervlakkig · 2 bruikbaar · 3 specifiek met
                  bewijs · 4 scherp en passend. Geen onafhankelijke beoordeling.
                  Ook 0 met beschreven ontbrekend bewijs is geldig.
                </p>
                <label htmlFor="scenario-reflection">
                  Mijn reflectie en volgende stap
                </label>
                <textarea
                  id="scenario-reflection"
                  required
                  rows={4}
                  maxLength={4000}
                  value={reflection}
                  onChange={(e) => {
                    setReflection(e.target.value);
                    setMessage("");
                  }}
                />
                {rubric.map((c, i) => (
                  <fieldset key={c.id}>
                    <legend>{c.title}</legend>
                    <p>{c.guide}</p>
                    <label htmlFor={`scenario-score-${c.id}`}>
                      Zelfscore · {c.title}
                    </label>
                    <select
                      id={`scenario-score-${c.id}`}
                      value={criteria[i].score}
                      onChange={(e) => {
                        setCriteria((a) =>
                          a.map((r, j) =>
                            j === i
                              ? { ...r, score: Number(e.target.value) }
                              : r,
                          ),
                        );
                        setMessage("");
                      }}
                    >
                      {[0, 1, 2, 3, 4].map((n) => (
                        <option key={n} value={n}>
                          {n}/4
                        </option>
                      ))}
                    </select>
                    <label htmlFor={`scenario-evidence-${c.id}`}>
                      Onderbouwing of ontbrekend bewijs · {c.title}
                    </label>
                    <textarea
                      id={`scenario-evidence-${c.id}`}
                      required
                      maxLength={400}
                      rows={3}
                      value={criteria[i].evidence}
                      onChange={(e) => {
                        setCriteria((a) =>
                          a.map((r, j) =>
                            j === i ? { ...r, evidence: e.target.value } : r,
                          ),
                        );
                        setMessage("");
                      }}
                    />
                  </fieldset>
                ))}
                <button
                  className="button button-primary"
                  disabled={status === "blocked"}
                >
                  Rond de oefening af
                </button>
              </form>
            )}
          </>
        )}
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
        <button
          className="quiet-button"
          onClick={() => {
            if (dirty && !window.confirm(UNSAVED_MESSAGE)) return;
            setSavedInput("");
            setSelected(null);
            setPath([]);
            setStarted(false);
            setPreparation("");
            setReflection("");
            setCriteria(
              rubric.map((c) => ({ id: c.id, score: 0, evidence: "" })),
            );
            setMessage("");
            setError("");
          }}
        >
          Begin het scenario opnieuw
        </button>
        <details>
          <summary>Bewaarde pogingen ({attempts.length})</summary>
          {attempts.length === 0 && <p>Nog geen afgeronde poging.</p>}
          {attempts
            .slice()
            .reverse()
            .map(
              (e) =>
                e.type === "scenario-completed" && (
                  <article className="evidence-record" key={e.id}>
                    <h3>
                      {e.localDate} ·{" "}
                      {e.payload.practice?.ventureId
                        ? progress.ventures.find(
                            (v) => v.id === e.payload.practice?.ventureId,
                          )?.name
                        : "Algemene oefening"}
                    </h3>
                    {e.payload.practice ? (
                      <>
                        <p>Voorbereiding: {e.payload.practice.preparation}</p>
                        {e.payload.practice.criteria.map((c) => (
                          <p key={c.id}>
                            {rubric.find((r) => r.id === c.id)?.title}:{" "}
                            {c.score}/4 — {c.evidence}
                          </p>
                        ))}
                      </>
                    ) : (
                      <p>
                        Eerdere poging zonder uitgebreide zelfreview;
                        oorspronkelijke reflectie behouden.
                      </p>
                    )}
                    <p>{e.payload.reflection}</p>
                    <details>
                      <summary>Keuzepad en oorspronkelijke feedback</summary>
                      {e.payload.path.map((step, i) => {
                        const n = scenario.nodes.find(
                            (n) => n.id === step.nodeId,
                          ),
                          c = n?.choices.find((c) => c.id === step.choiceId);
                        return (
                          <p key={i}>
                            {c?.text} — {c?.feedback}
                          </p>
                        );
                      })}
                    </details>
                  </article>
                ),
            )}
        </details>
      </section>
      <aside className="scenario-guide">
        <h2>Je oefendoel</h2>
        <p>{scenario.goal}</p>
        <h3>Zelfreviewvragen</h3>
        <ul>
          {scenario.reflectionPrompts.map((q) => (
            <li key={q}>{q}</li>
          ))}
        </ul>
        <p className="note-box">{scenario.scoringNote}</p>
        <p>
          Bronnen voor begrippen:{" "}
          {scenario.sourceIds.map((id, i) => (
            <span key={id}>
              {i > 0 ? ", " : ""}
              <Link href={`/sources/#${id}`}>{id}</Link>
            </span>
          ))}
          . De concrete case, aannames en keuzes zijn eigen fictief
          onderwijsontwerp.
        </p>
        <p>
          Alleen de eerste afronding met reflectie geeft 20 XP. Een hoge
          zelfscore is geen zakelijke uitkomst.
        </p>
        <Link className="text-link" href={`/learn/${scenario.lessonId}/`}>
          Verdiepende les
        </Link>
        <p>
          <Link href="/practice/">Alle oefeningen</Link>
        </p>
      </aside>
    </div>
  );
}
export function ScenarioRunner({
  scenarioId = SCENARIO_ID,
}: {
  scenarioId?: string;
}) {
  const { status } = useProgress();
  if (!getScenario(scenarioId))
    return (
      <p>
        Deze oefening is niet beschikbaar.{" "}
        <Link href="/practice/">Bekijk de bibliotheek</Link>.
      </p>
    );
  return status === "loading" ? (
    <p>Je oefening laden…</p>
  ) : (
    <Runner key={scenarioId} scenarioId={scenarioId} />
  );
}
