import assert from "node:assert/strict";
import { test } from "node:test";
import fs from "node:fs";
import {
  registry,
  publishedLessons,
  getQuestion,
} from "../lib/content/registry";
import { validateRegistry } from "../lib/content/validate";
import { addDays, isoWeek, localDate } from "../lib/progress/calendar";
import { reviewQueue } from "../lib/progress/reviews";
import { nextAction } from "../lib/progress/next-action";
import { appendEvent, academyProgress, totalXP } from "../lib/progress/model";
import {
  createExport,
  emptyProgress,
  parseImport,
  progressSchema,
  STORAGE_KEY,
  type Progress,
  type ProgressEvent,
} from "../lib/progress/schema";
import { ProgressStore, type StoragePort } from "../lib/progress/store";

const read: ProgressEvent = {
  id: "legacy-read",
  type: "lesson-read",
  entityId: "queen-q01",
  occurredAt: "2026-03-28T15:00:00.000Z",
  localDate: "2026-03-28",
  payload: {},
};
const question = registry.concepts[0];
function review(
  id: string,
  date: string,
  correct: boolean,
  variant = 0,
): ProgressEvent {
  const q = getQuestion(question.reviewQuestionIds[variant])!;
  return {
    id,
    entityId: question.id,
    type: "review-answered",
    occurredAt: `${date}T12:00:00.000Z`,
    localDate: date,
    payload: {
      questionId: q.id,
      chosenOptionId: correct
        ? q.correctOptionId
        : q.options.find((option) => option.id !== q.correctOptionId)!.id,
      correct,
    },
  };
}
function cloneRegistry() {
  return structuredClone(registry);
}

test("De registry publiceert slechts volledige inhoud, niet het jaarplan", () => {
  assert.deepEqual(validateRegistry(registry, fs.existsSync), []);
  assert.equal(
    publishedLessons().filter((l) => l.moduleId.startsWith("queen-")).length,
    12,
  );
  assert.equal(
    publishedLessons().filter((l) => l.moduleId.startsWith("king-")).length,
    12,
  );
  assert.equal(
    registry.lessons.find((l) => l.id === "queen-q02")?.status,
    "published",
  );
});

test("Validator weigert kapotte relaties, bestanden en antwoordopties", () => {
  const data = cloneRegistry();
  data.lessons[0].contentPath = "curriculum/not-there.md";
  data.questions[0].correctOptionId = "missing";
  data.lessons[0].sourceIds.push("unknown");
  const errors = validateRegistry(data, fs.existsSync);
  assert.ok(errors.some((e) => e.includes("bestand")));
  assert.ok(errors.some((e) => e.includes("correct antwoord")));
  assert.ok(errors.some((e) => e.includes("onbekende bron")));
});

test("Validator detecteert dubbele IDs, prerequisitecycli en onbereikbare scenarionodes", () => {
  const data = cloneRegistry();
  data.lessons[0].prerequisiteIds = ["queen-q02"];
  data.questions.push(data.questions[0]);
  data.scenarios[0].nodes.push({
    id: "unreachable",
    speaker: "coach",
    text: "End",
    terminal: true,
    choices: [],
  });
  const errors = validateRegistry(data, fs.existsSync);
  assert.ok(errors.some((e) => e.includes("Dubbele IDs")));
  assert.ok(errors.some((e) => e.includes("Cyclus")));
  assert.ok(errors.some((e) => e.includes("onbereikbare")));
});

test("Kalenderdatums rond beide Brusselse klokwissels blijven dagen, geen uren", () => {
  assert.equal(localDate(new Date("2026-03-28T23:30:00Z")), "2026-03-29");
  assert.equal(localDate(new Date("2026-03-29T22:30:00Z")), "2026-03-30");
  assert.equal(addDays("2026-03-28", 1), "2026-03-29");
  assert.equal(addDays("2026-10-24", 1), "2026-10-25");
  assert.equal(localDate(new Date("2026-10-25T23:30:00Z")), "2026-10-26");
  assert.throws(() => addDays("2026-02-30", 1));
});

test("ISO-weekreviews gebruiken het weekjaar, ook rond Nieuwjaar", () => {
  assert.equal(isoWeek("2026-12-31"), "2026-W53");
  assert.equal(isoWeek("2027-01-01"), "2026-W53");
  assert.equal(isoWeek("2027-01-04"), "2027-W01");
});

