import { getExam } from "../content/registry";
import type { ProgressEvent } from "./schema";
export type ExamEvent = Extract<ProgressEvent, { type: "exam-submitted" }>;
export function examResult(event: ExamEvent) {
  const exam = getExam(event.entityId);
  const current = Boolean(
    exam && event.payload.contentVersion === exam.contentVersion,
  );
  const practical = event.payload.practical;
  return {
    current,
    knowledgePassed:
      current && event.payload.correctCount / event.payload.totalCount >= 0.8,
    practicalPassed:
      current &&
      Boolean(
        practical &&
        exam &&
        practical.caseId === exam.caseId &&
        practical.criteria.length === exam.rubric.length &&
        exam.rubric.every((c) =>
          practical.criteria.some(
            (r) => r.id === c.id && r.score >= 2 && r.evidence.trim(),
          ),
        ) &&
        practical.response.trim() &&
        practical.revision.trim(),
      ),
    lowCriteria:
      exam?.rubric.filter(
        (c) => !practical?.criteria.some((r) => r.id === c.id && r.score >= 2),
      ) ?? [],
  };
}

/** Knowledge retries do not erase a separately saved practical self-review. */
export function examHistory(events: readonly ExamEvent[]) {
  const latest = events.at(-1);
  const latestPractical = events.filter(e => e.payload.practical).at(-1);
  return {
    latest,
    latestPractical,
    knowledgePassed: events.some(e => examResult(e).knowledgePassed),
    practicalPassed: events.some(e => examResult(e).practicalPassed),
  };
}
