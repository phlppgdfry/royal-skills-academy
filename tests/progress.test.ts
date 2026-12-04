import assert from "node:assert/strict";
import { test } from "node:test";
import { LESSON_ID, QUIZ_ID, SCENARIO_ID } from "../lib/content/catalog";
import {
  appendEvent,
  lessonStatus,
  quizPayload,
  totalXP,
} from "../lib/progress/model";
import {
  createExport,
  emptyProgress,
  orphanedIds,
  parseImport,
  progressSchema,
  STORAGE_KEY,
  type ProgressEvent,
} from "../lib/progress/schema";
import { ProgressStore, type StoragePort } from "../lib/progress/store";
import { validScenarioPath } from "../lib/content/scenario";

const base = {
  entityId: LESSON_ID,
  occurredAt: "2026-12-04T10:00:00.000Z",
  localDate: "2026-12-04",
};
const read: ProgressEvent = {
  ...base,
  id: "read-1",
  type: "lesson-read",
  payload: {},
};
const pass: ProgressEvent = {
  ...base,
  id: "quiz-1",
  entityId: QUIZ_ID,
  type: "quiz-submitted",
  payload: quizPayload(["b", "c", "a"]),
};
const practice: ProgressEvent = {
  ...base,
  id: "practice-1",
  entityId: SCENARIO_ID,
  type: "scenario-completed",
  payload: {
    reflection: "Eerst recent gedrag onderzoeken.",
    path: [
      { nodeId: "start", choiceId: "b" },
      { nodeId: "explore", choiceId: "recent" },
    ],
  },
};

class MemoryStorage implements StoragePort {
  raw: string | null = null;
  writes = 0;
  fail = false;
  getItem(key: string) {
    assert.equal(key, STORAGE_KEY);
    return this.raw;
  }
  setItem(key: string, value: string) {
    assert.equal(key, STORAGE_KEY);
    if (this.fail) throw new Error("QuotaExceededError");
    this.raw = value;
    this.writes++;
  }
}

test("Een bezoek en lege voortgang leveren geen XP of meting op", () => {
  assert.equal(totalXP(emptyProgress()), 0);
  assert.equal(lessonStatus(emptyProgress()).latestScore, null);
});

test("Lezen en meerdere quiz/scenariopogingen verdienen unieke beloningen", () => {
  let state = appendEvent(emptyProgress(), read);
  state = appendEvent(state, { ...read, id: "read-2" });
  assert.equal(state.events.length, 1);
  state = appendEvent(state, pass);
  state = appendEvent(state, { ...pass, id: "quiz-2", awardKey: "anything" });
  state = appendEvent(state, practice);
  state = appendEvent(state, { ...practice, id: "practice-2" });
  assert.equal(totalXP(state), 40);
  assert.equal(lessonStatus(state).attempts, 2);
  assert.equal(state.notes.length, 1);
});

test("Een onvoldoende poging telt wel als poging, niet als geslaagd", () => {
  const state = appendEvent(emptyProgress(), {
    ...pass,
    payload: quizPayload(["b", "a", "a"]),
  });
  assert.equal(totalXP(state), 0);
  assert.equal(lessonStatus(state).latestScore, "2/3");
  assert.equal(lessonStatus(state).quizPassed, false);
  assert.throws(() => quizPayload(["b"]));
});

test("Export/import bewaart de betekenis en verdubbelt geen XP", () => {
  const original = appendEvent(
    appendEvent(appendEvent(emptyProgress(), read), pass),
    practice,
  );
  const restored = parseImport(JSON.stringify(createExport(original)));
  assert.deepEqual(restored, original);
  assert.equal(totalXP(restored), 40);
});

test("Een vervalste score of onvolledig scenariopad wordt afgewezen", () => {
  const bad = {
    ...pass,
    payload: { ...quizPayload(["a", "a", "a"]), correctCount: 3 },
  };
  assert.equal(
    progressSchema.safeParse({ ...emptyProgress(), events: [bad] }).success,
    false,
  );
  assert.equal(validScenarioPath([{ nodeId: "start", choiceId: "b" }]), false);
  assert.equal(
    progressSchema.safeParse({
      ...emptyProgress(),
      events: [{ ...practice, payload: { ...practice.payload, path: [] } }],
    }).success,
    false,
  );
});

