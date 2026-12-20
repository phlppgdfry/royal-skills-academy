import { masteryHistory, capstoneResult, type CapstoneRecord } from "../mastery/records";
import { examHistory, type ExamEvent } from "./exam";
import { registry } from "../content/registry";
import { lessonStatus } from "./model";
import { reviewQueue } from "./reviews";
import type { Progress } from "./schema";
import { localDate } from "./calendar";

export type NextAction = {
  kind: "lesson" | "scenario" | "review" | "mission" | "exam" | "capstone" | "portfolio";
  academyId: string | null;
  lessonId?: string;
  title: string;
  label: string;
  href: string;
  reason: string;
};
const academyForLesson = (lessonId: string) => {
  const lesson = registry.lessons.find(l => l.id === lessonId);
  return registry.modules.find(m => m.id === lesson?.moduleId)?.academyId ?? null;
};

export function nextAction(progress: Progress, today = localDate()): NextAction {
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
        kind: "lesson",
        academyId: academyForLesson(started.id),
        lessonId: started.id,
        title: started.title,
        label: state.read ? "Ga verder met de quiz" : "Ga verder met je les",
        href: `/learn/${started.id}/${state.read ? "#quiz" : ""}`,
        reason: "Rond je begonnen leercyclus af.",
      };
    return {
      kind: "scenario",
      academyId: academyForLesson(started.id),
      lessonId: started.id,
      title: started.title,
      label: "Oefen het scenario",
      href: `/practice/${started.scenarioId}/`,
      reason: "Oefen de keuze en bewaar je reflectie.",
    };
  }
  if (reviewQueue(progress, today).some((c) => c.isDue))
    return {
      lessonId: undefined,
      kind: "review",
      academyId: null,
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
      kind: "mission",
      academyId: mission.academyId,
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
      !(() => {
        const history = examHistory(progress.events.filter((e): e is ExamEvent => e.type === "exam-submitted" && e.entityId === exam.id));
        return history.knowledgePassed && history.practicalPassed;
      })()
    );
  });
  if (pendingExam)
    return {
      lessonId: undefined,
      kind: "exam",
      academyId: pendingExam.academyId,
      title: pendingExam.title,
      label: "Werk aan je examen",
      href: `/exam/${pendingExam.academyId}/`,
      reason:
        "Toets kennis en een nieuwe case afzonderlijk. De praktijkbeoordeling blijft zelfreview.",
    };
  const unread = lessons.find((l) => !lessonStatus(progress, l.id).read);
  if (unread)
    return {
      kind: "lesson",
      academyId: academyForLesson(unread.id),
      lessonId: unread.id,
      title: unread.title,
      label: "Begin met deze les",
      href: `/learn/${unread.id}/`,
      reason: "Lees, haal op en pas toe op een concrete situatie.",
    };
  const capstone = masteryHistory(progress.events)
    .map(n => n.data)
    .filter((d): d is CapstoneRecord => d.mode === "capstone" && d.ventureId === progress.profile.activeVentureId);
  const result = capstoneResult(capstone);
  if (result.passed) return {
    kind: "portfolio",
    academyId: "graduation",
    title: "Verbind je bewijs in een leesbaar portfolio",
    label: "Controleer je portfolio-preview",
    href: "/portfolio/",
    reason: "Je capstonezelfreview is afgerond. Controleer bronnen, aannames en privacy vóór export; dit is geen onafhankelijke certificering.",
  };
  return {
    kind: "capstone",
    academyId: "graduation",
    lessonId: undefined,
    title: "Bewijs verbinden en je vervolg verdedigen",
    label: result.needsDefenseReview ? "Bevestig je verdediging opnieuw" : "Werk aan je capstone",
    href: "/capstone/",
    reason:
      "Gebruik je hypotheses en leg werkelijke observaties apart vast van oefeningen.",
  };
}
