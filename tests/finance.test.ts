import assert from "node:assert/strict";
import { test } from "node:test";
import fixtures from "../examples/finance-fixtures.json";
import {
  contribution,
  breakEven,
  runway,
  cac,
  payback,
  npv,
  margins,
  parseDecimal,
  parseCount,
  cashPlan,
  periodValid,
  scenarioResult,
  moneySum,
  ltvScenario,
} from "../lib/finance/math";
import {
  financeFixture,
  financeFields,
  financeFromFields,
  financeEntityId,
  financeDraftSchema,
} from "../lib/finance/draft";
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
} from "../lib/progress/schema";
import { fictionalDraft, marketingEntityId } from "../lib/marketing/drafts";
import { productFixture, productEntityId } from "../lib/product/drafts";
import { getExam, getQuestion } from "../lib/content/registry";
import { examResult, type ExamEvent } from "../lib/progress/exam";
for (const f of fixtures.fixtures)
  test(`Financiële referentie: ${f.id}`, () => {
    const i = f.input;
    let actual: unknown;
    switch (f.calculator) {
      case "contribution":
        actual = contribution(i.price!, i.variableCost!);
        break;
      case "breakEven":
        actual = breakEven(i.fixedCosts!, i.price!, i.variableCost!);
        break;
      case "runway":
        actual = runway(i.cash!, i.netBurnPerMonth!);
        break;
      case "cac":
        actual = cac(i.acquisitionSpend!, i.newCustomers!);
        break;
      case "payback":
        actual = payback(i.cac!, i.monthlyContributionPerCustomer!);
        break;
      case "npv":
        actual = npv(i.initialInvestment!, i.ratePerPeriod!, i.cashflows!);
        break;
      default:
        throw Error(`Ongeteste fixture ${f.id}`);
    }
    const compare = (a: unknown, e: unknown) => {
      if (typeof e === "number") {
        assert.equal(typeof a, "number");
        assert.ok(Number.isFinite(a));
        assert.ok(
          Math.abs((a as number) - e) <= fixtures.tolerance,
          `${a} versus ${e}`,
        );
      } else if (e === null) assert.equal(a, null);
      else
        for (const [k, v] of Object.entries(e as object))
          compare((a as Record<string, unknown>)[k], v);
    };
    compare(actual, f.expected);
  });
