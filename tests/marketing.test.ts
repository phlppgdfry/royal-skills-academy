import assert from "node:assert/strict";
import { test } from "node:test";
import { calculateFunnel, type FunnelStage } from "../lib/marketing/funnel";
import {
  fictionalDraft,
  fieldsToDraft,
  draftToFields,
  marketingEntityId,
  missingFields,
  sheets,
} from "../lib/marketing/drafts";
import {
  appendEvent,
  eventBase,
  quizPayload,
  totalXP,
} from "../lib/progress/model";
import {
  emptyProgress,
  createExport,
  parseImport,
  eventSchema,
  progressSchema,
} from "../lib/progress/schema";
import { getExam, getQuestion } from "../lib/content/registry";
import { examResult, type ExamEvent } from "../lib/progress/exam";
const cohort = (counts: (number | null)[]): FunnelStage[] =>
  counts.map((count) => ({
    count,
    definition: "Unieke mensen uit één cohort",
    start: "2026-04-01",
    end: "2026-04-30",
  }));
test("Funnel gebruikt de juiste noemers; onbekend is geen nul", () => {
  let result = calculateFunnel(cohort([100, 10, 4, 2]));
  assert.deepEqual(result.issues, []);
  assert.deepEqual(
    result.ratios.map((r) => r.percent),
    [10, 40, 50, 2],
  );
  result = calculateFunnel(cohort([100, 10, null, 2]));
  assert.deepEqual(
    result.ratios.map((r) => r.percent),
    [10, null, null, 2],
  );
  assert.deepEqual(
    calculateFunnel(cohort([100, 0, 0, 0])).ratios.map((r) => r.percent),
    [0, null, null, 0],
  );
  assert.deepEqual(
    calculateFunnel(cohort([0, 0, 0, 0])).ratios.map((r) => r.percent),
    [null, null, null, null],
  );
});
test("Funnel weigert ongelijke perioden, onmogelijke cohorten en ongeldige aantallen", () => {
  const inputs = cohort([100, 10, 4, 2]);
  inputs[3].end = "2026-05-31";
  assert.ok(
    calculateFunnel(inputs).issues.some((i) => i.includes("Ongelijke")),
  );
  assert.ok(calculateFunnel(inputs).ratios.every((r) => r.percent === null));
  assert.ok(calculateFunnel(cohort([10, 20, 4, 2])).issues.length);
  assert.ok(calculateFunnel(cohort([100, -1, 0, 0])).issues.length);
  assert.ok(calculateFunnel(cohort([100, 1.5, 0, 0])).issues.length);
  assert.ok(calculateFunnel(cohort([100, NaN, 0, 0])).issues.length);
  const dates = cohort([100, 10, 4, 2]);
  dates.forEach((s) => (s.start = "2026-02-30"));
  assert.ok(calculateFunnel(dates).issues.length);
});
test("Vier labwerkbladen overleven bestaande v1-backup naast Queen-voortgang", () => {
  let state = emptyProgress();
  state.ventures = [
    {
      id: "qdocs",
      name: "QDocs",
      model: "",
      customerHypothesis: "",
      currentProblem: "",
      baselineMetrics: {},
    },
  ];
  state = appendEvent(state, {
    ...eventBase("queen-q01"),
    type: "lesson-read",
    payload: {},
  });
  for (const sheet of sheets) {
    const draft = fictionalDraft(sheet.id, "qdocs");
    assert.deepEqual(missingFields(draft), []);
    const event = {
      ...eventBase(marketingEntityId(draft)),
      type: "reflection-saved" as const,
      payload: { text: JSON.stringify(draft) },
    };
    assert.equal(eventSchema.safeParse(event).success, true);
    state = appendEvent(state, event);
  }
  assert.equal(totalXP(state), 5);
  assert.equal(progressSchema.safeParse(state).success, true);
  assert.equal(state.notes.length, 4);
  assert.deepEqual(parseImport(JSON.stringify(createExport(state))), state);
});
test("Labimport weigert uitvoerbare, onbekende of verkeerd gekoppelde structuur", () => {
  const draft = fictionalDraft("positioning", "qdocs"),
    base = eventBase(marketingEntityId(draft));
  assert.equal(
    eventSchema.safeParse({
      ...base,
      type: "reflection-saved",
      payload: { text: "<script>alert(1)</script>" },
    }).success,
    false,
  );
  assert.equal(
    eventSchema.safeParse({
      ...base,
      type: "reflection-saved",
      payload: { text: JSON.stringify({ ...draft, version: 2 }) },
    }).success,
    false,
  );
  assert.equal(
    eventSchema.safeParse({
      ...base,
      type: "reflection-saved",
      payload: {
        text: JSON.stringify({ ...draft, recordId: crypto.randomUUID() }),
      },
    }).success,
    false,
  );
  const state = emptyProgress();
  state.notes = [
    {
      id: "lab",
      entityId: base.entityId,
      text: JSON.stringify(draft),
      updatedAt: base.occurredAt,
    },
  ];
  assert.equal(progressSchema.safeParse(state).success, false);
});
test("Lab behoudt onbekend budget, accepteert concepten en weigert ongeldige getallen of periode", () => {
  const draft = fictionalDraft("experiment", "qdocs"),
    fields = draftToFields(draft);
  fields.budget = "";
  const unknown = fieldsToDraft("experiment", "qdocs", "practice", fields);
  assert.equal(unknown.worksheet === "experiment" && unknown.budget, null);
  fields.plannedCount = "1.5";
  assert.throws(() => fieldsToDraft("experiment", "qdocs", "practice", fields));
  fields.plannedCount = "3";
  fields.end = "2026-01-01";
  assert.throws(() => fieldsToDraft("experiment", "qdocs", "practice", fields));
  assert.ok(
    missingFields(fieldsToDraft("positioning", "qdocs", "practice", {}))
      .length > 0,
  );
});
test("King-examen gebruikt dezelfde scorelogica en bewaart praktijk apart", () => {
  const exam = getExam("king-final-exam")!;
  const event: ExamEvent = {
    ...eventBase(exam.id),
    type: "exam-submitted",
    payload: quizPayload(
      exam.questionIds.map((id) => getQuestion(id)!.correctOptionId),
      exam.id,
    ),
  };
  assert.equal(examResult(event).knowledgePassed, true);
  assert.equal(examResult(event).practicalPassed, false);
  event.payload.practical = {
    caseId: exam.caseId,
    reviewMode: "self-review",
    response: "Fictieve onderbouwde marketingreactie",
    revision: "Een concreter experiment met noemer en periode",
    criteria: exam.rubric.map((c) => ({
      id: c.id,
      score: 2,
      evidence: `Onderbouwing voor ${c.title}`,
    })),
  };
  assert.equal(eventSchema.safeParse(event).success, true);
  assert.equal(examResult(event).practicalPassed, true);
  event.payload.practical.caseId = "queen-exam-case-v1";
  assert.equal(eventSchema.safeParse(event).success, false);
});

test("Labnotities blijven bruikbaar bij lange bestaande venture-ID’s", () => {
  let state = emptyProgress();
  const id = "v".repeat(100);
  state.ventures = [
    {
      id,
      name: "Lang ID",
      model: "",
      customerHypothesis: "",
      currentProblem: "",
      baselineMetrics: {},
    },
  ];
  const draft = fictionalDraft("positioning", id);
  const entityId = marketingEntityId(draft);
  assert.ok(entityId.length <= 100);
  state = appendEvent(state, {
    ...eventBase(entityId),
    type: "reflection-saved",
    payload: { text: JSON.stringify(draft) },
  });
  assert.equal(progressSchema.safeParse(state).success, true);
  assert.deepEqual(parseImport(JSON.stringify(createExport(state))), state);
});
