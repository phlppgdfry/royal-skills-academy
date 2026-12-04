import { LESSON_ID, QUIZ_ID, SCENARIO_ID, questions } from "../content/catalog";
import type { Progress, ProgressEvent } from "./schema";

export function totalXP(progress: Progress) {
  const awards = new Map<string, number>();
  for (const event of progress.events) {
    if (event.type === "lesson-read" && event.entityId === LESSON_ID)
      awards.set(`read:${LESSON_ID}`, 5);
    if (
      event.type === "quiz-submitted" &&
      event.entityId === QUIZ_ID &&
      event.payload.correctCount / event.payload.totalCount >= 0.8
    )
      awards.set(`quiz-pass:${QUIZ_ID}`, 15);
    if (event.type === "scenario-completed" && event.entityId === SCENARIO_ID)
      awards.set(`scenario:${SCENARIO_ID}`, 20);
  }
  return [...awards.values()].reduce((sum, value) => sum + value, 0);
}

export function appendEvent(
  progress: Progress,
  event: ProgressEvent,
): Progress {
  if (progress.events.some((existing) => existing.id === event.id))
    return progress;
  if (
    event.type === "lesson-read" &&
    progress.events.some(
      (existing) =>
        existing.type === event.type && existing.entityId === event.entityId,
    )
  )
    return progress;
  const notes =
    event.type === "reflection-saved" || event.type === "scenario-completed"
      ? [
          ...progress.notes.filter((note) => note.entityId !== event.entityId),
          {
            id: `note:${event.entityId}`,
            entityId: event.entityId,
            text:
              event.type === "reflection-saved"
                ? event.payload.text
                : event.payload.reflection,
            updatedAt: event.occurredAt,
          },
        ]
      : progress.notes;
  return { ...progress, events: [...progress.events, event], notes };
}

export function eventBase(entityId: string) {
  const date = new Date();
  const localDate = new Intl.DateTimeFormat("en-CA", {
    timeZone: "Europe/Brussels",
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
  }).format(date);
  return {
    id: crypto.randomUUID(),
    entityId,
    occurredAt: date.toISOString(),
    localDate,
  };
}

export function quizPayload(answers: string[]) {
  if (
    answers.length !== questions.length ||
    !questions.every((q, i) =>
      q.options.some((option) => option.id === answers[i]),
    )
  )
    throw new Error("Beantwoord eerst alle vragen.");
  return {
    questionIds: questions.map((question) => question.id),
    chosenOptionIds: answers,
    correctCount: questions.filter((q, i) => q.correctOptionId === answers[i])
      .length,
    totalCount: questions.length,
    contentVersion: 1,
  };
}

export function lessonStatus(progress: Progress) {
  const attempts = progress.events.filter(
    (event) => event.type === "quiz-submitted" && event.entityId === QUIZ_ID,
  );
  const last = attempts.at(-1);
  return {
    read: progress.events.some(
      (event) => event.type === "lesson-read" && event.entityId === LESSON_ID,
    ),
    quizPassed: attempts.some(
      (event) =>
        event.type === "quiz-submitted" &&
        event.payload.correctCount / event.payload.totalCount >= 0.8,
    ),
    attempts: attempts.length,
    latestScore:
      last?.type === "quiz-submitted"
        ? `${last.payload.correctCount}/${last.payload.totalCount}`
        : null,
    practiced: progress.events.some(
      (event) =>
        event.type === "scenario-completed" && event.entityId === SCENARIO_ID,
    ),
  };
}
