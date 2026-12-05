import { getQuestion, registry } from "../content/registry";
import { addDays, localDate } from "./calendar";
import type { Progress } from "./schema";

export function reviewQueue(progress: Progress, today = localDate()) {
  return registry.concepts
    .flatMap((concept) => {
      const seed = progress.events.find(
        (event) =>
          (event.type === "lesson-read" &&
            event.entityId === concept.lessonId) ||
          (event.type === "quiz-submitted" &&
            registry.quizzes.some(
              (q) => q.id === event.entityId && q.lessonId === concept.lessonId,
            )),
      );
      if (
        !seed ||
        !registry.lessons.some(
          (l) => l.id === concept.lessonId && l.status === "published",
        )
      )
        return [];
      let stage = 0,
        attempts = 0,
        due = addDays(seed.localDate, 1);
      for (const event of progress.events) {
        if (
          event.type !== "review-answered" ||
          event.entityId !== concept.id ||
          !concept.reviewQuestionIds.includes(event.payload.questionId)
        )
          continue;
        const interval = event.payload.correct
          ? [1, 3, 7, 14][Math.min(stage, 3)]
          : 1;
        stage = event.payload.correct ? Math.min(stage + 1, 4) : 0;
        attempts++;
        due = addDays(event.localDate, interval);
      }
      return [
        {
          ...concept,
          stage,
          attempts,
          due,
          isDue: due <= today,
          question: getQuestion(
            concept.reviewQuestionIds[
              attempts % concept.reviewQuestionIds.length
            ],
          )!,
        },
      ];
    })
    .sort((a, b) => a.due.localeCompare(b.due) || a.id.localeCompare(b.id));
}