test("Onafhankelijke kostendekking en centen voorkomen afrondingsfouten", () => {
  // 50 producten x EUR 60 = 3000, minder dan 3001; 51 x 60 = 3060, genoeg.
  const fixed = 3001;
  assert.ok(50 * 60 < fixed);
  assert.ok(51 * 60 >= fixed);
  assert.equal(breakEven(3001, 100, 40), 51);
  assert.equal(breakEven(0.09, 0.07, 0.04), 3);
  assert.equal(moneySum([0.1, 0.2]), 0.3);
  assert.deepEqual(margins(5000, 1500, 2000), {
    grossProfit: 3500,
    grossRatio: 0.7,
    contribution: 3000,
    contributionRatio: 0.6,
  });
});
test("Onbekenden, nul en verlies krijgen geen oneindige of verzonnen uitkomst", () => {
  assert.deepEqual(contribution(null, 40), { amount: null, ratio: null });
  assert.deepEqual(contribution(0, 40), { amount: -40, ratio: null });
  assert.equal(breakEven(0, 30, 40), null);
  assert.equal(runway(100, -10), null);
  assert.equal(runway(0, 10), 0);
  assert.equal(cac(100, null), null);
  assert.equal(cac(0, 5), 0);
  assert.equal(payback(200, 0), null);
  assert.equal(payback(200, -50), null);
  assert.ok(Math.abs(payback(cac(100, 3), 50)! - 2 / 3) < 1e-12);
  assert.equal(ltvScenario(50, null), null);
  assert.equal(ltvScenario(50, 8), 400);
  assert.equal(npv(100, 0, [null]), null);
  assert.equal(npv(100, Infinity, [200]), null);
  assert.equal(contribution(NaN, 1).amount, null);
  assert.equal(runway(30000, 5000, "month", "week"), null);
  assert.equal(cac(1200, 6, "month", "year"), null);
});
test("Nederlandse getallen zijn ondubbelzinnig en begrensd", () => {
  assert.equal(parseDecimal("1234,56"), 1234.56);
  assert.equal(parseDecimal("1234.56"), 1234.56);
  assert.equal(parseDecimal(""), null);
  assert.equal(parseDecimal("0"), 0);
  assert.equal(parseDecimal("-12,50", true), -12.5);
  for (const raw of [
    "1,000",
    "1.000",
    "1 000",
    "1e3",
    "NaN",
    "Infinity",
    "-1",
    "1,2.3",
    "01",
    "1000000001",
  ])
    assert.throws(() => parseDecimal(raw));
  assert.equal(parseCount(""), null);
  assert.equal(parseCount("0"), 0);
  for (const raw of ["1,5", "-1", "1e2", "1000001"])
    assert.throws(() => parseCount(raw));
});
test("Kasplan heeft 13 doorlopende weken met onbekenden en zichtbare tekorten", () => {
  const d = financeFixture("reviewell"),
    rows = cashPlan(d.cashOpening, d.weeks);
  assert.equal(rows.length, 13);
  assert.equal(rows[0].closing, 4500);
  assert.equal(rows[1].closing, 3000);
  assert.equal(rows[12].closing, 4100);
  d.weeks[1].receipts = null;
  const unknown = cashPlan(d.cashOpening, d.weeks);
  assert.equal(unknown[1].closing, null);
  assert.equal(unknown[2].net, 100);
  assert.equal(unknown[12].closing, null);
  assert.equal(cashPlan(100, [{ receipts: 0, payments: 150 }])[0].closing, -50);
});
test("Scenario’s gebruiken dezelfde geld- en periodedefinities", () => {
  const d = financeFixture("reviewell");
  assert.deepEqual(
    d.scenarios.map((s) => scenarioResult(s, d.period, d.start, d.end).profit),
    [0, 1500, -1700],
  );
  const r = scenarioResult(d.scenarios[0], d.period, d.start, d.end);
  assert.equal(r.burn, 5000);
  assert.equal(r.runway, 6);
  assert.equal(r.payback, 4);
  assert.equal(periodValid("month", "2026-02-01", "2026-02-28"), true);
  assert.equal(periodValid("month", "2026-02-01", "2026-03-01"), false);
  assert.equal(periodValid("week", "2026-10-05", "2026-10-11"), true);
  assert.equal(periodValid("year", "2026-01-01", "2026-12-31"), true);
  assert.equal(
    scenarioResult(d.scenarios[0], "week", d.start, d.end).profit,
    null,
  );
  d.scenarios[0].units = 1e6;
  d.scenarios[0].price = 1e9;
  assert.equal(
    scenarioResult(d.scenarios[0], d.period, d.start, d.end).revenue,
    null,
  );
});
test("Rekenblad overleeft export/import naast Queen- en Product-voortgang zonder lab-XP", () => {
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
  const marketing = fictionalDraft("positioning", "reviewell");
  state = appendEvent(state, {
    ...eventBase(marketingEntityId(marketing)),
    type: "reflection-saved",
    payload: { text: JSON.stringify(marketing) },
  });
  const product = productFixture("problem", "reviewell");
  state = appendEvent(state, {
    ...eventBase(productEntityId(product)),
    type: "reflection-saved",
    payload: { text: JSON.stringify(product) },
  });
  const d = financeFixture("reviewell");
  assert.deepEqual(
    financeFromFields(d.ventureId, d.recordId, d.kind, financeFields(d)),
    d,
  );
  state = appendEvent(state, {
    ...eventBase(financeEntityId(d)),
    type: "reflection-saved",
    payload: { text: JSON.stringify(d) },
  });
  assert.equal(progressSchema.safeParse(state).success, true);
  assert.equal(totalXP(state), 5);
  assert.deepEqual(parseImport(JSON.stringify(createExport(state))), state);
  const wrong = structuredClone(state);
  wrong.notes.find((n) => n.entityId.startsWith("finance-lab:"))!.text =
    JSON.stringify({ ...d, review: "Anders" });
  assert.equal(progressSchema.safeParse(wrong).success, false);
  state.ventures = [];
  assert.equal(progressSchema.safeParse(state).success, false);
});
test("Onveilige of onbekende finance payloads worden geweigerd", () => {
  const d = financeFixture("reviewell");
  for (const patch of [
    { version: 2 },
    { currency: "USD" },
    { extra: "unknown" },
    { scenarios: [] },
    { cashOpening: Infinity },
    { cashOpening: 0.001 },
  ]) {
    assert.equal(
      financeDraftSchema.safeParse({ ...d, ...patch }).success,
      false,
    );
    assert.equal(
      eventSchema.safeParse({
        ...eventBase(financeEntityId(d)),
        type: "reflection-saved",
        payload: {
          text:
            patch.cashOpening === Infinity
              ? JSON.stringify({ ...d, cashOpening: 123456789 }).replace(
                  '"cashOpening":123456789',
                  '"cashOpening":1e999',
                )
              : JSON.stringify({ ...d, ...patch }),
        },
      }).success,
      false,
    );
  }
  const fields = financeFields(d);
  fields["scenarios.0.price"] = "1,000";
  assert.throws(() =>
    financeFromFields(d.ventureId, d.recordId, d.kind, fields),
  );
});
test("Financial-examen houdt kennisscore en onderbouwde zelfreview apart", () => {
  const exam = getExam("financial-final-exam")!;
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
    response:
      "Winst 1200, kasmutatie −2300, eindkas 1700; inning van 3500 nog onzeker.",
    revision: "Kasweekplan maken vóór een nieuwe uitgave.",
    criteria: exam.rubric.map((c) => ({
      id: c.id,
      score: 2,
      evidence: `Onderbouwing voor ${c.title}`,
    })),
  };
  assert.equal(eventSchema.safeParse(event).success, true);
  assert.equal(examResult(event).practicalPassed, true);
});
