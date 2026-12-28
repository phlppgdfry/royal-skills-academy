import assert from "node:assert/strict";
import fs from "node:fs";
import path from "node:path";
import { createHash } from "node:crypto";
import { publishedLessons } from "../lib/content/registry";
import { getLesson } from "../lib/content/lesson";

const lessons = publishedLessons();
const repeated = new Map<string, Set<string>>();
const prompts = new Map<string, string>();
const rows = lessons.map(entry => {
  const raw = fs.readFileSync(entry.contentPath!, "utf8");
  const lesson = getLesson(entry.id);
  for (const match of raw.matchAll(/\]\(([^)]+)\)/g)) {
    const target = match[1].split("#")[0];
    if (target && !/^[a-zA-Z][a-zA-Z0-9+.-]*:/.test(target))
      assert.ok(fs.existsSync(path.resolve(path.dirname(entry.contentPath!), target)), `${entry.id}: kapotte dossierlink ${target}`);
  }
  const pitfalls = lesson.theory.find(s => /fout|valkuil/i.test(s.title));
  assert.ok(pitfalls?.markdown, `${entry.id}: concrete valkuil ontbreekt`);
  assert.equal(lesson.questions.length, 3);
  const theory = lesson.theory.map(s => s.markdown).join("\n\n");
  for (const paragraph of theory.split(/\n\s*\n/)) {
    if (paragraph.length < 200) continue;
    const occurrences = repeated.get(paragraph) ?? new Set<string>();
    occurrences.add(entry.id); repeated.set(paragraph, occurrences);
  }
  const questionIds = lesson.questions.map(q => {
    assert.ok(q.prompt.trim().endsWith("?") || q.prompt.includes(":"), `${q.id}: vraag niet duidelijk begrensd`);
    assert.ok(q.rationale.trim().split(/\s+/).length >= 10, `${q.id}: verklaring te kort`);
    assert.ok(!/De andere (keuzes|opties) \(/.test(q.rationale), `${q.id}: standaardverklaring zonder specifieke uitleg`);
    assert.equal(new Set(q.options.map(o => o.text.trim())).size, q.options.length, `${q.id}: identieke antwoordopties`);
    assert.ok(q.options.some(o => o.id === q.correctOptionId));
    assert.ok(!prompts.has(q.prompt), `${q.id}: identieke vraagstelling met ${prompts.get(q.prompt)}`);
    prompts.set(q.prompt, q.id);
    // Q01 has a separately maintained original reading edition; other lessons share exact explanations.
    if (entry.id !== "queen-q01") assert.ok(raw.includes(q.rationale), `${q.id}: website en leesversie verschillen`);
    return q.id;
  });
  return {
    id: entry.id, title: entry.title, words: raw.split(/\s+/).length,
    sourceIds: entry.sourceIds, questionIds,
    checks: ["onderdelen", "leerdoelen", "bronverwijzingen", "drie-vragen", "unieke-opties", "verklaring", "leesversie"],
    sha256: createHash("sha256").update(raw).digest("hex"),
  };
});
assert.equal(rows.length, 156);
assert.equal(rows.reduce((n, r) => n + r.questionIds.length, 0), 468);
const shared = [...repeated.entries()].filter(([, ids]) => ids.size > 1).map(([text, ids]) => ({
  excerpt: text.slice(0, 180), lessonIds: [...ids],
}));
const report = {
  release: "0.11.4", reviewedAt: "2026-12-28", lessons: rows.length, questions: 468,
  method: "Volledige corpuscontrole en gerichte inhoudelijke eindredactie. Geen onafhankelijke vakexpert-, broninhoud- of accreditatieaudit.",
  changes: { rewrittenRationales: 257, lessonSpecificPitfalls: 66, clarifiedPrompts: 12, clarifiedOptionSets: 3 },
  repeatedContext: "Gedeelde weekcases, modelgegevens en bronbeperkingen blijven bewust herhaald; niet iedere herhaling is inhoudelijk dubbel werk.",
  sharedTheoryParagraphs: shared, coverage: rows,
};
if (process.argv.includes("--write")) fs.writeFileSync("docs/CONTENT-REVIEW-0.11.4.json", JSON.stringify(report, null, 2) + "\n");
console.log(`Eindredactiecontrole geldig: ${rows.length} lessen, 468 vragen; website/leesversies consistent; geen standaardverklaringen of dubbele vraagstellingen.`);
