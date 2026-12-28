"use client";
import { useDraftState } from "@/lib/progress/use-draft-state";
import { useUnsavedChanges } from "@/lib/progress/use-unsaved-changes";

import Link from "next/link";
import { useState, type FormEvent } from "react";
import { LESSON_ID, QUIZ_ID, SCENARIO_ID } from "@/lib/content/catalog";
import { eventBase, lessonStatus, quizPayload } from "@/lib/progress/model";
import { useProgress } from "./progress-provider";
import { Icon } from "./icon";
import { getQuiz, getQuestion } from "@/lib/content/registry";

export function ReadAction({ lessonId = LESSON_ID }: { lessonId?: string }) {
  const { status, progress, store } = useProgress();
  const read = lessonStatus(progress, lessonId).read;
  return (
    <div className="read-action">
      <p>
        Kun je de leerdoelen in je eigen woorden toepassen op een andere
        situatie?
      </p>
      <button
        className="button button-primary"
        disabled={status === "loading" || status === "blocked" || read}
        onClick={() =>
          store.dispatch({
            ...eventBase(lessonId),
            type: "lesson-read",
            payload: {},
            awardKey: `read:${lessonId}`,
          })
        }
      >
        {read ? (
          <>
            <Icon name="check" size={18} />
            Als gelezen gemarkeerd
          </>
        ) : (
          "Markeer als gelezen"
        )}
      </button>
      <span className="small muted">
        {read
          ? "Eenmaal beloond met 5 XP."
          : "Markeer bewust. De pagina openen telt niet als leren."}
      </span>
    </div>
  );
}

export function Quiz({
  quizId = QUIZ_ID,
  scenarioId = SCENARIO_ID,
}: {
  quizId?: string;
  scenarioId?: string | null;
}) {
  const entry = getQuiz(quizId)!;
  const questions = entry.questionIds.map((id) => getQuestion(id)!);
  const { store, status, progress } = useProgress();
  const [answers, setAnswers] = useDraftState<string[]>(`quiz:${quizId}`, "answers", Array<string>(questions.length).fill(""));
  const [result, setResult] = useState<ReturnType<typeof quizPayload> | null>(
    null,
  );
  const [error, setError] = useState("");
  function submit(event: FormEvent) {
    event.preventDefault();
    try {
      const payload = quizPayload(answers, quizId);
      if (
        !store.dispatch({
          ...eventBase(quizId),
          type: "quiz-submitted",
          payload,
        })
      )
        throw new Error(
          "Herstel eerst je opslag of kies een tijdelijke sessie via Instellingen.",
        );
      store.clearDraft(`quiz:${quizId}`);
      setResult(payload);
      setError("");
    } catch (issue) {
      setError(
        issue instanceof Error
          ? issue.message
          : "Beantwoord eerst alle vragen.",
      );
    }
  }
  const previous = lessonStatus(progress, entry.lessonId);
  return (
    <section id="quiz" className="quiz-panel" aria-labelledby="quiz-title">
      <div className="section-heading">
        <div>
          <p className="section-label">Actief ophalen</p>
          <h2 id="quiz-title">Wat is blijven hangen?</h2>
        </div>
        <span className="status">3 vragen</span>
      </div>
      <p>
        Beantwoord de vragen vanuit je geheugen. Daarna krijg je uitleg bij elke
        keuze.
      </p>
      {previous.latestScore && (
        <p className="small muted">
          Vorige pogingen: {previous.attempts}. Laatste score:{" "}
          {previous.latestScore}. Een nieuwe poging geeft geen dubbele XP.
        </p>
      )}
      <form onSubmit={submit}>
        {questions.map((question, index) => (
          <fieldset
            key={question.id}
            disabled={
              Boolean(result) || status === "loading" || status === "blocked"
            }
          >
            <legend>
              <span className="question-count">Vraag {index + 1}</span>
              {question.prompt}
            </legend>
            <div className="answer-options">
              {question.options.map((option) => (
                <label
                  key={option.id}
                  className={
                    answers[index] === option.id ? "answer selected" : "answer"
                  }
                >
                  <input
                    type="radio"
                    name={question.id}
                    value={option.id}
                    checked={answers[index] === option.id}
                    required
                    onChange={() =>
                      setAnswers((current) => {
                        const next = [...current];
                        next[index] = option.id;
                        return next;
                      })
                    }
                  />
                  <span>{option.text}</span>
                </label>
              ))}
            </div>
            {result && (
              <div
                className={
                  answers[index] === question.correctOptionId
                    ? "answer-feedback correct"
                    : "answer-feedback"
                }
              >
                <strong>
                  {answers[index] === question.correctOptionId
                    ? "Goed gekozen."
                    : "Nog eens bekijken."}
                </strong>
                <p>{question.rationale}</p>
              </div>
            )}
          </fieldset>
        ))}
        {error && (
          <p role="alert" className="error-text">
            {error}
          </p>
        )}
        {!result && (
          <button
            className="button button-primary"
            disabled={status === "loading" || status === "blocked"}
          >
            Bekijk mijn antwoorden
          </button>
        )}
      </form>
      {result && (
        <div className="quiz-result" role="status">
          <h3>
            {result.correctCount} van {result.totalCount} goed
          </h3>
          <p>
            {result.correctCount === 3
              ? "Je hebt deze quiz gehaald. De eerste geslaagde poging levert 15 XP op."
              : "Voor deze korte quiz is 3/3 nodig om de grens van 80% te halen. Gebruik de uitleg en probeer het later opnieuw."}
          </p>
          <div className="button-row">
            <Link
              className="button button-primary"
              href={scenarioId ? `/practice/${scenarioId}/` : "#mission"}
            >
              {scenarioId ? "Oefen het scenario" : "Pas toe in de praktijkactie"}
            </Link>
            <button
              className="button button-secondary"
              onClick={() => {
                setResult(null);
                setAnswers(Array<string>(questions.length).fill(""));
              }}
            >
              Opnieuw proberen
            </button>
          </div>
        </div>
      )}
    </section>
  );
}

