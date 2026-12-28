"use client";
import { useDraftState } from "@/lib/progress/use-draft-state";

import Link from "next/link";
import { useState } from "react";
import { getQuestion, registry } from "@/lib/content/registry";
import { eventBase } from "@/lib/progress/model";
import { reviewQueue } from "@/lib/progress/reviews";
import { useProgress } from "./progress-provider";

export function ReviewPanel() {
  const { progress, status, store } = useProgress();
  const [selected, setSelected] = useDraftState<{
    conceptId: string;
    questionId: string;
  } | null>("review:selection", "selected", null, value => {
    if (value === null) return true;
    if (typeof value !== "object" || !value || !("questionId" in value) || !("conceptId" in value) || typeof value.questionId !== "string") return false;
    return getQuestion(value.questionId)?.conceptId === value.conceptId;
  });
  const [answer, setAnswer] = useDraftState(`review:${selected?.questionId ?? "none"}`, "answer", "");
  const [result, setResult] = useState<boolean | null>(null);
  const [error, setError] = useState("");
  if (status === "loading") return <p>Herhalingen laden…</p>;
  const queue = reviewQueue(progress);
  const due = queue.filter((card) => card.isDue);
  const question = selected ? getQuestion(selected.questionId) : null;
  const start = (conceptId: string, questionId: string) => {
    setSelected({ conceptId, questionId });
    setResult(null);
    setError("");
  };
  return (
    <section className="review-panel" aria-labelledby="review-heading">
      <div className="section-heading">
        <h2 id="review-heading">Haal op uit je geheugen</h2>
        <span className="status">{due.length} te herhalen</span>
      </div>
      <p>
        Beantwoord eerst de vraag. Bekijk daarna de uitleg. De intervallen van
        1, 3, 7 en 14 dagen zijn eenvoudige startwaarden.
      </p>
      {question && selected ? (
        <form
          onSubmit={(event) => {
            event.preventDefault();
            const correct = answer === question.correctOptionId;
            try {
              const saved = store.dispatch({
                ...eventBase(selected.conceptId),
                type: "review-answered",
                payload: {
                  questionId: question.id,
                  chosenOptionId: answer,
                  correct,
                },
              });
              if (!saved)
                throw new Error("Herstel eerst je opslag via Instellingen.");
              store.clearDraft(`review:${question.id}`);
              store.clearDraft("review:selection");
              setResult(correct);
            } catch (issue) {
              setError(
                issue instanceof Error
                  ? issue.message
                  : "Dit antwoord kon niet worden bewaard.",
              );
            }
          }}
        >
          <fieldset disabled={result !== null || status === "blocked"}>
            <legend>{question.prompt}</legend>
            <div className="answer-options">
              {question.options.map((option) => (
                <label
                  className={
                    answer === option.id ? "answer selected" : "answer"
                  }
                  key={option.id}
                >
                  <input
                    type="radio"
                    name="review-answer"
                    value={option.id}
                    checked={answer === option.id}
                    required
                    onChange={() => setAnswer(option.id)}
                  />
                  <span>{option.text}</span>
                </label>
              ))}
            </div>
          </fieldset>
          {result === null ? (
            <button
              className="button button-primary"
              disabled={status === "blocked" || !answer}
            >
              Bekijk de uitleg
            </button>
          ) : (
            <div className="answer-feedback" role="status">
              <strong>
                {result
                  ? "Goed herinnerd."
                  : "Gebruik de uitleg voor je volgende poging."}
              </strong>
              <p>{question.rationale}</p>
              <p>
                Volgende herhaling:{" "}
                {queue.find((card) => card.id === selected.conceptId)?.due}. Een
                verkeerd antwoord komt morgen terug met een andere variant. Geen
                XP of straf voor herhalen.
              </p>
              <div className="button-row">
                <button
                  type="button"
                  className="button button-secondary"
                  onClick={() => {
                    const next = due[0];
                    if (next) start(next.id, next.question.id);
                    else {
                      setSelected(null);
                      setResult(null);
                    }
                  }}
                >
                  {due.length
                    ? "Volgende herhaalkaart"
                    : "Terug naar het overzicht"}
                </button>
              </div>
            </div>
          )}
          {error && (
            <p className="error-text" role="alert">
              {error}
            </p>
          )}
        </form>
      ) : (
        <>
          <p className="small muted">
            {due.length
              ? "Je kunt achterstallige kaarten rustig hervatten. Er is geen streak om te verliezen."
              : queue.length
                ? "Er staat vandaag niets open. Extra oefenen kan, maar schuift de volgende herhaling op."
                : "Lees eerst een beschikbare les of maak de quiz. Daarna verschijnen de bijbehorende herhaalkaarten."}
          </p>
          <div className="review-list">
            {queue.map((card) => (
              <div key={card.id}>
                <div>
                  <strong>{card.title}</strong>
                  <small>
                    {card.isDue ? "Te herhalen" : "Gepland"}: {card.due} ·{" "}
                    {card.attempts} antwoorden
                  </small>
                </div>
                <button
                  className="button button-secondary"
                  disabled={status === "blocked"}
                  onClick={() => start(card.id, card.question.id)}
                >
                  {card.isDue ? "Herhaal" : "Extra oefenen"}
                </button>
              </div>
            ))}
          </div>
          {!queue.length && (
            <Link
              className="button button-primary"
              href={`/learn/${registry.lessons.find((l) => l.status === "published")!.id}/`}
            >
              Begin met de beschikbare les
            </Link>
          )}
        </>
      )}
    </section>
  );
}
