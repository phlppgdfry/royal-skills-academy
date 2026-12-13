import assert from "node:assert/strict";
import { test } from "node:test";
import {
  leadershipExample,
  leadershipSchema,
  leadershipEntityId,
  leadershipHistory,
  leadershipHistoryErrors,
  blankLeadership,
  dueDecision,
} from "../lib/leadership/journal";
import {
  emptyProgress,
  progressSchema,
  eventSchema,
  createExport,
  parseImport,
  type Progress,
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
const prepared = () => {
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
  return appendEvent(p, {
    ...eventBase("queen-q01"),
    type: "lesson-read",
    payload: {},
  });
};
function save(
  p: Progress,
  d: ReturnType<typeof leadershipExample>,
  eventId?: string,
) {
  const e = {
    ...eventBase(leadershipEntityId(d)),
    ...(eventId ? { id: eventId } : {}),
    type: "reflection-saved" as const,
    payload: { text: JSON.stringify(d) },
  };
  return { p: appendEvent(p, e), e };
}
test("Oorspronkelijk besluit en ongunstige review blijven apart naast finance/sales", () => {
  let p = prepared();
  const f = financeFixture("reviewell");
  p = appendEvent(p, {
    ...eventBase(financeEntityId(f)),
    type: "reflection-saved",
    payload: { text: JSON.stringify(f) },
  });
  const evidence = p.events.at(-1)!;
  const d = leadershipExample("decision", "reviewell");
  d.status = "ready";
  d.evidenceEventIds = [evidence.id];
  const original = save(p, d, "decision-v1");
  const review = leadershipExample("review", "reviewell", original.e.id);
  review.status = "ready";
  review.values.reviewDate = original.e.localDate;
  let done = save(original.p, review).p;
  f.scenarios[0].price = 105;
  done = appendEvent(done, {
    ...eventBase(financeEntityId(f)),
    type: "reflection-saved",
    payload: { text: JSON.stringify(f) },
  });
  assert.equal(
    JSON.parse(
      (
        done.events.find((e) => e.id === evidence.id)!.payload as {
          text: string;
        }
      ).text,
    ).scenarios[0].price,
    100,
  );

  assert.equal(progressSchema.safeParse(done).success, true);
  assert.equal(totalXP(done), 5);
  assert.deepEqual(parseImport(JSON.stringify(createExport(done))), done);
  const history = leadershipHistory(done.events, "reviewell");
  assert.equal(history.length, 2);
  assert.equal(history[0].draft.values.assumptions, d.values.assumptions);
  assert.ok(history[1].draft.values.outcome.includes("ongunstige"));
  assert.deepEqual(leadershipHistoryErrors(done.events), []);
});
test("Origineel overschrijven faalt; een nieuwe keuze of review kan wel", () => {
  const d = leadershipExample("decision", "reviewell");
  d.status = "ready";
  const first = save(prepared(), d);
  d.values.assumptions = "Achteraf veranderd";
  const changed = save(first.p, d).p;
  assert.equal(progressSchema.safeParse(changed).success, false);
  const fresh = leadershipExample("decision", "reviewell");
  fresh.values.assumptions = "Nieuwe keuze met gewijzigde aanname";
  assert.equal(progressSchema.safeParse(save(first.p, fresh).p).success, true);
});
test("Review vereist eerdere volledige versie van dezelfde venture en bewijssoort", () => {
  const d = leadershipExample("decision", "reviewell");
  const first = save(prepared(), d, "draft-v1");
  const r = leadershipExample("review", "reviewell", "draft-v1");
  r.values.reviewDate = first.e.localDate;
  assert.equal(progressSchema.safeParse(save(first.p, r).p).success, false);
  d.status = "ready";
  d.recordId = crypto.randomUUID();
  const full = save(first.p, d, "full-v1");
  r.referenceEventId = "missing";
  assert.equal(progressSchema.safeParse(save(full.p, r).p).success, false);
  r.referenceEventId = "full-v1";
  r.kind = "real";
  assert.equal(progressSchema.safeParse(save(full.p, r).p).success, false);
  r.kind = "practice";
  r.values.reviewDate = "2020-01-01";
  assert.equal(progressSchema.safeParse(save(full.p, r).p).success, false);
  r.values.reviewDate = full.e.localDate;
  assert.equal(progressSchema.safeParse(save(full.p, r).p).success, true);
});
test("Koppelingen weigeren toekomstig, onbekend en ander venturebewijs", () => {
  const d = leadershipExample("decision", "reviewell");
  d.evidenceEventIds = ["missing"];
  assert.equal(progressSchema.safeParse(save(prepared(), d).p).success, false);
  let p = prepared();
  p.ventures.push({
    id: "solrio",
    name: "SOLRIO",
    model: "",
    customerHypothesis: "",
    currentProblem: "",
    baselineMetrics: {},
  });
  const f = financeFixture("solrio");
  p = appendEvent(p, {
    ...eventBase(financeEntityId(f)),
    type: "reflection-saved",
    payload: { text: JSON.stringify(f) },
  });
  d.evidenceEventIds = [p.events.at(-1)!.id];
  assert.equal(progressSchema.safeParse(save(p, d).p).success, false);
  const future = financeFixture("reviewell");
  const futureEvent = {
    ...eventBase(financeEntityId(future)),
    occurredAt: "2099-01-01T12:00:00.000Z",
    localDate: "2099-01-01",
    type: "reflection-saved" as const,
    payload: { text: JSON.stringify(future) },
  };
  const futureState = appendEvent(prepared(), futureEvent);
  d.evidenceEventIds = [futureEvent.id];
  assert.equal(progressSchema.safeParse(save(futureState, d).p).success, false);
});
test("Concept, vijf kwalitatieve risico’s en solo-rol hebben geen schijnscore", () => {
  const d = blankLeadership("quarter", "reviewell");
  assert.equal(leadershipSchema.safeParse(d).success, true);
  d.status = "ready";
  assert.equal(leadershipSchema.safeParse(d).success, false);
  const risks = leadershipExample("premortem", "reviewell");
  risks.status = "ready";
  assert.equal(leadershipSchema.safeParse(risks).success, true);
  assert.equal(risks.risks.length, 5);
  assert.equal(risks.risks[0].likelihood, "unknown");
  assert.equal(
    leadershipSchema.safeParse({ ...risks, score: 99 }).success,
    false,
  );
  risks.risks[0].owner = "";
  assert.equal(leadershipSchema.safeParse(risks).success, false);
  const solo = leadershipExample("roles", "reviewell");
  assert.ok(solo.values.mode.includes("Solo"));
  assert.equal(leadershipSchema.safeParse(solo).success, true);
});
test("Import bewaakt versie, notitie/event en venture, tekst blijft data", () => {
  const d = leadershipExample("decision", "reviewell");
  d.values.context = "<script>globalThis.leadershipInjected=true</script>";
  const saved = save(prepared(), d).p;
  assert.equal(progressSchema.safeParse(saved).success, true);
  assert.deepEqual(parseImport(JSON.stringify(createExport(saved))), saved);
  saved.notes[0].text = JSON.stringify({ ...d, review: "Anders" });
  assert.equal(progressSchema.safeParse(saved).success, false);
  assert.equal(
    eventSchema.safeParse({
      ...eventBase(leadershipEntityId(d)),
      type: "reflection-saved",
      payload: { text: JSON.stringify({ ...d, version: 2 }) },
    }).success,
    false,
  );
  const p = save(prepared(), d).p;
  p.ventures = [];
  assert.equal(progressSchema.safeParse(p).success, false);
});
test("Reviewdatum geeft alleen lokaal een signaal bij geldige kalenderdatum", () => {
  assert.equal(dueDecision("2026-12-13", "2026-12-13"), true);
  assert.equal(dueDecision("2026-12-14", "2026-12-13"), false);
  assert.equal(dueDecision("2026-02-30", "2026-12-13"), false);
  assert.equal(dueDecision("", "2026-12-13"), false);
});
test("Leadership-examen gebruikt aparte kennis en onderbouwde zelfreview", () => {
  const e = getExam("leadership-final-exam")!;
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
      "Beperkte leerproef of eerst levering herstellen; capaciteit vier uur, betalingscontext onbekend. Oorspronkelijk besluit bewaren.",
    revision: "Eerst feiten en belangen onderzoeken; proces en uitkomst apart.",
    criteria: e.rubric.map((c) => ({
      id: c.id,
      score: 2,
      evidence: `Onderbouwing ${c.title}`,
    })),
  };
  assert.equal(eventSchema.safeParse(event).success, true);
  assert.equal(examResult(event).practicalPassed, true);
});
