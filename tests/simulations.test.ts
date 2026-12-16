import assert from "node:assert/strict";
import { test } from "node:test";
import {
  scenarios,
  scenarioRubric,
  type ScenarioEntry,
  type ScenarioStep,
} from "../lib/content/scenario-catalog";
import {
  scenarioGraphErrors,
  validScenarioPath,
} from "../lib/content/scenario";
import { registry } from "../lib/content/registry";
import { recommend } from "../lib/guidance/recommend";
import { guidanceSchema, guidanceId } from "../lib/guidance/notes";
import {
  emptyProgress,
  eventSchema,
  progressSchema,
  createExport,
  parseImport,
  type ProgressEvent,
} from "../lib/progress/schema";
import { appendEvent, eventBase, totalXP } from "../lib/progress/model";
import { isoWeek } from "../lib/progress/calendar";
function paths(
  s: ScenarioEntry,
  nodeId = s.initialNodeId,
  path: ScenarioStep[] = [],
): ScenarioStep[][] {
  const node = s.nodes.find((n) => n.id === nodeId)!;
  return node.terminal
    ? [path]
    : node.choices.flatMap((c) =>
        paths(s, c.nextNodeId, [...path, { nodeId, choiceId: c.id }]),
      );
}
function attempt(s: ScenarioEntry): ProgressEvent {
  return {
    ...eventBase(s.id),
    type: "scenario-completed",
    payload: {
      path: paths(s)[0],
      reflection: "Ik onderscheid informatie, aanname en vervolg.",
      practice: {
        ventureId: "reviewell",
        preparation: "Ik onderzoek eerst recent gedrag en ontbrekend bewijs.",
        reviewMode: "self-review",
        criteria: scenarioRubric(s).map((c) => ({
          id: c.id,
          score: 0,
          evidence: "Dit moet nog worden onderzocht: " + c.title,
        })),
      },
    },
  };
}
const venture = {
  id: "reviewell",
  name: "Reviewell",
  model: "",
  customerHypothesis: "",
  currentProblem: "",
  baselineMetrics: {},
};
test("Veertien unieke cases hebben de afgesproken domeinverdeling en alle paden eindigen", () => {
  assert.equal(scenarios.length, 14);
  assert.equal(new Set(scenarios.map((s) => s.id)).size, 14);
  const count: Record<string, number> = {};
  let branches = 0;
  for (const s of scenarios) {
    count[s.domain] = (count[s.domain] ?? 0) + 1;
    assert.deepEqual(scenarioGraphErrors(s), []);
    for (const path of paths(s)) {
      branches++;
      assert.equal(validScenarioPath(path, s.id), true);
      assert.equal(validScenarioPath(path.slice(0, -1), s.id), false);
      const wrong = structuredClone(path);
      wrong[0].choiceId = "missing";
      assert.equal(validScenarioPath(wrong, s.id), false);
      assert.equal(validScenarioPath([...path, path[0]], s.id), false);
    }
  }
  assert.deepEqual(count, {
    queen: 4,
    king: 3,
    emperor: 3,
    financial: 2,
    leadership: 1,
    capital: 1,
  });
  assert.ok(branches >= 40);
});
test("Engine weigert dubbele keuzen, onbereikbare nodes, ontbrekend einde en cycli", () => {
  const s = structuredClone(scenarios[4]);
  s.nodes[0].choices.push(s.nodes[0].choices[0]);
  assert.ok(scenarioGraphErrors(s).some((e) => e.includes("Dubbele keuze")));
  s.nodes[0].choices[0].nextNodeId = "start";
  assert.ok(scenarioGraphErrors(s).some((e) => e.includes("Cyclus")));
  const t = structuredClone(scenarios[4]);
  t.nodes.push({ ...t.nodes.at(-1)!, id: "unused" });
  assert.ok(scenarioGraphErrors(t).some((e) => e.includes("onbereikbare")));
  const u = structuredClone(scenarios[4]);
  u.nodes.at(-1)!.terminal = false;
  assert.ok(scenarioGraphErrors(u).length > 0);
  assert.equal(validScenarioPath([], "missing"), false);
});
test("Uitgebreide pogingen bewaren voorbereiding, pad en nul-zelfscores zonder replay-XP", () => {
  let p = emptyProgress();
  p.ventures = [venture];
  p = appendEvent(p, {
    ...eventBase("queen-q01"),
    type: "lesson-read",
    payload: {},
  });
  for (const s of scenarios) {
    p = appendEvent(p, attempt(s));
    p = appendEvent(p, attempt(s));
  }
  assert.equal(totalXP(p), 5 + 14 * 20);
  assert.equal(progressSchema.safeParse(p).success, true);
  assert.deepEqual(parseImport(JSON.stringify(createExport(p))), p);
  const e = attempt(scenarios[4]);
  assert.equal(eventSchema.safeParse(e).success, true);
  if (e.type !== "scenario-completed") throw Error();
  e.payload.practice!.criteria[1].id = "evidence";
  assert.equal(eventSchema.safeParse(e).success, false);
});
test("Onbekende venture, valse rubric, lege voorbereiding en niet-geheel cijfer falen vóór import", () => {
  const e = attempt(scenarios[4]);
  if (e.type !== "scenario-completed") throw Error();
  const p = appendEvent(emptyProgress(), e);
  assert.equal(progressSchema.safeParse(p).success, false);
  e.payload.practice!.preparation = " ";
  assert.equal(eventSchema.safeParse(e).success, false);
  e.payload.practice!.preparation = "Eigen vraag";
  e.payload.practice!.criteria[0].score = 2.5;
  assert.equal(eventSchema.safeParse(e).success, false);
});
test("Eerdere salespoging zonder nieuwe velden blijft geldig en behoudt XP", () => {
  const s = scenarios[0];
  const e: ProgressEvent = {
    ...eventBase(s.id),
    type: "scenario-completed",
    payload: {
      path: [
        { nodeId: "start", choiceId: "b" },
        { nodeId: "explore", choiceId: "recent" },
      ],
      reflection: "Oorspronkelijke MP01-reflectie",
    },
  };
  const p = appendEvent(emptyProgress(), e);
  assert.deepEqual(parseImport(JSON.stringify(createExport(p))), p);
  assert.equal(totalXP(p), 20);
});
test("Mentor verwijst alleen naar beschikbare content en verzint geen bedrijfsoordeel", () => {
  for (const domain of [
    "queen",
    "king",
    "emperor",
    "financial",
    "leverage",
    "leadership",
    "capital",
  ])
    for (const need of ["understand", "practice", "evidence"]) {
      const r = recommend(domain, need);
      assert.equal(r.available, true);
      assert.ok(r.href.startsWith("/"));
    }
  const missing = structuredClone(registry);
  missing.lessons = missing.lessons.filter((l) => l.id !== "king-k06");
  assert.equal(recommend("king", "understand", missing).available, false);
  assert.equal(recommend("king", "understand", missing).href, "/academies/");
  missing.scenarios = [];
  assert.equal(recommend("queen", "practice", missing).href, "/worksheets/");
  assert.equal(recommend("unknown", "practice").available, false);
});
test("Reflectie en bevestigde weekbrief bewaren strikt naast oude data, zonder XP", () => {
  let p = emptyProgress();
  p.ventures = [venture];
  const base = eventBase("unused");
  const m = guidanceSchema.parse({
    version: 1,
    recordId: crypto.randomUUID(),
    ventureId: "reviewell",
    mode: "mentor",
    domain: "emperor",
    need: "evidence",
    goal: "Een probleem toetsen",
    observation: "Nog niets uitgevoerd",
    uncertainty: "Toegang ontbreekt",
    nextStep: "Een fictieve proef voorbereiden",
  });
  const w = guidanceSchema.parse({
    version: 1,
    recordId: crypto.randomUUID(),
    ventureId: "reviewell",
    mode: "weekbrief",
    week: isoWeek(base.localDate),
    kind: "practice",
    learned: "Verschil feit en aanname",
    did: "Fictieve oefening",
    observed: "Geen echt klantbewijs",
    decision: "Pauzeren",
    nextStep: "Voorbereiden",
    confirmed: true,
  });
  for (const d of [m, w])
    p = appendEvent(p, {
      ...base,
      id: crypto.randomUUID(),
      entityId: guidanceId(d),
      type: "reflection-saved",
      payload: { text: JSON.stringify(d) },
    });
  assert.equal(progressSchema.safeParse(p).success, true);
  assert.equal(totalXP(p), 0);
  assert.deepEqual(parseImport(JSON.stringify(createExport(p))), p);
  const wrong = structuredClone(p);
  wrong.notes[0].text = JSON.stringify({ ...m, goal: "Gewijzigd" });
  assert.equal(progressSchema.safeParse(wrong).success, false);
  assert.equal(
    guidanceSchema.safeParse({ ...w, confirmed: false }).success,
    false,
  );
  assert.equal(guidanceSchema.safeParse({ ...m, version: 2 }).success, false);
  assert.equal(
    guidanceSchema.safeParse({ ...m, command: "execute" }).success,
    false,
  );
  const mismatch = appendEvent(p, {
    ...base,
    id: crypto.randomUUID(),
    entityId: guidanceId(w),
    type: "reflection-saved",
    payload: { text: JSON.stringify({ ...w, week: "2020-W01" }) },
  });
  assert.equal(progressSchema.safeParse(mismatch).success, false);
});