function ReflectionForm({ lessonId }: { lessonId: string }) {
  const { progress, store, status } = useProgress();
  const note = progress.notes.find((item) => item.entityId === lessonId);
  const [text, setText] = useDraftState(`reflection:${lessonId}`, "text", note?.text ?? "");
  const [saved, setSaved] = useState(false);
  useUnsavedChanges(text !== (note?.text ?? ""), true);
  return (
    <form
      className="reflection-form"
      onSubmit={(event) => {
        event.preventDefault();
        if (
          store.dispatch({
            ...eventBase(lessonId),
            type: "reflection-saved",
            payload: { text: text.trim() },
          })
        ) {
          setText(text.trim());
          store.clearDraft(`reflection:${lessonId}`);
          setSaved(true);
        }
      }}
    >
      <label htmlFor="lesson-reflection">
        Wat wil je in je volgende praktijkactie anders doen?
      </label>
      <textarea
        id="lesson-reflection"
        value={text}
        maxLength={4000}
        rows={4}
        required
        onChange={(event) => {
          setText(event.target.value);
          setSaved(false);
        }}
        placeholder="Bijvoorbeeld: eerst naar een recente situatie vragen…"
      />
      <div className="button-row">
        <button
          className="button button-secondary"
          disabled={status === "blocked" || !text.trim()}
        >
          Bewaar mijn reflectie
        </button>
        <span role="status" className="small muted">
          {saved
            ? status === "session"
              ? "Bewaard voor deze sessie. Maak een export."
              : "Reflectie opgeslagen in deze browser."
            : "Geen namen of gevoelige klantgegevens nodig."}
        </span>
      </div>
    </form>
  );
}

export function Reflection({ lessonId = LESSON_ID }: { lessonId?: string }) {
  const { status } = useProgress();
  return status === "loading" ? (
    <p>Je reflectie laden…</p>
  ) : (
    <ReflectionForm key={lessonId} lessonId={lessonId} />
  );
}
