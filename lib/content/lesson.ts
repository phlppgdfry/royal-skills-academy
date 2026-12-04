import fs from "node:fs";
import path from "node:path";
import { LESSON_ID, questions } from "./catalog";

export type Section = { title: string; markdown: string };

export function getLesson() {
  const markdown = fs.readFileSync(
    path.join(process.cwd(), "curriculum/queen-q01.md"),
    "utf8",
  );
  const sections: Section[] = [
    ...markdown.matchAll(/^## (.+)\n([\s\S]*?)(?=^## |$(?![\s\S]))/gm),
  ].map((match) => ({ title: match[1], markdown: match[2].trim() }));
  const quizIndex = sections.findIndex((section) => section.title === "Quiz");
  if (quizIndex < 1) throw new Error("Q01: theorie of quiz ontbreekt.");
  const theory = sections.slice(0, quizIndex);
  const mission = sections.find(
    (section) => section.title === "Praktijkmissie",
  );
  const exercise = sections.find((section) => section.title === "Oefening");
  const review = sections.find(
    (section) => section.title === "Reflectie en herhaling",
  );
  if (!mission || !exercise || !review || !theory.length)
    throw new Error("Q01: praktijkactie, oefening of reflectie ontbreekt.");
  return {
    id: LESSON_ID,
    title: "Eerst begrijpen, dan voorstellen",
    durationMinutes: 15,
    theory,
    mission,
    exercise,
    review,
    questions,
  };
}
