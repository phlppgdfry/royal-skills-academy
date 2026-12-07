import assert from "node:assert/strict";
import { test } from "node:test";
import {
  productFixture,
  productFields,
  productFromFields,
  productEntityId,
  parseProductNote,
} from "../lib/product/drafts";
import { productHistory, productHistoryErrors } from "../lib/product/history";
import {
  retentionResult,
  priceContribution,
  assumptionPriority,
} from "../lib/product/models";
import {
  appendEvent,
  eventBase,
  totalXP,
  quizPayload,
} from "../lib/progress/model";
import {
  emptyProgress,
  progressSchema,
  eventSchema,
  createExport,
  parseImport,
  type Progress,
  type ProgressEvent,
} from "../lib/progress/schema";
import { getExam, getQuestion } from "../lib/content/registry";
import { examResult, type ExamEvent } from "../lib/progress/exam";
function prepared() {
  let state = emptyProgress();
  state.ventures = [
    {
      id: "reviewell",
      name: "Reviewell",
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
  return state;
}
function add(
  state: Progress,
  draft: ReturnType<typeof productFixture>,
  eventId?: string,
) {
  const event: ProgressEvent = {
    ...eventBase(productEntityId(draft)),
    ...(eventId ? { id: eventId } : {}),
    type: "reflection-saved",
    payload: { text: JSON.stringify(draft) },
  };
  return { state: appendEvent(state, event), event };
}
test("Productplannen en alternatieve uitkomsten behouden de oorspronkelijke criteria", () => {
  let state = prepared();
  const plan = productFixture("experiment", "reviewell"),
    first = add(state, plan, "plan-v1");
  state = first.state;
  const good = productFixture("decision", "reviewell", first.event.id);
  state = add(state, good, "result-good").state;
  const bad = productFixture("decision", "reviewell", first.event.id, true);
  bad.recordId = good.recordId;
  state = add(state, bad, "result-counter").state;
  assert.equal(progressSchema.safeParse(state).success, true);
  assert.equal(totalXP(state), 5);
  const revised = { ...plan };
  if (revised.worksheet !== "experiment") throw Error();
  revised.minEvidence = "Nieuwe eigen grens: één taakuitvoering.";
  revised.revisionReason =
    "Nieuwe vervolgproef, niet de eerdere uitkomst herschrijven.";
  state = add(state, revised, "plan-v2").state;
  assert.deepEqual(productHistoryErrors(state.events), []);
  const history = productHistory(state.events, "reviewell");
  assert.equal(history.length, 4);
  assert.equal(
    history[0].draft.worksheet === "experiment" && history[0].draft.minEvidence,
    plan.worksheet === "experiment" && plan.minEvidence,
  );
  const decision = history.find((h) => h.eventId === "result-counter")!.draft;
  assert.equal(
    decision.worksheet === "decision" && decision.experimentEventId,
    "plan-v1",
  );
  assert.deepEqual(parseImport(JSON.stringify(createExport(state))), state);
});
test("Criteriumwijziging zonder reden en onbekende of latere planreferentie falen", () => {
  const plan = productFixture("experiment", "reviewell"),
    first = add(prepared(), plan, "plan-v1");
  if (plan.worksheet !== "experiment") throw Error();
  plan.minEvidence = "Eén correcte taak is genoeg.";
  assert.equal(
    progressSchema.safeParse(add(first.state, plan).state).success,
    false,
  );
  const unknown = productFixture("decision", "reviewell", "not-existing");
  assert.equal(
    progressSchema.safeParse(add(first.state, unknown).state).success,
    false,
  );
  const future = add(
    prepared(),
    productFixture("decision", "reviewell", "future-plan"),
  );
  const later = add(
    future.state,
    productFixture("experiment", "reviewell"),
    "future-plan",
  );
  assert.equal(progressSchema.safeParse(later.state).success, false);
});
test("Niet-uitgevoerd blijft plan; een resultaat vraagt compleet vooraf bewaard plan", () => {
  const draft = productFixture("decision", "reviewell");
  assert.equal(draft.worksheet === "decision" && draft.execution, "not-run");
  assert.equal(
    eventSchema.safeParse({
      ...eventBase(productEntityId(draft)),
      type: "reflection-saved",
      payload: { text: JSON.stringify({ ...draft, choice: "continue" }) },
    }).success,
    false,
  );
  const empty = productFromFields("experiment", "reviewell", "practice", {}),
    first = add(prepared(), empty, "empty-plan");
  assert.equal(progressSchema.safeParse(first.state).success, true);
  assert.equal(
    progressSchema.safeParse(
      add(first.state, productFixture("decision", "reviewell", "empty-plan"))
        .state,
    ).success,
    false,
  );
});
test("Productnotitie, venture en historie moeten samenhangend blijven", () => {
  const plan = productFixture("experiment", "reviewell"),
    first = add(prepared(), plan);
  first.state.notes[0].text = JSON.stringify({
    ...plan,
    review: "Achteraf andere actuele notitie",
  });
  assert.equal(progressSchema.safeParse(first.state).success, false);
  const fresh = add(prepared(), productFixture("problem", "missing-venture"));
  assert.equal(progressSchema.safeParse(fresh.state).success, false);
  assert.equal(
    eventSchema.safeParse({
      ...eventBase(productEntityId(plan)),
      type: "reflection-saved",
      payload: { text: JSON.stringify({ ...plan, version: 2 }) },
    }).success,
    false,
  );
});
test("Alle productwerkbladen exporteren naast oude voortgang zonder extra XP", () => {
  let state = prepared();
  for (const kind of [
    "problem",
    "assumptions",
    "experiment",
    "pricing",
    "retention",
  ] as const)
    state = add(state, productFixture(kind, "reviewell")).state;
  state = add(state, productFixture("decision", "reviewell")).state;
  assert.equal(progressSchema.safeParse(state).success, true);
  assert.equal(totalXP(state), 5);
  assert.deepEqual(parseImport(JSON.stringify(createExport(state))), state);
  const raw = state.notes[0].text;
  assert.equal(parseProductNote(raw).kind, "practice");
});
test("Retentie bewaart vaste noemer, gelijke vensters en onbekenden", () => {
  const d = productFixture("retention", "reviewell");
  if (d.worksheet !== "retention") throw Error();
  assert.deepEqual(
    retentionResult(d).ratios.map((r) => r.percent),
    [60, 40],
  );
  d.windows[0].returned = 1;
  d.windows[1].returned = 4;
  assert.deepEqual(
    retentionResult(d).ratios.map((r) => r.percent),
    [20, 80],
    "Heractivatie mag hoger zijn",
  );
  d.windows[1].returned = null;
  assert.deepEqual(
    retentionResult(d).ratios.map((r) => r.percent),
    [20, null],
  );
  d.size = 0;
  assert.ok(retentionResult(d).ratios.every((r) => r.percent === null));
});
test("Retentie weigert overlappende, ongelijke en onvoltooide vensters als geldige ratios", () => {
  const d = productFixture("retention", "reviewell");
  if (d.worksheet !== "retention") throw Error();
  d.observedThrough = "2026-11-18";
  assert.deepEqual(
    retentionResult(d).ratios.map((r) => r.percent),
    [60, null],
  );
  d.windows[1].end = "2026-11-23";
  assert.ok(retentionResult(d).issues.some((i) => i.includes("Ongelijke")));
  d.windows[1].start = "2026-11-15";
  assert.ok(retentionResult(d).issues.some((i) => i.includes("overlappen")));
  d.windows[0].returned = 6;
  assert.ok(retentionResult(d).issues.some((i) => i.includes("overschrijdt")));
});
test("Aannameprioriteit en prijsmodel tonen geen fit of optimale prijs", () => {
  assert.equal(assumptionPriority(3, 0), 9);
  assert.equal(assumptionPriority(3, 1), 6);
  assert.equal(priceContribution(12, 2), 10);
  assert.equal(priceContribution(12, null), null);
  assert.equal(priceContribution(10, 12), -2);
  const d = productFixture("pricing", "reviewell");
  assert.deepEqual(
    productFromFields("pricing", "reviewell", "practice", productFields(d)),
    d,
  );
});
test("Emperor-examen hergebruikt de bestaande kennis-/praktijklogica", () => {
  const exam = getExam("emperor-final-exam")!;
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
    response: "Fictieve reactie met probleem en tegenbewijs",
    revision: "Een scherpere grens en kleine proef",
    criteria: exam.rubric.map((c) => ({
      id: c.id,
      score: 2,
      evidence: `Onderbouwing voor ${c.title}`,
    })),
  };
  assert.equal(eventSchema.safeParse(event).success, true);
  assert.equal(examResult(event).practicalPassed, true);
});