test("Ongeldige JSON, future versions, dubbele IDs en te grote imports falen", () => {
  assert.throws(() => parseImport("<script>bad</script>"));
  assert.throws(() =>
    parseImport(
      JSON.stringify({ ...createExport(emptyProgress()), formatVersion: 2 }),
    ),
  );
  assert.throws(() =>
    parseImport(
      JSON.stringify(
        createExport({ ...emptyProgress(), events: [read, read] }),
      ),
    ),
  );
  assert.throws(() => parseImport("é".repeat(500001)), /1 MB/);
});

test("Oude onbekende content blijft bewaard maar verdient hier geen XP", () => {
  const old = {
    ...read,
    entityId: "queen-q99",
    awardKey: "quiz-pass:queen-q01-quiz",
  };
  const restored = parseImport(
    JSON.stringify(createExport({ ...emptyProgress(), events: [old] })),
  );
  assert.deepEqual(orphanedIds(restored), ["queen-q99"]);
  assert.equal(totalXP(restored), 0);
});

test("Vrije tekst blijft tekst en kent een lengtebegrenzing", () => {
  const reflection: ProgressEvent = {
    ...base,
    id: "reflection-1",
    type: "reflection-saved",
    payload: { text: "<script>alert('x')</script>" },
  };
  const data = appendEvent(emptyProgress(), reflection);
  assert.equal(
    parseImport(JSON.stringify(createExport(data))).notes[0].text,
    reflection.payload.text,
  );
  assert.equal(
    progressSchema.safeParse({
      ...data,
      notes: [{ ...data.notes[0], text: "x".repeat(4001) }],
    }).success,
    false,
  );
});

test("Hydration schrijft niets voordat data geladen is, en herlaadt bestaande resultaten", () => {
  const storage = new MemoryStorage();
  storage.raw = JSON.stringify(appendEvent(emptyProgress(), pass));
  const store = new ProgressStore();
  assert.equal(store.dispatch(read), false);
  assert.equal(storage.writes, 0);
  store.initialize(() => storage);
  assert.equal(store.getSnapshot().status, "ready");
  assert.equal(totalXP(store.getSnapshot().progress), 15);
  assert.equal(storage.writes, 0);
  store.dispatch(read);
  const reloaded = new ProgressStore();
  reloaded.initialize(() => storage);
  assert.equal(totalXP(reloaded.getSnapshot().progress), 20);
});

test("Corrupte opslag wordt niet stil gewist of overschreven", () => {
  const storage = new MemoryStorage();
  storage.raw = "{invalid";
  const store = new ProgressStore();
  store.initialize(() => storage);
  assert.equal(store.getSnapshot().status, "blocked");
  assert.equal(store.dispatch(read), false);
  assert.equal(storage.raw, "{invalid");
  assert.equal(storage.writes, 0);
  store.temporarySession();
  store.dispatch(read);
  assert.equal(totalXP(store.getSnapshot().progress), 5);
  assert.equal(storage.raw, "{invalid");
});

test("Quota-/toegangsfout houdt nieuwe invoer in geheugen met duidelijke sessiestatus", () => {
  const storage = new MemoryStorage();
  const store = new ProgressStore();
  store.initialize(() => storage);
  storage.fail = true;
  store.dispatch(practice);
  assert.equal(store.getSnapshot().status, "session");
  assert.equal(
    store.getSnapshot().progress.notes[0].text,
    practice.payload.reflection,
  );
  assert.equal(storage.raw, null);
  const blocked = new ProgressStore();
  blocked.initialize(() => {
    throw new Error("SecurityError");
  });
  assert.equal(blocked.getSnapshot().status, "session");
});

test("Vervangingsimport is gevalideerd en laat oude data staan bij schrijffout", () => {
  const storage = new MemoryStorage();
  const store = new ProgressStore();
  store.initialize(() => storage);
  store.dispatch(read);
  const before = storage.raw;
  storage.fail = true;
  assert.throws(
    () => store.replace(appendEvent(emptyProgress(), pass)),
    /niet vervangen/,
  );
  assert.equal(storage.raw, before);
  assert.equal(totalXP(store.getSnapshot().progress), 5);
  storage.fail = false;
  store.replace(appendEvent(emptyProgress(), practice));
  assert.equal(totalXP(store.getSnapshot().progress), 20);
});

test("Een wijziging uit een ander tabblad wordt niet overschreven", () => {
  const storage = new MemoryStorage();
  const one = new ProgressStore();
  const two = new ProgressStore();
  one.initialize(() => storage);
  two.initialize(() => storage);
  one.dispatch(read);
  const first = storage.raw;
  two.dispatch(pass);
  assert.equal(storage.raw, first);
  assert.equal(two.getSnapshot().status, "session");
  assert.equal(totalXP(two.getSnapshot().progress), 15);
});
