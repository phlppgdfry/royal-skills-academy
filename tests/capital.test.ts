import assert from "node:assert/strict";
import { test } from "node:test";
import fixtures from "../examples/finance-fixtures.json";
import { periodicNPV, scenarioRange, liquidity } from "../lib/capital/models";
import {
  capitalExample,
  capitalSchema,
  capitalFields,
  capitalFromFields,
  capitalEntityId,
  capitalSummary,
  blankCapital,
} from "../lib/capital/drafts";
import {
  emptyProgress,
  progressSchema,
  eventSchema,
  createExport,
  parseImport,
} from "../lib/progress/schema";
import {
  appendEvent,
  eventBase,
  totalXP,
  quizPayload,
} from "../lib/progress/model";
import {
  leadershipExample,
  leadershipEntityId,
} from "../lib/leadership/journal";
import { getExam, getQuestion } from "../lib/content/registry";
import { examResult, type ExamEvent } from "../lib/progress/exam";
for (const f of fixtures.fixtures.filter((f) => f.calculator === "npv"))
  test(`Allocatie hergebruikt NPV-referentie ${f.id}`, () => {
    const i = f.input,
      n = periodicNPV(
        i.initialInvestment!,
        i.cashflows!,
        i.ratePerPeriod! * 100,
        "year",
        "year",
      );
    if (f.expected === null) assert.equal(n, null);
    else assert.ok(Math.abs(n! - (f.expected as number)) <= fixtures.tolerance);
  });
