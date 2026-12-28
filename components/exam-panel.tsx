"use client";
import { useDraftState } from "@/lib/progress/use-draft-state";
import Link from "next/link";
import { useState, type FormEvent } from "react";
import { registry, getExam, getQuestion } from "@/lib/content/registry";
import { eventBase, quizPayload, lessonStatus } from "@/lib/progress/model";
import { examResult, type ExamEvent } from "@/lib/progress/exam";
import { useProgress } from "./progress-provider";
function Form({ examId }: { examId: string }) {
  const EXAM_ID = examId;
  const exam = getExam(EXAM_ID)!;
  const questions = exam.questionIds.map((id) => getQuestion(id)!);
  const { progress, store, status } = useProgress();
  const history = progress.events.filter(
    (e): e is ExamEvent =>
      e.type === "exam-submitted" && e.entityId === EXAM_ID,
  );
  const previous = history.at(-1);
  const priorPractical = history.findLast(e => e.payload.practical)?.payload.practical;
  const [retry, setRetry] = useDraftState(`exam:${EXAM_ID}`, "retry", false);
  const [savedResult, setResult] = useState<ExamEvent | undefined>(previous);
  const result = retry ? undefined : savedResult;
  const [answers, setAnswers] = useDraftState<string[]>(`exam:${EXAM_ID}`, "answers",
    previous?.payload.chosenOptionIds ?? Array<string>(questions.length).fill(""),
  );
  const [response, setResponse] = useDraftState(`exam:${EXAM_ID}`, "response",
    priorPractical?.response ?? "",
  );
  const [revision, setRevision] = useDraftState(`exam:${EXAM_ID}`, "revision",
    priorPractical?.revision ?? "",
  );
  const [criteria, setCriteria] = useDraftState(`exam:${EXAM_ID}`, "criteria",
    priorPractical?.criteria ??
      exam.rubric.map((c) => ({ id: c.id, score: 0, evidence: "" })),
  );
  const [error, setError] = useState("");
  const [message, setMessage] = useState("");
  const moduleIds = registry.academies.find(
    (a) => a.id === exam.academyId,
  )!.moduleIds;
  const lessons = registry.lessons.filter(
    (l) => moduleIds.includes(l.moduleId) && l.status === "published",
  );
  const completedLessons = lessons.filter((l) => {
    const state = lessonStatus(progress, l.id);
    return state.read && state.quizPassed;
  }).length;
  const assessment = result && examResult(result);
  function save(event: FormEvent, practical = false) {
    event.preventDefault();
    try {
      const payload = quizPayload(answers, EXAM_ID);
      const record: ExamEvent = {
        ...eventBase(EXAM_ID),
        type: "exam-submitted",
        payload: {
          ...payload,
          ...(practical
            ? {
                practical: {
                  caseId: exam.caseId,
                  reviewMode: "self-review" as const,
                  response: response.trim(),
                  revision: revision.trim(),
                  criteria: criteria.map((c) => ({
                    ...c,
                    evidence: c.evidence.trim(),
                  })),
                },
              }
            : {}),
        },
      };
      if (!store.dispatch(record))
        throw new Error(
          "Bewaren lukte niet. Herstel je opslag via Instellingen; je invoer blijft hier staan.",
        );
      setRetry(false);
      store.clearDraft(`exam:${EXAM_ID}`, practical ? undefined : ["answers", "retry"]);
      setResult(record);
      setError("");
      setMessage(
        practical
          ? "Kennis en praktijkzelfreview bewaard als nieuwe versie. Je tekst blijft beschikbaar na herladen."
          : "Kennisdeel bewaard. Je kunt nu het praktijkdeel uitwerken. De tien vragen hebben een richtdrempel van 8/10.",
      );
    } catch (issue) {
      setError(
        issue instanceof Error ? issue.message : "Controleer je invoer.",
      );
    }
  }
  return (
    <>
      <section className="note-box">
        <p>
          Aanbevolen voorbereiding: {completedLessons}/{lessons.length} lessen
          gelezen én quiz gehaald. Het examen blijft toegankelijk. Gebruik een
          nieuwe eigen reactie; modelantwoorden staan hier niet vooraf klaar.
        </p>
        <p>
          Dit is een oefenexamen. Het kennisdeel wordt met de antwoordsleutel
          nagekeken. Je praktijktekst krijgt een onderbouwde zelfbeoordeling.
          Geen AI-beoordeling, accreditatie of extra examen-XP.
        </p>
      </section>
      <section className="quiz-panel" aria-labelledby="exam-knowledge-title">
        <h2 id="exam-knowledge-title">Kennisdeel · tien nieuwe vragen</h2>
        <p>
          Antwoord vóór je de feedback bekijkt. Een nieuwe poging blijft in je
          historiek.
        </p>
        <form onSubmit={(e) => save(e)}>
          {questions.map((q, i) => (
            <fieldset
              key={q.id}
              disabled={Boolean(result) || status === "blocked"}
            >
              <legend>
                <span className="question-count">Vraag {i + 1}</span>
                {q.prompt}
              </legend>
              <div className="answer-options">
                {q.options.map((o) => (
                  <label
                    className={
                      answers[i] === o.id ? "answer selected" : "answer"
                    }
                    key={o.id}
                  >
                    <input
                      type="radio"
                      required
                      name={q.id}
                      checked={answers[i] === o.id}
                      value={o.id}
                      onChange={() =>
                        setAnswers((a) => {
                          const next = [...a];
                          next[i] = o.id;
                          return next;
                        })
                      }
                    />
                    <span>{o.text}</span>
                  </label>
                ))}
              </div>
              {result && (
                <div
                  className={
                    answers[i] === q.correctOptionId
                      ? "answer-feedback correct"
                      : "answer-feedback"
                  }
                >
                  <strong>
                    {answers[i] === q.correctOptionId
                      ? "Goed gekozen."
                      : "Bekijk je redenering opnieuw."}
                  </strong>
                  <p>{q.rationale}</p>
                </div>
              )}
            </fieldset>
          ))}
          {!result && (
            <button
              className="button button-primary"
              disabled={status === "blocked"}
            >
              Bewaar en beoordeel kennisdeel
            </button>
          )}
        </form>
        {result && (
          <div className="quiz-result">
            <h3>
              Kennis: {result.payload.correctCount}/{result.payload.totalCount}
            </h3>
            <p>
              {assessment?.knowledgePassed
                ? "Richtdrempel van 80% gehaald."
                : "Richtdrempel nog niet gehaald. Gebruik de uitleg bij de gemiste vragen en oefen de bijbehorende les."}
            </p>
            <button
              className="button button-secondary"
              onClick={() => {
                setRetry(true);
                setResult(undefined);
                setAnswers(Array<string>(questions.length).fill(""));
                setMessage("");
              }}
            >
              Nieuwe kennispoging
            </button>
          </div>
        )}
      </section>
      <section className="mission-panel" id="practical">
        <h2>Praktijkdeel · {exam.caseTitle}</h2>
        <p>{exam.caseText}</p>
        <p>{exam.task}</p>
        <form className="workspace-form" onSubmit={(e) => save(e, true)}>
          <fieldset disabled={status === "blocked" || !result}>
            {!result && (
              <p>
                Bewaar eerst je kennisdeel, ook als je de richtdrempel nog niet
                haalt.
              </p>
            )}
            <label htmlFor="exam-response">
              Mijn oorspronkelijke reactie en vervolgplan
            </label>
            <textarea
              id="exam-response"
              required
              maxLength={4000}
              rows={7}
              value={response}
              onChange={(e) => {
                setResponse(e.target.value);
                setMessage("");
              }}
            />
            <div className="note-box">
              <strong>Zelfreview: onderbouw elk criterium</strong>
              <p>
                0 ontbreekt · 1 oppervlakkig · 2 bruikbaar · 3 specifiek met
                bewijs · 4 scherp én passend bij context. Gebruik een
                tekstfragment of concrete observatie. Ontbrekend bewijs kan
                reden zijn voor 0 of 1. Lengte en verkoopdruk leveren geen bonus
                op.
              </p>
            </div>
            {exam.rubric.map((c, i) => (
              <div className="rubric-row" key={c.id}>
                <h3>{c.title}</h3>
                <p>{c.guide}</p>
                <label htmlFor={`score-${c.id}`}>Zelfscore · {c.title}</label>
                <select
                  id={`score-${c.id}`}
                  value={criteria[i].score}
                  onChange={(e) => {
                    setCriteria((current) =>
                      current.map((r, j) =>
                        i === j ? { ...r, score: Number(e.target.value) } : r,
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
                <label htmlFor={`evidence-${c.id}`}>
                  Tekstbewijs of ontbrekende observatie · {c.title}
                </label>
                <textarea
                  id={`evidence-${c.id}`}
                  required
                  maxLength={4000}
                  rows={2}
                  value={criteria[i].evidence}
                  onChange={(e) => {
                    setCriteria((current) =>
                      current.map((r, j) =>
                        i === j ? { ...r, evidence: e.target.value } : r,
                      ),
                    );
                    setMessage("");
                  }}
                />
              </div>
            ))}
            <label htmlFor="exam-revision">
              Mijn verbeterde fragment en waarom dit beter past
            </label>
            <textarea
              id="exam-revision"
              required
              maxLength={4000}
              rows={5}
              value={revision}
              onChange={(e) => {
                setRevision(e.target.value);
                setMessage("");
              }}
            />
            <p className="small muted">
              Elke kernscore minstens 2/4 plus onderbouwing en verbetering is de
              praktijkrichtdrempel. Die controleert alleen je ingevulde
              zelfreview; de Academy verifieert de inhoud niet onafhankelijk.
              Exporteer regelmatig. Alleen bewaarde versies worden na herladen
              hersteld; open invoer is nog niet opgeslagen.
            </p>
            <button className="button button-primary">
              Bewaar praktijkzelfreview
            </button>
          </fieldset>
        </form>
        {result?.payload.practical && (
          <div className="quiz-result">
            <h3>
              Praktijk:{" "}
              {assessment?.practicalPassed
                ? "zelfreview voldoet aan de ingevulde richtdrempel"
                : "zelfreview vraagt gerichte oefening"}
            </h3>
            <ul>
              {exam.rubric.map((c) => {
                const review = result.payload.practical!.criteria.find(
                  (r) => r.id === c.id,
                )!;
                return (
                  <li key={c.id}>
                    {c.title}: {review.score}/4 · zelfbeoordeeld
                  </li>
                );
              })}
            </ul>
            {assessment?.lowCriteria.map((c) => (
              <p key={c.id}>
                <Link href={`/learn/${c.practiceLessonId}/`}>
                  Oefen opnieuw: {c.title}
                </Link>
              </p>
            ))}
            <p>
              Een hoge zelfscore bewijst geen klantresultaat of marktvalidatie.
              Vraag desgewenst een ander je redenering kritisch na te kijken.
            </p>
          </div>
        )}
      </section>
      {error && (
        <p className="error-text" role="alert">
          {error}
        </p>
      )}
      {message && (
        <p className="success-message" role="status">
          {message}{" "}
          {status === "session"
            ? "Alleen in dit tabblad; maak een export."
            : "Opgeslagen in deze browser."}
        </p>
      )}
      <section className="module-panel">
        <h2>Bewaarde examenversies</h2>
        {history.length ? (
          <ol>
            {history
              .slice()
              .reverse()
              .map((e) => (
                <li key={e.id}>
                  {e.occurredAt.slice(0, 16).replace("T", " ")} UTC · Kennis{" "}
                  {e.payload.correctCount}/{e.payload.totalCount} ·{" "}
                  {e.payload.practical
                    ? `Praktijkzelfreview ${e.payload.practical.criteria.map((c) => c.score).join(" / ")}`
                    : "Praktijk nog niet bewaard"}
                </li>
              ))}
          </ol>
        ) : (
          <p>Nog geen examenpogingen bewaard.</p>
        )}
        <Link className="text-link" href="/settings/">
          Maak een backup
        </Link>
      </section>
    </>
  );
}
export function ExamPanel({
  examId = "queen-final-exam",
}: {
  examId?: string;
}) {
  const { status } = useProgress();
  return status === "loading" ? (
    <p>Je examen laden…</p>
  ) : (
    <Form key={examId} examId={examId} />
  );
}
