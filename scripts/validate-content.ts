import assert from "node:assert/strict";
import fs from "node:fs";
import {
  academies,
  questions,
  sourceLinks,
  LESSON_ID,
  QUIZ_ID,
  SCENARIO_ID,
} from "../lib/content/catalog";
import { getLesson } from "../lib/content/lesson";
import { scenario, validScenarioPath } from "../lib/content/scenario";

const lesson = getLesson();
assert.equal(academies.length, 7);
assert.equal(new Set(academies.map((item) => item.id)).size, 7);
assert.equal(lesson.id, LESSON_ID);
assert.ok(lesson.theory.length >= 8, "Theorie uit Q01 ontbreekt.");
assert.ok(lesson.mission.markdown.length > 200, "Praktijkmissie ontbreekt.");
assert.equal(questions.length, 3);
assert.equal(new Set(questions.map((item) => item.id)).size, 3);
const original = fs.readFileSync("curriculum/queen-q01.md", "utf8");
for (const question of questions) {
  assert.ok(
    original.includes(
      `**Antwoord ${question.correctOptionId.toUpperCase()}.**`,
    ),
  );
  assert.ok(
    question.options.some((option) => option.id === question.correctOptionId),
  );
  assert.equal(
    new Set(question.options.map((option) => option.id)).size,
    question.options.length,
  );
  assert.ok(question.rationale.length > 40);
}
assert.equal(scenario.id, SCENARIO_ID);
const nodes = new Map(scenario.nodes.map((node) => [node.id, node]));
assert.equal(nodes.size, scenario.nodes.length);
assert.ok(nodes.has(scenario.initialNodeId));
for (const node of scenario.nodes) {
  assert.ok(node.terminal || node.choices.length > 0);
  for (const choice of node.choices) {
    assert.ok(nodes.has(choice.nextNodeId));
    assert.ok(choice.feedback.length > 15);
  }
}
assert.ok(
  validScenarioPath([
    { nodeId: "start", choiceId: "b" },
    { nodeId: "explore", choiceId: "recent" },
  ]),
);
assert.ok(sourceLinks.some((source) => source.id === "S04"));
console.log(
  `Content geldig: 7 academies, 1 gepubliceerde les (${LESSON_ID}), ${questions.length} vragen (${QUIZ_ID}), 1 scenario. Overige inhoud is gepland.`,
);
