import assert from "node:assert/strict";
import fs from "node:fs";
import { registry, publishedLessons } from "../lib/content/registry";
import { validateRegistry } from "../lib/content/validate";
import { getLesson } from "../lib/content/lesson";

const errors = validateRegistry(registry, fs.existsSync);
assert.deepEqual(errors, [], errors.join("\n"));
for (const lesson of publishedLessons()) {
  const content = fs.readFileSync(lesson.contentPath!, "utf8");
  assert.ok(
    content.trim().length > 500,
    `${lesson.id}: lege of onvolledige les.`,
  );
  assert.ok(
    content.includes("## Praktijkmissie"),
    `${lesson.id}: praktijk ontbreekt.`,
  );
}
const lesson = getLesson();
assert.ok(lesson.theory.length >= 8);
assert.ok(lesson.exercise && lesson.review && lesson.mission);
console.log(
  `Content geldig: ${registry.academies.length} academies, ${publishedLessons().length} gepubliceerde les, ${registry.concepts.length} concepten, ${registry.questions.length} vragen, ${registry.scenarios.length} gepubliceerd scenario. Geplande lessen tellen niet mee.`,
);
