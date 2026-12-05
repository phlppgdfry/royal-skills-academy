import fs from "node:fs";
import path from "node:path";
import { LESSON_ID } from "./catalog";
import { registry, getQuiz, getQuestion } from "./registry";

export type Section = { title: string; markdown: string };

export function getLesson(id = LESSON_ID) {
  const entry = registry.lessons.find(
    (lesson) => lesson.id === id && lesson.status === "published",
  );
  if (!entry?.contentPath || !entry.quizId)
    throw new Error("Deze les is niet beschikbaar.");
  const questions = getQuiz(entry.quizId)!.questionIds.map((id) =>
    getQuestion(id)!,
  );
  const markdown = fs.readFileSync(
    path.join(process.cwd(), entry.contentPath),
    "utf8",
  );
  const sections: Section[] = [
    ...markdown.matchAll(/^## (.+)\n([\s\S]*?)(?=^## |$(?![\s\S]))/gm),
  ].map((match) => ({ title: match[1], markdown: match[2].trim() }));
  const quizIndex = sections.findIndex((section) => section.title === "Quiz");
  if (quizIndex < 1) throw new Error("Les: theorie of quiz ontbreekt.");
  const theory = sections.slice(0, quizIndex);
  const mission = sections.find(
    (section) => section.title === "Praktijkmissie",
  );
  const exercise = sections.find((section) => section.title === "Oefening");
  const review = sections.find(
    (section) => section.title === "Reflectie en herhaling",
  );
  if (!mission || !exercise || !review || !theory.length)
    throw new Error("Les: praktijkactie, oefening of reflectie ontbreekt.");
  return {
    ...entry,
    theory,
    mission,
    exercise,
    review,
    questions,
  };
}
