import assert from "node:assert/strict";
import { test } from "node:test";
import { registry, getQuestion, getExam } from "../lib/content/registry";
import { validScenarioPath } from "../lib/content/scenario";
import { appendEvent, quizPayload, totalXP } from "../lib/progress/model";
import { nextAction } from "../lib/progress/next-action";
import {
  createExport,
  emptyProgress,
  parseImport,
  eventSchema,
  type ProgressEvent,
} from "../lib/progress/schema";
import { examResult, examHistory, type ExamEvent } from "../lib/progress/exam";
const base = {
  occurredAt: "2026-12-05T12:00:00.000Z",
  localDate: "2026-12-05",
};
const exam = getExam("queen-final-exam")!;
const answers = exam.questionIds.map((id) => getQuestion(id)!.correctOptionId);
const makeExam = (): ExamEvent => ({
  ...base,
  id: "exam-1",
  entityId: exam.id,
  type: "exam-submitted",
  payload: quizPayload(answers, exam.id),
});
test("Examen houdt kennis apart van praktische zelfbeoordeling en geeft geen XP", () => {
  const event = makeExam();
  assert.equal(examResult(event).knowledgePassed, true);
  assert.equal(examResult(event).practicalPassed, false);
  event.payload.practical = {
    caseId: exam.caseId,
    reviewMode: "self-review",
    response: "Eerst een concrete situatie en gegevensgrens onderzoeken.",
    revision: "Wie zou een geanonimiseerde test mogen beoordelen?",
    criteria: exam.rubric.map((c) => ({
      id: c.id,
      score: 2,
      evidence: `Zelfgerapporteerde onderbouwing van ${c.title}`,
    })),
  };
  assert.equal(eventSchema.safeParse(event).success, true);
  assert.equal(examResult(event).practicalPassed, true);
  event.payload.practical.criteria[2].score = 1;
  assert.equal(examResult(event).practicalPassed, false);
  assert.equal(examResult(event).lowCriteria[0].id, "impact");
  const progress = appendEvent(emptyProgress(), event);
  assert.equal(totalXP(progress), 0);
  assert.deepEqual(
    parseImport(JSON.stringify(createExport(progress))),
    progress,
  );
});
test("Bekende examenvragen weigeren vervalste scores en rubric-ID’s", () => {
  const event = makeExam();
  event.payload.correctCount = 0;
  assert.equal(eventSchema.safeParse(event).success, false);
  const other = makeExam();
  other.payload.practical = {
    caseId: exam.caseId,
    reviewMode: "self-review",
    response: "Reactie",
    revision: "Verbetering",
    criteria: exam.rubric.map(() => ({
      id: "duplicated",
      score: 4,
      evidence: "Claim",
    })),
  };
  assert.equal(eventSchema.safeParse(other).success, false);
});
test("Lage kennisscore en retry blijven beide zichtbaar zonder beloning", () => {
  const first = makeExam();
  const wrong = exam.questionIds.map(
    (id) =>
      getQuestion(id)!.options.find(
        (o) => o.id !== getQuestion(id)!.correctOptionId,
      )!.id,
  );
  first.payload = quizPayload(wrong, exam.id);
  assert.equal(examResult(first).knowledgePassed, false);
  let state = appendEvent(emptyProgress(), first);
  state = appendEvent(state, { ...makeExam(), id: "exam-retry" });
  assert.equal(state.events.length, 2);
  assert.equal(totalXP(state), 0);
  assert.equal(eventSchema.safeParse(state.events[1]).success, true);
});
test("Elk gepubliceerd scenario valideert zijn eigen eindpad; onvolledige en vreemde paden falen", () => {
  for (const s of registry.scenarios.filter((s) => s.domain === "queen")) {
    const path = [
      { nodeId: "start", choiceId: "b" },
      { nodeId: "explore", choiceId: "recent" },
    ];
    assert.equal(validScenarioPath(path, s.id), true);
    assert.equal(validScenarioPath(path.slice(0, 1), s.id), false);
    const event: ProgressEvent = {
      ...base,
      id: `test-${s.id}`,
      entityId: s.id,
      type: "scenario-completed",
      payload: { path, reflection: "Eigen reflectie" },
    };
    assert.equal(eventSchema.safeParse(event).success, true);
    event.payload.path[1].choiceId = "missing";
    assert.equal(eventSchema.safeParse(event).success, false);
  }
});
test("Vandaag schuift na drie lessen door naar weekmissie en daarna de volgende module", () => {
  let state = emptyProgress();
  for (const lesson of registry.lessons.slice(0, 3)) {
    state = appendEvent(state, {
      ...base,
      id: `read-${lesson.id}`,
      entityId: lesson.id,
      type: "lesson-read",
      payload: {},
    });
    const quiz = registry.quizzes.find((q) => q.id === lesson.quizId)!;
    state = appendEvent(state, {
      ...base,
      id: `quiz-${lesson.id}`,
      entityId: quiz.id,
      type: "quiz-submitted",
      payload: quizPayload(
        quiz.questionIds.map((id) => getQuestion(id)!.correctOptionId),
        quiz.id,
      ),
    });
  }
  state = appendEvent(state, {
    ...base,
    id: "scenario",
    entityId: "skeptical-buyer",
    type: "scenario-completed",
    payload: {
      path: [
        { nodeId: "start", choiceId: "b" },
        { nodeId: "explore", choiceId: "recent" },
      ],
      reflection: "Geen bewezen impact",
    },
  });
  assert.equal(nextAction(state, "2026-12-05").href, "/ventures/");
  state.ventures = [
    {
      id: "fictional",
      name: "Fictief",
      model: "",
      customerHypothesis: "",
      currentProblem: "",
      baselineMetrics: {},
    },
  ];
  state.evidence = [
    {
      id: "proof",
      ventureId: "fictional",
      missionId: "queen-w01-mission",
      kind: "practice",
      observation: "Rollenspel uitgevoerd",
      interpretation: "Impact onzeker",
      nextStep: "Kleine toets",
      reviewStatus: "self-reported",
      createdAt: base.occurredAt,
    },
  ];
  state = appendEvent(state, {
    ...base,
    id: "mission",
    entityId: "queen-w01-mission",
    type: "evidence-submitted",
    payload: { evidenceId: "proof" },
  });
  assert.equal(nextAction(state, "2026-12-05").href, "/learn/queen-q04/");
  assert.deepEqual(parseImport(JSON.stringify(createExport(state))), state);
});

test("A knowledge retry retains the separate practical result and its original attempt", () => {
  const practical=makeExam();
  practical.payload=quizPayload(answers.map((answer,i)=>i === 0 ? exam.questionIds.map(id=>getQuestion(id)!)[0].options.find(o=>o.id !== answer)!.id : answer),exam.id);
  practical.payload.practical={caseId:exam.caseId,reviewMode:"self-review",response:"Een afgebakende fictieve case met bewijs.",revision:"De beperking explicieter formuleren.",criteria:exam.rubric.map(c=>({id:c.id,score:2,evidence:"Concreet bewijs bij "+c.title}))};
  const retry=makeExam();retry.id="knowledge-retry";
  const history=examHistory([practical,retry]);
  assert.equal(history.latest,retry);assert.equal(history.latestPractical,practical);
  assert.equal(history.practicalPassed,true);assert.equal(history.knowledgePassed,true);
});
