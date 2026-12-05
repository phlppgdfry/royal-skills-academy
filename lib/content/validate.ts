import type { Registry } from "./registry";

export function validateRegistry(
  data: Registry,
  fileExists: (name: string) => boolean,
): string[] {
  const errors: string[] = [];
  const assert = (condition: unknown, message: string) => {
    if (!condition) errors.push(message);
  };
  for (const [kind, items] of Object.entries(data)) {
    assert(
      new Set(items.map((item: { id: string }) => item.id)).size ===
        items.length,
      `Dubbele IDs in ${kind}.`,
    );
  }
  const allIds = Object.values(data).flatMap((items) =>
    items.map((item: { id: string }) => item.id),
  );
  assert(
    new Set(allIds).size === allIds.length,
    "IDs moeten ook tussen contenttypes uniek zijn.",
  );
  const maps = Object.fromEntries(
    Object.entries(data).map(([kind, items]) => [
      kind,
      new Map(items.map((item: { id: string }) => [item.id, item])),
    ]),
  ) as Record<string, Map<string, unknown>>;
  const has = (kind: string, id: string) => maps[kind].has(id);
  const status = (value: string) =>
    assert(
      ["planned", "draft", "published"].includes(value),
      `Ongeldige status: ${value}.`,
    );
  const sources = (ids: string[], owner: string) =>
    ids.forEach((id) =>
      assert(has("sources", id), `${owner}: onbekende bron ${id}.`),
    );
  for (const academy of data.academies) {
    status(academy.status);
    sources(academy.sourceIds, academy.id);
    academy.moduleIds.forEach((id) =>
      assert(
        data.modules.some((m) => m.id === id && m.academyId === academy.id),
        `${academy.id}: ongeldige module ${id}.`,
      ),
    );
    academy.suggestedAcademyIds.forEach((id) =>
      assert(
        has("academies", id),
        `${academy.id}: onbekend aanbevolen domein ${id}.`,
      ),
    );
  }
  for (const learningModule of data.modules) {
    status(learningModule.status);
    assert(
      has("academies", learningModule.academyId),
      `${learningModule.id}: onbekende academy.`,
    );
    learningModule.lessonIds.forEach((id) =>
      assert(
        data.lessons.some(
          (l) => l.id === id && l.moduleId === learningModule.id,
        ),
        `${learningModule.id}: ongeldige les ${id}.`,
      ),
    );
    if (learningModule.missionId)
      assert(
        data.missions.some(
          (m) =>
            m.id === learningModule.missionId &&
            m.moduleId === learningModule.id,
        ),
        `${learningModule.id}: onbekende missie.`,
      );
    assert(
      learningModule.outcomes.length > 0,
      `${learningModule.id}: doelen ontbreken.`,
    );
  }
  for (const lesson of data.lessons) {
    status(lesson.status);
    assert(
      has("modules", lesson.moduleId),
      `${lesson.id}: onbekende learningModule.`,
    );
    sources(lesson.sourceIds, lesson.id);
    lesson.concepts.forEach((id) =>
      assert(
        data.concepts.some((c) => c.id === id && c.lessonId === lesson.id),
        `${lesson.id}: onbekend concept ${id}.`,
      ),
    );
    lesson.prerequisiteIds.forEach((id) =>
      assert(has("lessons", id), `${lesson.id}: onbekende voorwaarde ${id}.`),
    );
    if (lesson.contentPath)
      assert(
        !lesson.contentPath.includes("..") &&
          !lesson.contentPath.startsWith("/") &&
          fileExists(lesson.contentPath),
        `${lesson.id}: ongeldig of ontbrekend bestand.`,
      );
    if (lesson.quizId)
      assert(
        data.quizzes.some(
          (q) => q.id === lesson.quizId && q.lessonId === lesson.id,
        ),
        `${lesson.id}: quizverwijzing ongeldig.`,
      );
    if (lesson.scenarioId)
      assert(
        data.scenarios.some(
          (s) => s.id === lesson.scenarioId && s.lessonId === lesson.id,
        ),
        `${lesson.id}: scenarioverwijzing ongeldig.`,
      );
    if (lesson.status === "published") {
      assert(
        Boolean(lesson.contentPath) &&
          lesson.objectives.length > 0 &&
          lesson.sourceIds.length > 0 &&
          Boolean(lesson.quizId),
        `${lesson.id}: gepubliceerde les onvolledig.`,
      );
      assert(
        data.missions.some(
          (m) => m.moduleId === lesson.moduleId && m.status === "published",
        ),
        `${lesson.id}: gepubliceerde praktijkactie ontbreekt.`,
      );
    }
  }
  for (const quiz of data.quizzes) {
    assert(has("lessons", quiz.lessonId), `${quiz.id}: onbekende les.`);
    assert(
      quiz.questionIds.length > 0 &&
        new Set(quiz.questionIds).size === quiz.questionIds.length,
      `${quiz.id}: lege of dubbele vragen.`,
    );
    quiz.questionIds.forEach((id) =>
      assert(has("questions", id), `${quiz.id}: onbekende vraag ${id}.`),
    );
  }
  for (const exam of data.exams) {
    status(exam.status);
    sources([], exam.id);
    assert(has("academies", exam.academyId), `${exam.id}: onbekende academy.`);
    assert(
      exam.questionIds.length === 10 && new Set(exam.questionIds).size === 10,
      `${exam.id}: tien unieke examenvragen vereist.`,
    );
    assert(
      exam.questionIds.every(
        (id) =>
          has("questions", id) &&
          !data.quizzes.some((q) => q.questionIds.includes(id)),
      ),
      `${exam.id}: examenvragen moeten nieuw en bekend zijn.`,
    );
    assert(
      exam.caseText &&
        exam.task &&
        exam.rubric.length === 5 &&
        new Set(exam.rubric.map((c) => c.id)).size === 5,
      `${exam.id}: case of rubric onvolledig.`,
    );
    exam.rubric.forEach((c) =>
      assert(
        has("lessons", c.practiceLessonId),
        `${exam.id}: onbekende oefenles.`,
      ),
    );
  }
  for (const question of data.questions) {
    assert(
      has("concepts", question.conceptId),
      `${question.id}: onbekend concept.`,
    );
    assert(
      question.options.length >= 2 &&
        new Set(question.options.map((o) => o.id)).size ===
          question.options.length,
      `${question.id}: antwoordopties ongeldig.`,
    );
    assert(
      question.options.some((option) => option.id === question.correctOptionId),
      `${question.id}: correct antwoord ontbreekt.`,
    );
    assert(
      question.rationale.trim().length > 0 && question.prompt.trim().length > 0,
      `${question.id}: uitleg of vraag ontbreekt.`,
    );
  }
  for (const concept of data.concepts) {
    assert(has("lessons", concept.lessonId), `${concept.id}: onbekende les.`);
    sources(concept.sourceIds, concept.id);
    assert(
      concept.reviewQuestionIds.length >= 2,
      `${concept.id}: twee herhaalvarianten vereist.`,
    );
    concept.reviewQuestionIds.forEach((id) =>
      assert(
        data.questions.some((q) => q.id === id && q.conceptId === concept.id),
        `${concept.id}: ongeldige herhaalvraag ${id}.`,
      ),
    );
  }
  for (const mission of data.missions) {
    status(mission.status);
    assert(
      has("modules", mission.moduleId),
      `${mission.id}: onbekende learningModule.`,
    );
    if (mission.status === "published")
      assert(
        mission.instructions.trim() && mission.rubric.length > 0,
        `${mission.id}: missie-instructie of rubric ontbreekt.`,
      );
  }
  for (const source of data.sources) {
    assert(
      /^https:\/\//.test(source.url) &&
        source.supportedClaim &&
        source.limitation,
      `${source.id}: bron onvolledig.`,
    );
  }
  for (const scenario of data.scenarios) {
    status(scenario.status);
    assert(has("lessons", scenario.lessonId), `${scenario.id}: onbekende les.`);
    const nodes = new Map(scenario.nodes.map((node) => [node.id, node]));
    assert(
      nodes.size === scenario.nodes.length && nodes.has(scenario.initialNodeId),
      `${scenario.id}: startnode of IDs ongeldig.`,
    );
    for (const node of scenario.nodes) {
      assert(
        node.terminal ? !node.choices.length : node.choices.length > 0,
        `${scenario.id}/${node.id}: ongeldige eindstatus.`,
      );
      for (const choice of node.choices)
        assert(
          nodes.has(choice.nextNodeId) && choice.feedback,
          `${scenario.id}/${node.id}: ongeldige overgang.`,
        );
    }
    const seen = new Set<string>();
    const visiting = new Set<string>();
    const visit = (id: string) => {
      if (visiting.has(id)) {
        errors.push(`${scenario.id}: cyclus in scenario.`);
        return;
      }
      if (seen.has(id)) return;
      const node = nodes.get(id);
      if (!node) return;
      visiting.add(id);
      node.choices.forEach((c) => visit(c.nextNodeId));
      visiting.delete(id);
      seen.add(id);
    };
    visit(scenario.initialNodeId);
    assert(seen.size === nodes.size, `${scenario.id}: onbereikbare nodes.`);
  }
  const cycleCheck = (
    entries: { id: string; dependencies: string[] }[],
    label: string,
  ) => {
    const seen = new Set<string>(),
      active = new Set<string>();
    const visit = (id: string) => {
      if (active.has(id)) {
        errors.push(`Cyclus in ${label}: ${id}.`);
        return;
      }
      if (seen.has(id)) return;
      active.add(id);
      entries.find((e) => e.id === id)?.dependencies.forEach(visit);
      active.delete(id);
      seen.add(id);
    };
    entries.forEach((e) => visit(e.id));
  };
  cycleCheck(
    data.lessons.map((lesson) => ({
      id: lesson.id,
      dependencies: lesson.prerequisiteIds,
    })),
    "lesvoorwaarden",
  );
  cycleCheck(
    data.academies.map((academy) => ({
      id: academy.id,
      dependencies: academy.suggestedAcademyIds,
    })),
    "aanbevolen domeinen",
  );
  return errors;
}