test("Herhalen plant 1/3/7/14 dagen en blijft daarna op 14", () => {
  let state = appendEvent(emptyProgress(), read);
  assert.equal(reviewQueue(state, "2026-03-28")[0].isDue, false);
  const dates = [
    "2026-03-29",
    "2026-03-30",
    "2026-04-02",
    "2026-04-09",
    "2026-04-23",
  ];
  const expected = [
    "2026-03-30",
    "2026-04-02",
    "2026-04-09",
    "2026-04-23",
    "2026-05-07",
  ];
  dates.forEach((date, i) => {
    state = appendEvent(state, review(`review-${i}`, date, true));
    assert.equal(
      reviewQueue(state, date).find((card) => card.id === question.id)!.due,
      expected[i],
    );
  });
  assert.equal(totalXP(state), 5, "Herhalen verdient geen eindeloos extra XP");
});

test("Een fout antwoord komt morgen terug met een andere variant, zonder straf", () => {
  let state = appendEvent(emptyProgress(), read);
  const before = reviewQueue(state, "2026-03-29").find(
    (c) => c.id === question.id,
  )!;
  state = appendEvent(state, review("wrong", "2026-03-29", false));
  const after = reviewQueue(state, "2026-03-29").find(
    (c) => c.id === question.id,
  )!;
  assert.equal(after.due, "2026-03-30");
  assert.notEqual(after.question.id, before.question.id);
  assert.equal(after.stage, 0);
  assert.equal(totalXP(state), 5);
  assert.equal(
    progressSchema.safeParse({
      ...state,
      events: [
        ...state.events,
        {
          ...review("lie", "2026-03-30", false),
          payload: {
            ...review("lie", "2026-03-30", false).payload,
            correct: true,
          },
        },
      ],
    }).success,
    false,
  );
});

test("Een oude MP01-export wordt identiek ingelezen zonder schemawijziging", () => {
  const old = {
    app: "royal-skills-academy",
    formatVersion: 1,
    exportedAt: "2026-12-04T10:00:00.000Z",
    progress: {
      schemaVersion: 1,
      profile: {
        locale: "nl-BE",
        timezone: "Europe/Brussels",
        activeVentureId: null,
      },
      events: [read],
      notes: [],
      ventures: [],
      evidence: [],
    },
  };
  const restored = parseImport(JSON.stringify(old));
  assert.deepEqual(restored, old.progress);
  assert.equal(totalXP(restored), 5);
  assert.deepEqual(
    parseImport(JSON.stringify(createExport(restored))),
    restored,
  );
});

class MemoryStorage implements StoragePort {
  raw: string | null = null;
  getItem() {
    return this.raw;
  }
  setItem(_key: string, raw: string) {
    this.raw = raw;
  }
}
function preparedStore() {
  const storage = new MemoryStorage();
  const store = new ProgressStore();
  store.initialize(() => storage);
  store.chooseVenture("reviewell");
  return { store, storage };
}
const evidence = {
  id: "evidence-1",
  ventureId: "reviewell",
  missionId: "queen-w01-mission",
  kind: "practice" as const,
  observation: "Een fictieve koper noemt een recente gebeurtenis.",
  interpretation: "De impact is nog niet gemeten.",
  nextStep: "Een proef bespreken.",
  reviewStatus: "self-reported" as const,
  createdAt: "2026-12-05T12:00:00.000Z",
};

test("Venture kiezen overschrijft geen bestaande hypothese of onbekende baseline", () => {
  const { store } = preparedStore();
  const venture = store.getSnapshot().progress.ventures[0];
  store.saveVenture({
    ...venture,
    customerHypothesis: "Voorlopig segment",
    baselineMetrics: { omzet: null },
  });
  store.chooseVenture("reviewell");
  assert.equal(
    store.getSnapshot().progress.ventures[0].customerHypothesis,
    "Voorlopig segment",
  );
  assert.equal(
    store.getSnapshot().progress.ventures[0].baselineMetrics.omzet,
    null,
  );
});

test("Praktijkmissie wordt atomisch ingediend en maar eenmaal beloond", () => {
  const { store } = preparedStore();
  store.submitEvidence(evidence);
  store.submitEvidence({ ...evidence, id: "evidence-2", kind: "real" });
  const state = store.getSnapshot().progress;
  assert.equal(state.evidence.length, 2);
  assert.equal(totalXP(state), 50);
  const metrics = academyProgress(state, "queen");
  assert.equal(metrics.practiceEvidence, 1);
  assert.equal(metrics.realEvidence, 1);
  assert.equal(
    state.events.filter((e) => e.type === "evidence-submitted").length,
    2,
  );
  assert.throws(() =>
    store.submitEvidence({ ...evidence, id: "empty", observation: " " }),
  );
  assert.equal(store.getSnapshot().progress.evidence.length, 2);
});

