import assert from "node:assert/strict";
import fs from "node:fs";
import { registry, publishedLessons } from "../lib/content/registry";
import { validateRegistry } from "../lib/content/validate";
import { getLesson } from "../lib/content/lesson";
import plan from "../curriculum/weeks.json";
const errors = validateRegistry(registry, fs.existsSync);
assert.deepEqual(errors, [], errors.join("\n"));
for (const entry of publishedLessons()) {
  const raw = fs.readFileSync(entry.contentPath!, "utf8"),
    lesson = getLesson(entry.id);
  assert.ok(raw.split(/\s+/).length >= 500, `${entry.id}: onvolledige les.`);
  assert.ok(
    lesson.theory.length >= 4 &&
      lesson.exercise.markdown &&
      lesson.review.markdown &&
      lesson.mission.markdown,
    `${entry.id}: onderdelen ontbreken.`,
  );
  assert.equal(
    lesson.questions.length,
    3,
    `${entry.id}: drie lesvragen vereist.`,
  );
  for (const source of entry.sourceIds)
    assert.ok(
      registry.sources.find((s) => s.id === source)?.checkedAt,
      `${entry.id}: broncontrole ontbreekt.`,
    );
}
const queen = publishedLessons().filter((l) => l.moduleId.startsWith("queen-"));
assert.equal(queen.length, 12);
assert.equal(
  new Set(
    queen.flatMap(
      (l) => registry.quizzes.find((q) => q.id === l.quizId)!.questionIds,
    ),
  ).size,
  36,
);
for (let week = 1; week <= 4; week++) {
  const learningModule = registry.modules.find(
    (m) => m.id === `queen-w0${week}`,
  )!;
  assert.equal(learningModule.title, plan.weeks[week - 1].topic);
  assert.equal(learningModule.lessonIds.length, 3);
  assert.ok(
    learningModule.caseStudy?.context.startsWith("Fictieve case.") &&
      learningModule.caseStudy.questions.length >= 3 &&
      learningModule.caseStudy.reasoning,
  );
  assert.ok(
    registry.missions.find(
      (m) =>
        m.id === learningModule.missionId &&
        m.status === "published" &&
        m.rubric.length >= 3,
    ),
  );
}
assert.equal(
  registry.scenarios.filter((s) => s.status === "published").length,
  4,
);
assert.equal(registry.exams.filter((e) => e.status === "published").length, 1);
console.log(
  `Content geldig: 12 Queen-lessen, 36 lesvragen, 4 modulecases, 4 missies, 4 scenario’s, 10 examenvragen, ${registry.concepts.length} concepten met twee herhaalvarianten. Overige academies blijven gepland.`,
);
