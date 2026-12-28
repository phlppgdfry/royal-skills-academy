import test from "node:test";
import assert from "node:assert/strict";
import { ProgressStore } from "../lib/progress/store";
import { createExport, emptyProgress, parseImport, progressSchema } from "../lib/progress/schema";
import { compatibleDraft, restorableWorksheet } from "../lib/progress/drafts";
import { blankLeadership, leadershipSchema } from "../lib/leadership/journal";
import { eventBase, quizPayload, totalXP } from "../lib/progress/model";
import { QUIZ_ID } from "../lib/content/catalog";
import { validPartialScenarioPath, getScenario } from "../lib/content/scenario";

function memory() {
  let raw: string | null = null;
  return { getItem: () => raw, setItem: (_: string, value: string) => { raw = value; } };
}
test("Unfinished quiz and private text survive reload and backup without scoring or XP", () => {
  const storage = memory(), store = new ProgressStore();
  store.initialize(() => storage);
  store.saveDraft("quiz:queen-q01-quiz", "answers", ["b"]);
  store.saveDraft("reflection:queen-q01", "text", '<script>alert("private")</script>');
  const restored = new ProgressStore(); restored.initialize(() => storage);
  const p = restored.getSnapshot().progress;
  assert.equal(p.events.length, 0); assert.equal(p.notes.length, 0); assert.equal(totalXP(p), 0);
  assert.deepEqual(parseImport(JSON.stringify(createExport(p))), p);
  assert.equal(JSON.parse(p.drafts![1].values.text), '<script>alert("private")</script>');
});
test("Venture, worksheet, mission and capstone contexts never overwrite each other", () => {
  const store = new ProgressStore(); store.initialize(memory);
  for (const scope of ["capstone:one:1", "capstone:one:2", "capstone:two:1", "finance:one", "weekreview:one:2026-W52"])
    assert.ok(store.saveDraft(scope, "text", scope));
  assert.equal(store.getSnapshot().progress.drafts!.length, 5);
  assert.ok(store.clearDraft("capstone:one:1"));
  assert.equal(store.getSnapshot().progress.drafts!.length, 4);
  assert.equal(JSON.parse(store.getSnapshot().progress.drafts![0].values.text), "capstone:one:2");
});
test("Clearing drafts preserves submitted results and removes the optional field for old backups", () => {
  const store = new ProgressStore(); store.initialize(memory);
  store.chooseVenture("Reviewell");
  store.dispatch({ ...eventBase(QUIZ_ID), type: "quiz-submitted", payload: quizPayload(["b", "c", "a"]) });
  assert.ok(totalXP(store.getSnapshot().progress) > 0);
  const original = store.getSnapshot().progress;
  store.saveDraft("venture:reviewell", "form", { name: "unfinished" });
  store.clearDraft();
  assert.deepEqual(store.getSnapshot().progress, original);
  assert.deepEqual(parseImport(JSON.stringify(createExport(emptyProgress()))), emptyProgress());
});
test("Submitting a knowledge retry preserves an unfinished practical response in the same exam", () => {
  const store = new ProgressStore(); store.initialize(memory);
  store.saveDraft("exam:queen-final-exam", "answers", ["a", "b"]);
  store.saveDraft("exam:queen-final-exam", "retry", true);
  store.saveDraft("exam:queen-final-exam", "response", "Unfinished practice text");
  store.clearDraft("exam:queen-final-exam", ["answers", "retry"]);
  const restored = parseImport(JSON.stringify(createExport(store.getSnapshot().progress)));
  assert.deepEqual(restored.drafts![0].values, { response: JSON.stringify("Unfinished practice text") });
  assert.equal(restored.events.length, 0);
});
test("Quota failures keep the entire draft in session and in the recovery export", () => {
  const store = new ProgressStore(); store.initialize(() => ({ getItem: () => null, setItem: () => { throw Error("quota"); } }));
  assert.ok(store.saveDraft("arena", "path", ["observe"]));
  assert.equal(store.getSnapshot().status, "session");
  const p = parseImport(JSON.stringify(createExport(store.getSnapshot().progress)));
  assert.deepEqual(JSON.parse(p.drafts![0].values.path), ["observe"]);
});
test("A second tab cannot silently overwrite a first tab's unfinished work", () => {
  const storage = memory(), first = new ProgressStore(), second = new ProgressStore();
  first.initialize(() => storage); second.initialize(() => storage);
  first.saveDraft("mentor", "goal", "first");
  const persisted = storage.getItem();
  second.saveDraft("mentor", "goal", "second");
  assert.equal(storage.getItem(), persisted); assert.equal(second.getSnapshot().status, "session");
  assert.equal(JSON.parse(second.getSnapshot().progress.drafts![0].values.goal), "second");
});
test("Malformed, duplicate, deeply nested and prototype-shaped drafts are rejected before replacement", () => {
  const storage = memory(), store = new ProgressStore(); store.initialize(() => storage);
  store.saveDraft("mentor", "goal", "safe"); const raw = storage.getItem();
  const d = store.getSnapshot().progress.drafts![0];
  assert.equal(progressSchema.safeParse({ ...emptyProgress(), drafts: [d, d] }).success, false);
  assert.throws(() => store.saveDraft("mentor", "goal", JSON.parse('{"__proto__":{"polluted":true}}')));
  assert.throws(() => store.saveDraft("mentor", "goal", { x: { x: { x: { x: { x: { x: { x: { x: { x: 1 } } } } } } } } }));
  assert.equal(storage.getItem(), raw);
  assert.equal(progressSchema.safeParse({ ...emptyProgress(), drafts: [{ ...d, values: { goal: "not-json" } }] }).success, false);
});
test("Shape-safe restoration rejects incompatible UI values while retaining raw data", () => {
  assert.equal(compatibleDraft(["", "", ""], ["one"]), false);
  assert.equal(compatibleDraft([], [{ nodeId: "bad" }]), false);
  assert.equal(compatibleDraft({}, { price: "12,5" }), true);
  assert.equal(compatibleDraft([{ score: 0, evidence: "" }], [{ score: "four", evidence: "x" }]), false);
});
test("Partial scenario recovery follows real edges and rejects jumps, foreign choices and replay", () => {
  const scenario = getScenario("skeptical-buyer")!;
  assert.ok(validPartialScenarioPath([], scenario.id));
  const node = scenario.nodes.find(n => n.id === scenario.initialNodeId)!;
  const path = [{ nodeId: node.id, choiceId: node.choices[0].id }];
  assert.ok(validPartialScenarioPath(path, scenario.id));
  assert.equal(validPartialScenarioPath([{ nodeId: "foreign", choiceId: "x" }], scenario.id), false);
  assert.equal(validPartialScenarioPath([...path, ...path], scenario.id), false);
});
test("An unfinished Leadership review is recoverable before a decision reference exists, yet cannot be submitted", () => {
  const draft = blankLeadership("review", "reviewell");
  draft.values = { ...draft.values, ...Object.fromEntries(Object.keys(draft.values).map(key => [key, "Unfinished review"])) };
  assert.equal(leadershipSchema.safeParse(draft).success, false);
  assert.ok(restorableWorksheet(blankLeadership("review", "reviewell"), draft));
  assert.equal(restorableWorksheet(blankLeadership("review", "another"), draft), false);
  assert.equal(restorableWorksheet(blankLeadership("decision", "reviewell"), draft), false);
});