test("Onafhankelijke NPV-handcontrole, negatieve stromen en periodemix", () => {
  const manually = -1000 + 600 / 1.1 + 600 / (1.1 * 1.1);
  assert.ok(
    Math.abs(periodicNPV(1000, [600, 600], 10, "year", "year")! - manually) <
      1e-10,
  );
  assert.equal(periodicNPV(500, [200, -100], 0, "month", "month"), -400);
  assert.equal(periodicNPV(0, [0, 0], 0, "week", "week"), 0);
  assert.equal(periodicNPV(1000, [600, 600], 10, "month", "year"), null);
  assert.equal(periodicNPV(1000, [600, null], 10, "year", "year"), null);
  assert.equal(periodicNPV(1000, [600, 600], -100, "year", "year"), null);
  assert.equal(periodicNPV(1000, [600, 600], Infinity, "year", "year"), null);
});
test("Scenarioband en kasgrens houden onbekenden en onmiddellijk tekort zichtbaar", () => {
  assert.deepEqual(scenarioRange([-100, 20, 50]), { low: -100, high: 50 });
  assert.equal(scenarioRange([null, 20, 50]), null);
  assert.equal(scenarioRange([Infinity]), null);
  assert.deepEqual(liquidity(2500, 1000, [600, 600], 2000), {
    balances: [1500, 2100, 2700],
    minimum: 1500,
    bufferGap: -500,
  });
  assert.equal(liquidity(2500, 1000, [null, 600], 2000).minimum, null);
  assert.equal(liquidity(100, 50, [-100], 0).minimum, -50);
});
test("Vier alternatieven en diligence bewaren binnen v1 naast eerder besluit en sales", () => {
  let p = emptyProgress();
  p.ventures = [
    {
      id: "reviewell",
      name: "Reviewell",
      model: "",
      customerHypothesis: "",
      currentProblem: "",
      baselineMetrics: {},
    },
  ];
  p = appendEvent(p, {
    ...eventBase("queen-q01"),
    type: "lesson-read",
    payload: {},
  });
  const decision = leadershipExample("decision", "reviewell");
  decision.status = "ready";
  const event = {
    ...eventBase(leadershipEntityId(decision)),
    type: "reflection-saved" as const,
    payload: { text: JSON.stringify(decision) },
  };
  p = appendEvent(p, event);
  for (const sheet of ["allocation", "diligence"] as const) {
    const d = capitalExample(sheet, "reviewell");
    d.status = "ready";
    d.decisionEventId = event.id;
    assert.deepEqual(capitalFromFields(d, capitalFields(d)), d);
    p = appendEvent(p, {
      ...eventBase(capitalEntityId(d)),
      type: "reflection-saved",
      payload: { text: JSON.stringify(d) },
    });
  }
  assert.equal(progressSchema.safeParse(p).success, true);
  assert.equal(totalXP(p), 5);
  assert.deepEqual(parseImport(JSON.stringify(createExport(p))), p);
  const wrong = structuredClone(p);
  const note = wrong.notes.find((n) => n.entityId.startsWith("capital-lab:"))!;
  note.text = JSON.stringify({
    ...capitalExample(
      "allocation",
      "reviewell",
      JSON.parse(note.text).recordId,
    ),
    reason: "Anders",
  });
  assert.equal(progressSchema.safeParse(wrong).success, false);
});
test("Onvolledig concept mag, ready vraagt model en volledig memo", () => {
  const d = blankCapital("allocation", "reviewell");
  assert.equal(capitalSchema.safeParse(d).success, true);
  d.status = "ready";
  assert.equal(capitalSchema.safeParse(d).success, false);
  const example = capitalExample("allocation", "reviewell");
  example.status = "ready";
  assert.equal(capitalSchema.safeParse(example).success, true);
  example.ratePeriod = "month";
  assert.equal(capitalSchema.safeParse(example).success, false);
  example.ratePeriod = "year";
  example.alternatives[0].flows[0][0] = null;
  assert.equal(capitalSchema.safeParse(example).success, false);
});
test("Memo export bevat keuze, afwijzingen, kasstromen, onzekerheid en herziening", () => {
  const d = capitalExample("allocation", "reviewell"),
    text = capitalSummary(d);
  assert.ok(text.includes("Buffer reserveren"));
  assert.ok(text.includes("Afgewezen:"));
  assert.ok(text.includes("Onzeker:"));
  assert.ok(text.includes("Signalen:"));
  assert.ok(text.includes("600, 600"));
  assert.ok(text.includes("Startkas 2500"));
  const fields = capitalFields(d);
  fields.ratePercent = "1,000";
  assert.throws(() => capitalFromFields(d, fields));
  fields.ratePercent = "10";
  fields["alternatives.0.flows.0.0"] = "";
  assert.equal(capitalFromFields(d, fields).alternatives[0].flows[0][0], null);
});
test("Structuur en besluitkoppeling weigeren verkeerde versie, verborgen input en onbekende referentie", () => {
  const d = capitalExample("allocation", "reviewell");
  assert.equal(capitalSchema.safeParse({ ...d, version: 2 }).success, false);
  const diligence = capitalExample("diligence", "reviewell");
  diligence.cash = 1;
  assert.equal(capitalSchema.safeParse(diligence).success, false);
  assert.equal(
    eventSchema.safeParse({
      ...eventBase(capitalEntityId(d)),
      type: "reflection-saved",
      payload: { text: JSON.stringify({ ...d, initial: 100 }) },
    }).success,
    false,
  );
  const p = emptyProgress();
  p.ventures = [
    {
      id: "reviewell",
      name: "Reviewell",
      model: "",
      customerHypothesis: "",
      currentProblem: "",
      baselineMetrics: {},
    },
  ];
  d.decisionEventId = "unknown";
  assert.equal(
    progressSchema.safeParse(
      appendEvent(p, {
        ...eventBase(capitalEntityId(d)),
        type: "reflection-saved",
        payload: { text: JSON.stringify(d) },
      }),
    ).success,
    false,
  );
});
test("Capital-examen bewaart kennis en praktische zelfreview afzonderlijk", () => {
  const e = getExam("capital-final-exam")!;
  const event: ExamEvent = {
    ...eventBase(e.id),
    type: "exam-submitted",
    payload: quizPayload(
      e.questionIds.map((id) => getQuestion(id)!.correctOptionId),
      e.id,
    ),
  };
  assert.equal(examResult(event).knowledgePassed, true);
  assert.equal(examResult(event).practicalPassed, false);
  event.payload.practical = {
    caseId: e.caseId,
    reviewMode: "self-review",
    response:
      "Duinbrug A laat kas 900 bij grens 1000; B laat 1600. Reserve en uitstel blijven opties; aannames en perioden expliciet.",
    revision:
      "Vraag bewijs voor extra kasstromen vóór herinvestering en kies een herzieningssignaal.",
    criteria: e.rubric.map((c) => ({
      id: c.id,
      score: 2,
      evidence: `Onderbouwing ${c.title}`,
    })),
  };
  assert.equal(eventSchema.safeParse(event).success, true);
  assert.equal(examResult(event).practicalPassed, true);
});

test("Investeren, reserveren en stoppen hebben expliciete verschillende oefenaannames", () => {
  const invest = capitalExample("allocation", "reviewell", undefined, "invest"),
    reserve = capitalExample("allocation", "reviewell"),
    stop = capitalExample("allocation", "reviewell", undefined, "stop");
  assert.equal(invest.choice, 1);
  assert.equal(invest.cash, 5000);
  assert.equal(reserve.choice, 2);
  assert.equal(stop.choice, 3);
  assert.equal(
    periodicNPV(
      stop.alternatives[0].initial,
      stop.alternatives[0].flows[0].slice(0, 2),
      10,
      "year",
      "year",
    ),
    -1000,
  );
});
