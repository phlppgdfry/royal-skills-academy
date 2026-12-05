import { registry, getQuiz } from "../content/registry";
import { reviewQueue } from "./reviews";
import type { Progress } from "./schema";
import { localDate } from "./calendar";

export function nextAction(progress: Progress, today = localDate()) {
  const lessons = registry.lessons.filter(
    (lesson) => lesson.status === "published",
  );
  const started = lessons.find((lesson) =>
    progress.events.some(
      (event) =>
        event.entityId === lesson.id || event.entityId === lesson.quizId,
    ),
  );
  const read =
    started &&
    progress.events.some(
      (event) => event.type === "lesson-read" && event.entityId === started.id,
    );
  const passed =
    started &&
    progress.events.some(
      (event) =>
        event.type === "quiz-submitted" &&
        event.entityId === started.quizId &&
        event.payload.correctCount / event.payload.totalCount >= 0.8 &&
        event.payload.contentVersion ===
          getQuiz(started.quizId ?? "")?.contentVersion,
    );
  const practiced =
    started &&
    progress.events.some(
      (event) =>
        event.type === "scenario-completed" &&
        event.entityId === started.scenarioId,
    );
  if (started && !passed)
    return {
      label: read ? "Ga verder met de quiz" : "Ga verder met je les",
      href: `/learn/${started.id}/${read ? "#quiz" : ""}`,
      reason: "Je hervatbare leercyclus komt eerst.",
    };
  if (started && started.scenarioId && !practiced)
    return {
      label: "Oefen het gesprek",
      href: `/practice/${started.scenarioId}/`,
      reason: "Rond je begonnen leercyclus af.",
    };
  if (reviewQueue(progress, today).some((card) => card.isDue))
    return {
      label: "Herhaal je concepten",
      href: "/review/",
      reason: "Je leercyclus is afgerond; er staan herhalingen open.",
    };
  const unread = lessons.find(
    (lesson) =>
      !progress.events.some(
        (e) => e.type === "lesson-read" && e.entityId === lesson.id,
      ),
  );
  if (unread)
    return {
      label: "Begin met deze les",
      href: `/learn/${unread.id}/`,
      reason: "Begin met een beschikbare les.",
    };
  return {
    label: "Werk aan je weekmissie",
    href: "/ventures/",
    reason: "Pas toe wat je geleerd hebt en leg je bewijs vast.",
  };
}
