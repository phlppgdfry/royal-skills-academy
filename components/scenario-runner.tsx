"use client";

import Link from "next/link";
import { useState } from "react";
import { getScenario, type ScenarioStep } from "@/lib/content/scenario";
import { eventBase } from "@/lib/progress/model";
import { SCENARIO_ID } from "@/lib/content/catalog";
import { useProgress } from "./progress-provider";
import { Icon } from "./icon";

function Runner({ scenarioId }: { scenarioId: string }) {
  const scenario = getScenario(scenarioId)!;
  const { progress, store, status } = useProgress();
  const [nodeId, setNodeId] = useState(scenario.initialNodeId);
  const [selected, setSelected] = useState<string | null>(null);
  const [path, setPath] = useState<ScenarioStep[]>([]);
  const [reflection, setReflection] = useState(
    progress.notes.find((note) => note.entityId === scenarioId)?.text ?? "",
  );
  const [saved, setSaved] = useState(false);
  const node = scenario.nodes.find((item) => item.id === nodeId)!;
  const choice = node.choices.find((item) => item.id === selected);
  return (
    <div className="scenario-grid">
      <section className="scenario-conversation" aria-label="Scenario-oefening">
        <div className="scenario-person">
          <span className="speaker-icon">
            <Icon name="chat" size={24} />
          </span>
          <div>
            <strong>
              {node.speaker === "buyer" ? "De zaakvoerder" : "Nabespreking"}
            </strong>
            <small>Fictieve oefensituatie</small>
          </div>
        </div>
        <div className="buyer-message" aria-live="polite">
          {node.text}
        </div>
        {!node.terminal ? (
          <>
            <h2>Hoe reageer je?</h2>
            <div className="scenario-choices">
              {node.choices.map((option, index) => (
                <button
                  key={option.id}
                  className={
                    selected === option.id
                      ? "scenario-choice selected"
                      : "scenario-choice"
                  }
                  disabled={selected !== null || status === "blocked"}
                  onClick={() => setSelected(option.id)}
                >
                  <span>{String.fromCharCode(65 + index)}</span>
                  {option.text}
                </button>
              ))}
            </div>
            {choice && (
              <div className="scenario-feedback" role="status">
                <h3>Sta even stil bij je keuze</h3>
                <p>{choice.feedback}</p>
                <button
                  className="button button-primary"
                  onClick={() => {
                    setPath((current) => [
                      ...current,
                      { nodeId, choiceId: choice.id },
                    ]);
                    setNodeId(choice.nextNodeId);
                    setSelected(null);
                  }}
                >
                  Verder in het gesprek
                </button>
              </div>
            )}
          </>
        ) : (
          <form
            onSubmit={(event) => {
              event.preventDefault();
              if (
                store.dispatch({
                  ...eventBase(scenarioId),
                  type: "scenario-completed",
                  payload: { reflection: reflection.trim(), path },
                  awardKey: `scenario:${scenarioId}`,
                })
              )
                setSaved(true);
            }}
          >
            <h2>Van oefening naar inzicht</h2>
            <p>
              Wat weet je werkelijk? Wat nam je aan? Welke volgende stap past
              daarbij?
            </p>
            <label htmlFor="scenario-reflection">
              Mijn reflectie op dit gesprek
            </label>
            <textarea
              id="scenario-reflection"
              rows={5}
              maxLength={4000}
              required
              value={reflection}
              onChange={(event) => {
                setReflection(event.target.value);
                setSaved(false);
              }}
            />
            <button
              className="button button-primary"
              disabled={!reflection.trim() || status === "blocked"}
            >
              Rond de oefening af
            </button>
            {saved && (
              <div className="success-message" role="status">
                <strong>Oefening afgerond.</strong>
                <p>
                  {status === "session"
                    ? "Je reflectie blijft in dit tabblad. Exporteer vóór afsluiten."
                    : "Je reflectie is opgeslagen."}{" "}
                  De eerste afronding met reflectie levert 20 XP op.
                </p>
                <Link href="/" className="text-link">
                  Terug naar Vandaag
                </Link>
              </div>
            )}
          </form>
        )}
        <button
          className="quiet-button"
          onClick={() => {
            setNodeId(scenario.initialNodeId);
            setSelected(null);
            setPath([]);
            setReflection("");
            setSaved(false);
          }}
        >
          Begin het scenario opnieuw
        </button>
      </section>
      <aside className="scenario-guide">
        <h2>Je oefendoel</h2>
        <p>{scenario.goal}</p>
        <h3>Let op deze drie dingen</h3>
        <ul>
          <li>Vraag naar recent gedrag.</li>
          <li>Vul impact of besparing niet zelf in.</li>
          <li>Laat ruimte voor een afwijzing.</li>
        </ul>
        <div className="note-box">
          <strong>Een scenario, zonder AI</strong>
          <p>
            De keuzes en feedback zijn vooraf geschreven. Je vrije reflectie
            beoordeel je zelf; er wordt geen empathie- of salesniveau gemeten.
          </p>
        </div>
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
  return status === "loading" ? (
    <p>Je oefening laden…</p>
  ) : (
    <Runner key={scenarioId} scenarioId={scenarioId} />
  );
}