test("Nieuwe events, bewijs en ventures overleven export/import zonder verdubbeling", () => {
  const { store } = preparedStore();
  store.submitEvidence(evidence);
  store.submitWeeklyReview({
    ventureId: "reviewell",
    observation: "Geobserveerd",
    decision: "Aanpassen",
    nextStep: "Nieuwe proef",
  });
  store.submitWeeklyReview({
    ventureId: "reviewell",
    observation: "Meer informatie",
    decision: "Nogmaals aanpassen",
    nextStep: "Volgende proef",
  });
  const state = store.getSnapshot().progress;
  assert.equal(totalXP(state), 60);
  assert.deepEqual(parseImport(JSON.stringify(createExport(state))), state);
});

test("Bewijs-event zonder record en weekreview met verkeerde kalenderweek falen", () => {
  const state = emptyProgress();
  const base = {
    id: "bad",
    entityId: "queen-w01-mission",
    occurredAt: "2026-12-05T12:00:00.000Z",
    localDate: "2026-12-05",
  };
  assert.equal(
    progressSchema.safeParse({
      ...state,
      events: [
        {
          ...base,
          type: "evidence-submitted",
          payload: { evidenceId: "missing" },
        },
      ],
    }).success,
    false,
  );
  assert.equal(
    progressSchema.safeParse({
      ...state,
      events: [
        {
          ...base,
          type: "weekly-review-submitted",
          payload: {
            ventureId: "x",
            week: "2020-W01",
            observation: "a",
            decision: "b",
            nextStep: "c",
          },
        },
      ],
    }).success,
    false,
  );
});

test("Externe opslagwijziging geeft onmiddellijk een veilige sessie en herstelkeuze", () => {
  const { store, storage } = preparedStore();
  const before = store.getSnapshot().progress;
  storage.setItem(STORAGE_KEY, JSON.stringify(appendEvent(before, read)));
  store.observeExternalChange(storage.raw);
  assert.equal(store.getSnapshot().status, "session");
  assert.deepEqual(store.getSnapshot().progress, before);
  store.dispatch({ ...read, id: "session-only" });
  const external = storage.raw;
  assert.equal(JSON.parse(external!).events[0].id, "legacy-read");
  assert.equal(store.reloadFromStorage(), true);
  assert.equal(store.getSnapshot().status, "ready");
  assert.equal(store.getSnapshot().progress.events[0].id, "legacy-read");
});

test("Een beschadigde externe versie kan de werkversie niet vervangen", () => {
  const { store, storage } = preparedStore();
  storage.raw = "{bad";
  store.observeExternalChange(storage.raw);
  const before = store.getSnapshot().progress;
  assert.throws(() => store.reloadFromStorage());
  assert.deepEqual(store.getSnapshot().progress, before);
  assert.equal(storage.raw, "{bad");
});

test("Vandaag kiest hervatten, daarna herhalen en daarna de weekmissie", () => {
  assert.equal(
    nextAction(emptyProgress(), "2026-03-30").label,
    "Begin met deze les",
  );
  let state: Progress = appendEvent(emptyProgress(), read);
  assert.equal(nextAction(state, "2026-03-30").label, "Ga verder met de quiz");
  state = appendEvent(state, {
    id: "pass",
    type: "quiz-submitted",
    entityId: "queen-q01-quiz",
    occurredAt: read.occurredAt,
    localDate: read.localDate,
    payload: {
      questionIds: ["queen-q01-1", "queen-q01-2", "queen-q01-3"],
      chosenOptionIds: ["b", "c", "a"],
      correctCount: 3,
      totalCount: 3,
      contentVersion: 1,
    },
  });
  assert.equal(nextAction(state, "2026-03-30").label, "Oefen het scenario");
  state = appendEvent(state, {
    id: "practice",
    type: "scenario-completed",
    entityId: "skeptical-buyer",
    occurredAt: read.occurredAt,
    localDate: read.localDate,
    payload: {
      reflection: "Eerst begrijpen",
      path: [
        { nodeId: "start", choiceId: "b" },
        { nodeId: "explore", choiceId: "recent" },
      ],
    },
  });
  assert.equal(nextAction(state, "2026-03-30").href, "/review/");
  assert.equal(nextAction(state, "2026-03-28").href, "/learn/queen-q02/");
});

test("De app laat alleen nieuwe voortgang toe die als backup terug te zetten is", () => {
  const { store } = preparedStore();
  let rejected = false;
  for (let i = 0; i < 150; i++) {
    const before = store.getSnapshot().progress;
    const saved = store.dispatch({
      id: `size-${i}`,
      entityId: `note-${i}`,
      type: "reflection-saved",
      occurredAt: "2026-12-05T12:00:00.000Z",
      localDate: "2026-12-05",
      payload: { text: "x".repeat(4000) },
    });
    if (!saved) {
      rejected = true;
      assert.deepEqual(store.getSnapshot().progress, before);
      break;
    }
  }
  assert.equal(rejected, true);
  const exported = JSON.stringify(createExport(store.getSnapshot().progress));
  assert.deepEqual(parseImport(exported), store.getSnapshot().progress);
});
