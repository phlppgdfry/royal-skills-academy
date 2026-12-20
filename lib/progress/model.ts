import { LESSON_ID, QUIZ_ID } from "../content/catalog";
import type { Progress, ProgressEvent } from "./schema";
import { registry, getQuiz, getExam, getQuestion } from "../content/registry";
import { localDate } from "./calendar";

export function totalXP(progress: Progress) {
  const awards = new Map<string, number>();
  for (const event of progress.events) {
    if (
      event.type === "lesson-read" &&
      registry.lessons.some(
        (l) => l.id === event.entityId && l.status === "published",
      )
    )
      awards.set(`read:${event.entityId}`, 5);
    if (
      event.type === "quiz-submitted" &&
      getQuiz(event.entityId)?.contentVersion ===
        event.payload.contentVersion &&
      event.payload.correctCount / event.payload.totalCount >= 0.8 &&
      registry.lessons.some(
        (l) => l.quizId === event.entityId && l.status === "published",
      )
    )
      awards.set(`quiz-pass:${event.entityId}`, 15);
    if (
      event.type === "scenario-completed" &&
      registry.scenarios.some(
        (s) => s.id === event.entityId && s.status === "published",
      )
    )
      awards.set(`scenario:${event.entityId}`, 20);
    if (
      event.type === "evidence-submitted" &&
      registry.missions.some(
        (m) => m.id === event.entityId && m.status === "published",
      )
    ) {
      const evidence = progress.evidence.find(
        (e) =>
          e.id === event.payload.evidenceId && e.missionId === event.entityId,
      );
      if (
        evidence &&
        [
          evidence.observation,
          evidence.interpretation,
          evidence.nextStep,
        ].every((s) => s.trim())
      )
        awards.set(`mission:${event.entityId}`, 50);
    }
    if (event.type === "weekly-review-submitted")
      awards.set(`weekly-review:${event.payload.week}`, 10);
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
  return {
    id: crypto.randomUUID(),
    entityId,
    occurredAt: date.toISOString(),
    localDate: localDate(date),
  };
}

export function quizPayload(answers: string[], quizId = QUIZ_ID) {
  const quiz = getQuiz(quizId) ?? getExam(quizId);
  if (!quiz) throw new Error("Deze quiz is niet beschikbaar.");
  const questions = quiz.questionIds.map((id) => getQuestion(id)!);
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
    contentVersion: quiz.contentVersion,
  };
}

export function lessonStatus(progress: Progress, lessonId = LESSON_ID) {
  const lesson = registry.lessons.find((l) => l.id === lessonId);
  const attempts = progress.events.filter(
    (event) =>
      event.type === "quiz-submitted" && event.entityId === lesson?.quizId,
  );
  const last = attempts.at(-1);
  return {
    read: progress.events.some(
      (event) => event.type === "lesson-read" && event.entityId === lessonId,
    ),
    quizPassed: attempts.some(
      (event) =>
        event.type === "quiz-submitted" &&
        event.payload.correctCount / event.payload.totalCount >= 0.8 &&
        event.payload.contentVersion ===
          getQuiz(lesson?.quizId ?? "")?.contentVersion,
    ),
    attempts: attempts.length,
    latestScore:
      last?.type === "quiz-submitted"
        ? `${last.payload.correctCount}/${last.payload.totalCount}`
        : null,
    practiced: progress.events.some(
      (event) =>
        event.type === "scenario-completed" &&
        event.entityId === lesson?.scenarioId,
    ),
  };
}

export function academyProgress(progress: Progress, academyId?: string) {
  const moduleIds = academyId === undefined
    ? registry.modules.filter(m => m.status === "published").map(m => m.id)
    : registry.academies.find((a) => a.id === academyId)?.moduleIds ?? [];
  const lessons = registry.lessons.filter(
    (l) => moduleIds.includes(l.moduleId) && l.status === "published",
  );
  const quizIds = lessons.map((l) => l.quizId);
  const attempts = progress.events.filter(
    (e) => e.type === "quiz-submitted" && quizIds.includes(e.entityId),
  );
  const missionIds = registry.missions
    .filter((m) => moduleIds.includes(m.moduleId) && m.status === "published")
    .map((m) => m.id);
  const evidence = progress.evidence.filter((e) =>
    missionIds.includes(e.missionId),
  );
  return {
    available: lessons.length,
    read: lessons.filter((l) =>
      progress.events.some(
        (e) => e.type === "lesson-read" && e.entityId === l.id,
      ),
    ).length,
    quizAttempts: attempts.length,
    latestQuiz: attempts.at(-1),
    availableScenarios: registry.scenarios.filter(s => lessons.some(l => l.id === s.lessonId)).length,
    practiced: registry.scenarios.filter(
      (s) =>
        lessons.some((l) => l.id === s.lessonId) &&
        progress.events.some(
          (e) => e.type === "scenario-completed" && e.entityId === s.id,
        ),
    ).length,
    practiceEvidence: evidence.filter((e) => e.kind === "practice").length,
    realEvidence: evidence.filter((e) => e.kind === "real").length,
  };
}
