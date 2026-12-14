import { examResult, type ExamEvent } from "./exam";
import { registry } from "../content/registry";
import { lessonStatus } from "./model";
import { reviewQueue } from "./reviews";
import type { Progress } from "./schema";
import { localDate } from "./calendar";

export function nextAction(progress: Progress, today = localDate()) {
  const lessons = registry.lessons.filter((l) => l.status === "published");
  const started = lessons.find((l) => {
    const state = lessonStatus(progress, l.id);
    const touched = progress.events.some(
      (e) =>
        e.entityId === l.id ||
        e.entityId === l.quizId ||
        e.entityId === l.scenarioId,
    );
    return (
      touched &&
      (!state.read || !state.quizPassed || (l.scenarioId && !state.practiced))
    );
  });
  if (started) {
    const state = lessonStatus(progress, started.id);
    if (!state.read || !state.quizPassed)
      return {
        lessonId: started.id,
        title: started.title,
        label: state.read ? "Ga verder met de quiz" : "Ga verder met je les",
        href: `/learn/${started.id}/${state.read ? "#quiz" : ""}`,
        reason: "Rond je begonnen leercyclus af.",
      };
    return {
      lessonId: started.id,
      title: started.title,
      label: "Oefen het gesprek",
      href: `/practice/${started.scenarioId}/`,
      reason: "Oefen de keuze en bewaar je reflectie.",
    };
  }
  if (reviewQueue(progress, today).some((c) => c.isDue))
    return {
      lessonId: undefined,
      title: "Haal je concepten weer op",
      label: "Herhaal je concepten",
      href: "/review/",
      reason: "Er staan herhalingen open na je afgeronde leercyclus.",
    };
  const mission = registry.modules.find(
    (m) =>
      m.status === "published" &&
      m.lessonIds.length &&
      m.lessonIds.every((id) => {
        const s = lessonStatus(progress, id);
        return s.read && s.quizPassed;
      }) &&
      m.missionId &&
      !progress.events.some(
        (e) => e.type === "evidence-submitted" && e.entityId === m.missionId,
      ),
  );
  if (mission)
    return {
      lessonId: undefined,
      title: registry.missions.find((m) => m.id === mission.missionId)!.title,
      label: "Werk aan je weekmissie",
      href: "/ventures/",
      reason: `Je lessen uit ${mission.title} zijn afgerond. Leg toepassing apart vast als oefening of echte observatie.`,
    };
  const pendingExam = registry.exams.find((exam) => {
    const modules = registry.academies.find(
      (a) => a.id === exam.academyId,
    )!.moduleIds;
    const entries = lessons.filter((l) => modules.includes(l.moduleId));
    return (
      entries.length > 0 &&
      entries.every((l) => {
        const state = lessonStatus(progress, l.id);
        return state.read && state.quizPassed;
      }) &&
      !progress.events.some(
        (e) =>
          e.type === "exam-submitted" &&
          e.entityId === exam.id &&
          examResult(e as ExamEvent).knowledgePassed &&
          examResult(e as ExamEvent).practicalPassed,
      )
    );
  });
  if (pendingExam)
    return {
      lessonId: undefined,
      title: pendingExam.title,
      label: "Werk aan je examen",
      href: `/exam/${pendingExam.academyId}/`,
      reason:
        "Toets kennis en een nieuwe case afzonderlijk. De praktijkbeoordeling blijft zelfreview.",
    };
  const unread = lessons.find((l) => !lessonStatus(progress, l.id).read);
  if (unread)
    return {
      lessonId: unread.id,
      title: unread.title,
      label: "Begin met deze les",
      href: `/learn/${unread.id}/`,
      reason: "Lees, haal op en pas toe op een concrete situatie.",
    };
  return {
    lessonId: undefined,
    title: "Middelen en alternatieven vergelijken",
    label: "Werk aan je allocatiememo",
    href: "/labs/capital/",
    reason:
      "Gebruik je hypotheses en leg werkelijke observaties apart vast van oefeningen.",
  };
}
