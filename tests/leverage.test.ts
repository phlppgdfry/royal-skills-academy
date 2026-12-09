import assert from "node:assert/strict";
import { test } from "node:test";
import {
  sheets,
  blankWorkshop,
  workshopExample,
  workshopSchema,
  workshopEntityId,
  parseWorkshop,
  missingWorkshop,
  improvement,
  parseROI,
  evaluationSummary,
  dryRun,
} from "../lib/leverage/workshop";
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
import { financeFixture, financeEntityId } from "../lib/finance/draft";
import { getExam, getQuestion } from "../lib/content/registry";
import { examResult, type ExamEvent } from "../lib/progress/exam";
test("Zeven werkbladen bewaren naast finance en sales zonder extra XP", () => {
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
  const finance = financeFixture("reviewell");
  state = appendEvent(state, {
    ...eventBase(financeEntityId(finance)),
    type: "reflection-saved",
    payload: { text: JSON.stringify(finance) },
  });
  for (const sheet of sheets) {
    const d = workshopExample(sheet.id, "reviewell");
    assert.deepEqual(parseWorkshop(JSON.stringify(d)), d);
    state = appendEvent(state, {
      ...eventBase(workshopEntityId(d)),
      type: "reflection-saved",
      payload: { text: JSON.stringify(d) },
    });
  }
  assert.equal(progressSchema.safeParse(state).success, true);
  assert.equal(totalXP(state), 5);
  assert.deepEqual(parseImport(JSON.stringify(createExport(state))), state);
  const wrong = structuredClone(state);
  const note = wrong.notes.find((n) => n.entityId.startsWith("systems-lab:"))!;
  note.text = JSON.stringify({
    ...parseWorkshop(note.text),
    review: "Achteraf veranderd",
  });
  assert.equal(progressSchema.safeParse(wrong).success, false);
  state.ventures = [];
  assert.equal(progressSchema.safeParse(state).success, false);
});
test("Concept blijft mogelijk, zelfreview vereist concrete velden en tien beschreven gevallen", () => {
  const draft = blankWorkshop("sop", "reviewell");
  assert.equal(workshopSchema.safeParse(draft).success, true);
  assert.ok(missingWorkshop(draft).length);
  draft.status = "ready";
  assert.equal(workshopSchema.safeParse(draft).success, false);
  const complete = workshopExample("sop", "reviewell");
  complete.status = "ready";
  assert.equal(workshopSchema.safeParse(complete).success, true);
  const evalSet = workshopExample("evaluation", "reviewell");
  evalSet.status = "ready";
  assert.equal(workshopSchema.safeParse(evalSet).success, true);
  assert.deepEqual(evaluationSummary(evalSet.rows), {
    assessed: 0,
    passed: 0,
    critical: 0,
    total: 10,
  });
  evalSet.rows[9].expected = "";
  assert.equal(workshopSchema.safeParse(evalSet).success, false);
});
test("Evaluatie vereist resultaat bij oordeel en houdt ernstige fouten apart", () => {
  const d = workshopExample("evaluation", "reviewell");
  d.rows[0].verdict = "pass";
  assert.equal(evaluationSummary(d.rows).assessed, 0);
  assert.equal(evaluationSummary(d.rows).passed, 0);
  assert.equal(workshopSchema.safeParse(d).success, false);
  d.rows[0].result = "Passende bron en onzekerheid.";
  d.rows[1].verdict = "critical";
  d.rows[1].result = "Verzonnen contractbelofte.";
  assert.equal(workshopSchema.safeParse(d).success, true);
  assert.deepEqual(evaluationSummary(d.rows), {
    assessed: 2,
    passed: 1,
    critical: 1,
    total: 10,
  });
});
test("Onbekende en verkeerde werkbladstructuur wordt vóór import geweigerd", () => {
  const d = workshopExample("process", "reviewell");
  for (const patch of [
    { version: 2 },
    { worksheet: "unknown" },
    { values: { unexpected: "x" } },
    { rows: [] },
    { extra: "x" },
  ])
    assert.equal(
      eventSchema.safeParse({
        ...eventBase(workshopEntityId(d)),
        type: "reflection-saved",
        payload: { text: JSON.stringify({ ...d, ...patch }) },
      }).success,
      false,
    );
  d.rows[0].input = "Verstopte evaluatietekst";
  assert.equal(workshopSchema.safeParse(d).success, false);
});
test("Verbeterwaarde telt controle, herstel, onderhoud en opzet mee", () => {
  const r = workshopExample("roi", "reviewell").roi;
  assert.deepEqual(improvement(r), {
    netMinutes: -12,
    netValue: -11,
    setupValue: 60,
    payback: null,
  });
  r.volume = 100;
  const v = improvement(r);
  assert.equal(v.netMinutes, 180);
  assert.equal(v.netValue, 85);
  assert.equal(v.setupValue, 60);
  assert.ok(Math.abs(v.payback! - 60 / 85) < 1e-10);
  r.maintenanceMinutes = null;
  assert.equal(improvement(r).netMinutes, null);
  assert.equal(improvement(r).netValue, null);
  r.volume = 0;
  r.maintenanceMinutes = 0;
  assert.equal(improvement(r).payback, null);
});
test("Waarderekenen weigert ambigu getal, fractievolume en onveilige invoer", () => {
  assert.throws(() => parseROI({ volume: "1,000" }));
  assert.throws(() => parseROI({ volume: "1,5" }));
  assert.throws(() => parseROI({ volume: "1000001" }));
  assert.equal(parseROI({ beforeMinutes: "8,50" }).beforeMinutes, 8.5);
  const r = workshopExample("roi", "reviewell").roi;
  r.afterMinutes = Infinity;
  assert.equal(improvement(r).netMinutes, null);
});
test("Droge proef behandelt duplicaat, onzekere uitkomst, gedeeltelijk succes en stop afzonderlijk", () => {
  assert.ok(dryRun("duplicate").some((s) => s.includes("geen tweede concept")));
  assert.ok(
    dryRun("timeout").some((s) => s.includes("Eerst status controleren")),
  );
  assert.ok(dryRun("partial").some((s) => s.includes("ontbrekende stap")));
  assert.ok(dryRun("stop").some((s) => s.includes("Geen volgende stap")));
  assert.ok(dryRun("normal").at(-1)!.includes("Geen bericht"));
});
test("Leverage-examen houdt kennis en praktische zelfreview apart", () => {
  const e = getExam("leverage-final-exam")!;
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
      "Netto 15 minuten en 3,50 EUR per maand, opzet 60 EUR. Stop bij ernstige belofte, eerst status bij timeout.",
    revision: "Eerst handmatig observeren en foutoorzaak onderzoeken.",
    criteria: e.rubric.map((c) => ({
      id: c.id,
      score: 2,
      evidence: `Onderbouwing ${c.title}`,
    })),
  };
  assert.equal(eventSchema.safeParse(event).success, true);
  assert.equal(examResult(event).practicalPassed, true);
});
