"use client";
import { useDraftState } from "@/lib/progress/use-draft-state";
import Link from "next/link";
import { registry } from "@/lib/content/registry";
import { useState } from "react";
import { domainNames } from "@/lib/content/scenario-catalog";
import { recommend } from "@/lib/guidance/recommend";
import {
  guidanceSchema,
  guidanceId,
  guidanceSummary,
  parseGuidance,
} from "@/lib/guidance/notes";
import { eventBase } from "@/lib/progress/model";
import { useProgress } from "./progress-provider";
export function GuidedReflection() {
  const { progress, store, status } = useProgress();
  const [domain, setDomain] = useDraftState("mentor", "domain", "queen"),
    [need, setNeed] = useDraftState("mentor", "need", "understand"),
    [ventureId, setVentureId] = useDraftState("mentor", "ventureId", "");
  const [goal, setGoal] = useDraftState(`mentor:${ventureId || "general"}`, "goal", ""),
    [observation, setObservation] = useDraftState(`mentor:${ventureId || "general"}`, "observation", ""),
    [uncertainty, setUncertainty] = useDraftState(`mentor:${ventureId || "general"}`, "uncertainty", ""),
    [nextStep, setNextStep] = useDraftState(`mentor:${ventureId || "general"}`, "nextStep", "");
  const [shown, setShown] = useState(false),
    [error, setError] = useState(""),
    [message, setMessage] = useState("");
  const [lessonId, setLessonId] = useDraftState(`mentor:${ventureId || "general"}`, "lessonId", "");
  const suggestion = recommend(domain, need);
  const notes = progress.notes
    .filter((n) => n.entityId.startsWith("guidance:"))
    .map((n) => ({ ...n, d: parseGuidance(n.text) }))
    .filter(
      (n) => n.d.mode === "mentor" && n.d.ventureId === (ventureId || null),
    );
  const changed = () => {
    setMessage("");
    setShown(false);
  };
  return (
    <>
      <p className="note-box">
        Begeleide reflectie met vaste regels. Kies zelf domein en leervraag; de
        tekst wordt niet door een model geanalyseerd. De leeractie volgt uit je
        selectie. Gebruik geen privégegevens.
      </p>
      <form
        className="workspace-form module-panel"
        onSubmit={(e) => {
          e.preventDefault();
          if (![goal, observation, uncertainty].every((v) => v.trim())) {
            setError("Vul doel, observatie en onzekerheid in.");
            return;
          }
          setShown(true);
          setError("");
        }}
      >
        <fieldset disabled={status === "loading" || status === "blocked"}>
          <label htmlFor="mentor-venture">Context voor deze reflectie</label>
          <select
            id="mentor-venture"
            value={ventureId}
            onChange={(e) => {
              setVentureId(e.target.value);
              changed();
            }}
          >
            <option value="">Algemeen, geen venture</option>
            {progress.ventures.map((v) => (
              <option value={v.id} key={v.id}>
                {v.name}
              </option>
            ))}
          </select>
          <p>
            <Link href="/ventures/">Een focusventure kiezen of toevoegen</Link>
          </p>
          <div className="finance-two">
            <div>
              <label htmlFor="mentor-domain">Domein</label>
              <select
                id="mentor-domain"
                value={domain}
                onChange={(e) => {
                  setDomain(e.target.value);
                  changed();
                }}
              >
                {Object.entries(domainNames).map(([id, title]) => (
                  <option value={id} key={id}>
                    {title}
                  </option>
                ))}
              </select>
            </div>
            <div>
              <label htmlFor="mentor-need">Waar wil je verder mee?</label>
              <select
                id="mentor-need"
                value={need}
                onChange={(e) => {
                  setNeed(e.target.value);
                  changed();
                }}
              >
                <option value="understand">Begrijpen</option>
                <option value="practice">Oefenen</option>
                <option value="evidence">Bewijsactie voorbereiden</option>
              </select>
            </div>
          </div>
          {[
            {
              id: "goal",
              label: "Wat wil je leren of beslissen?",
              v: goal,
              set: setGoal,
            },
            {
              id: "observation",
              label: "Wat probeerde of zag je werkelijk?",
              v: observation,
              set: setObservation,
            },
            {
              id: "uncertainty",
              label: "Wat blijft onbekend of is een aanname?",
              v: uncertainty,
              set: setUncertainty,
            },
          ].map((f) => (
            <div className="lab-field" key={f.id}>
              <label htmlFor={`mentor-${f.id}`}>{f.label}</label>
              <textarea
                id={`mentor-${f.id}`}
                value={f.v}
                rows={3}
                maxLength={400}
                required
                onChange={(e) => {
                  f.set(e.target.value);
                  changed();
                }}
              />
            </div>
          ))}
          <button className="button button-primary">
            Toon passende leeractie
          </button>
          {shown && (
            <section className="note-box" aria-live="polite">
              <h2>Een volgende stap om zelf af te wegen</h2>
              <p>{suggestion.question}</p>
              <p>
                Dit is een vaste verwijzing, geen oordeel over je bedrijf of
                bewijs.
              </p>
              <Link className="text-link" href={suggestion.href}>
                {suggestion.label}
              </Link>
              <label htmlFor="mentor-lesson">
                Koppel optioneel een les aan deze reflectie
              </label>
              <select
                id="mentor-lesson"
                value={lessonId}
                onChange={(e) => {
                  setLessonId(e.target.value);
                  setMessage("");
                }}
              >
                <option value="">Geen expliciete leskoppeling</option>
                {registry.lessons
                  .filter((l) => l.status === "published")
                  .map((l) => (
                    <option value={l.id} key={l.id}>
                      {l.title}
                    </option>
                  ))}
              </select>
              <label htmlFor="mentor-next">
                Mijn gekozen volgende leer- of bewijsactie
              </label>
              <textarea
                id="mentor-next"
                rows={3}
                maxLength={400}
                value={nextStep}
                onChange={(e) => {
                  setNextStep(e.target.value);
                  setMessage("");
                }}
              />
              <button
                type="button"
                className="button button-secondary"
                onClick={() => {
                  try {
                    const d = guidanceSchema.parse({
                      version: 1,
                      recordId: crypto.randomUUID(),
                      mode: "mentor",
                      lessonId: lessonId || null,
                      ventureId: ventureId || null,
                      domain,
                      need,
                      goal,
                      observation,
                      uncertainty,
                      nextStep,
                    });
                    if (
                      !store.dispatch({
                        ...eventBase(guidanceId(d)),
                        type: "reflection-saved",
                        payload: { text: JSON.stringify(d) },
                      })
                    )
                      throw Error(
                        "Bewaren lukte niet. Herstel opslag; invoer blijft staan.",
                      );
                    setError("");
                    store.clearDraft(`mentor:${ventureId || "general"}`);
                    store.clearDraft("mentor");
                    setMessage(
                      status === "session"
                        ? "Reflectie in dit tabblad bewaard; exporteer vóór sluiten."
                        : "Reflectie als nieuwe versie bewaard, zonder XP.",
                    );
                  } catch {
                    setError(
                      "Controleer alle velden en opslag; een gekozen volgende stap is nodig. Invoer blijft staan.",
                    );
                  }
                }}
              >
                Bewaar begeleide reflectie
              </button>
            </section>
          )}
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
      </form>
      <section className="module-panel">
        <h2>Bewaarde reflecties in deze context</h2>
        {notes.length === 0 && <p>Nog geen reflectie bewaard.</p>}
        {notes
          .slice()
          .reverse()
          .map((n) => (
            <article className="evidence-record" key={n.id}>
              <p className="small muted">
                {n.updatedAt.slice(0, 10)} · Zelfgerapporteerd
              </p>
              <p style={{ whiteSpace: "pre-wrap" }}>{guidanceSummary(n.d)}</p>
              {n.d.mode === "mentor" && (
                <Link href={recommend(n.d.domain, n.d.need).href}>
                  Bijbehorende leerroute
                </Link>
              )}
            </article>
          ))}
      </section>
      <p>
        <Link href="/ventures/overview/">
          Bekijk gekoppeld venturewerk en de weekbrief
        </Link>
      </p>
    </>
  );
}
