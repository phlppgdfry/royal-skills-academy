import vault from "../curriculum/knowledge-vault.json";
import cases from "../curriculum/integrated-cases.json";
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
for (const academyId of [
  "queen",
  "king",
  "emperor",
  "financial",
  "leverage",
  "leadership",
  "capital",
]) {
  const entries = publishedLessons().filter((l) =>
    registry.modules.some(
      (m) => m.id === l.moduleId && m.academyId === academyId,
    ),
  );
  assert.equal(
    entries.length,
    ["leadership", "capital"].includes(academyId)
      ? 24
      : ["financial", "leverage"].includes(academyId)
        ? 18
        : academyId === "emperor"
          ? 15
          : 12,
  );
  assert.equal(
    new Set(
      entries.flatMap(
        (l) => registry.quizzes.find((q) => q.id === l.quizId)!.questionIds,
      ),
    ).size,
    ["leadership", "capital"].includes(academyId)
      ? 72
      : ["financial", "leverage"].includes(academyId)
        ? 54
        : academyId === "emperor"
          ? 45
          : 36,
  );
  const modules = registry.modules.filter(
    (m) => m.academyId === academyId && m.status === "published",
  );
  assert.equal(
    modules.length,
    ["leadership", "capital"].includes(academyId)
      ? 8
      : ["financial", "leverage"].includes(academyId)
        ? 6
        : academyId === "emperor"
          ? 5
          : 4,
  );
  for (const learningModule of modules) {
    assert.ok(learningModule.weekNumber);
    assert.equal(
      learningModule.title,
      plan.weeks[learningModule.weekNumber! - 1].topic,
    );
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
    registry.exams.filter(
      (e) => e.academyId === academyId && e.status === "published",
    ).length,
    1,
  );
}
assert.equal(
  registry.scenarios.filter((s) => s.status === "published").length,
  14,
);
console.log(
  `Content geldig: Queen/King elk 12 lessen; Emperor 15 lessen, 45 lesvragen en 5 modules/cases/missies. Elk 1 examen met 10 nieuwe vragen; ${registry.concepts.length} concepten. Financial: 18 lessen, 54 vragen en 6 modules/cases/missies. Leverage: 18 lessen, 54 vragen en 6 modules/cases/missies. Leadership: 24 lessen, 72 vragen en 8 modules/cases/missies. Capital: 24 lessen, 72 vragen en 8 modules/cases/missies. Alle zeven academies hebben gepubliceerde inhoud.`,
);

assert.equal(publishedLessons().length,156);
assert.equal(registry.quizzes.reduce((sum,q) => sum + q.questionIds.length,0),468);
assert.equal(registry.missions.filter(m => m.status === "published").length,52);
assert.equal(registry.exams.length,7);
assert.equal(cases.length,7);
assert.equal(vault.length,35);
for (const academy of ["queen","king","emperor","financial","leverage","leadership","capital"]) assert.equal(vault.filter(v => v.domain === academy).length,5);
for (const v of vault) {
 assert.ok(publishedLessons().some(l => l.id === v.lessonId),`${v.id}: les ontbreekt`);
 assert.ok(v.definition && v.use && v.limitation && v.example);
}
for (const week of plan.weeks.slice(41)) {
 const m=registry.modules.find(m => m.weekNumber === week.week)!;
 assert.equal(m.title,week.topic);
 assert.deepEqual(m.lessonIds.map(id => registry.lessons.find(l => l.id === id)!.title),week.lessonBriefs);
 assert.ok(m.missionId && registry.missions.some(mission => mission.id === m.missionId));
}
for(const c of cases) assert.ok(c.data && c.dilemma && c.assumptions.length && c.questions.length >= 3 && c.reasoning && c.alternatives.length >= 3 && c.rubric.length >= 3);
console.log("MP11: 156 lessen, 468 lesvragen, 52 missies, 7 examens, 14 scenario’s, 7 geïntegreerde cases en 35 naslagbegrippen geldig.");
