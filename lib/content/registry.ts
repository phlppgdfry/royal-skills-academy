import {
  academies,
  LESSON_ID,
  QUIZ_ID,
  SCENARIO_ID,
  questions,
  sourceLinks,
} from "./catalog";
import seeds from "../../examples/sales-scenarios.json";

export type ContentStatus = "planned" | "draft" | "published";
export type RegistryQuestion = {
  id: string;
  conceptId: string;
  prompt: string;
  options: readonly { id: string; text: string }[];
  correctOptionId: string;
  rationale: string;
  difficulty: number;
};
export type LessonEntry = {
  id: string;
  moduleId: string;
  title: string;
  status: ContentStatus;
  contentPath: string | null;
  durationMinutes: number;
  objectives: string[];
  concepts: string[];
  prerequisiteIds: string[];
  sourceIds: string[];
  quizId: string | null;
  scenarioId: string | null;
};
export type Registry = {
  academies: {
    id: string;
    title: string;
    skill: string;
    status: ContentStatus;
    moduleIds: string[];
    sourceIds: string[];
    suggestedAcademyIds: string[];
  }[];
  modules: {
    id: string;
    academyId: string;
    title: string;
    status: ContentStatus;
    outcomes: string[];
    lessonIds: string[];
    missionId: string | null;
  }[];
  lessons: LessonEntry[];
  concepts: {
    id: string;
    title: string;
    lessonId: string;
    sourceIds: string[];
    reviewQuestionIds: string[];
  }[];
  quizzes: {
    id: string;
    lessonId: string;
    contentVersion: number;
    questionIds: string[];
  }[];
  questions: RegistryQuestion[];
  sources: {
    id: string;
    title: string;
    url: string;
    checkedAt: string;
    supportedClaim: string;
    limitation: string;
  }[];
  scenarios: ((typeof seeds.scenarios)[number] & {
    status: ContentStatus;
    lessonId: string;
  })[];
  missions: {
    id: string;
    moduleId: string;
    title: string;
    instructions: string;
    status: ContentStatus;
    ventureRequired: boolean;
    rubric: string[];
  }[];
};

const reviewQuestions: RegistryQuestion[] = [
  {
    id: "review-behavior-a",
    conceptId: "recent-behavior",
    prompt:
      "Een prospect zegt dat je idee interessant is. Wat onderzoek je eerst?",
    options: [
      {
        id: "a",
        text: "Welke recente situatie hij met zijn huidige oplossing heeft afgehandeld.",
      },
      { id: "b", text: "Welke kleur hij voor het dashboard wil." },
    ],
    correctOptionId: "a",
    rationale:
      "Een recente gebeurtenis geeft concreter bewijs dan een compliment of een voorkeur voor een ontwerp.",
    difficulty: 1,
  },
  {
    id: "review-behavior-b",
    conceptId: "recent-behavior",
    prompt: "Welke vraag onderzoekt gedrag in plaats van een voorspelling?",
    options: [
      { id: "a", text: "Zou je hier later voor betalen?" },
      { id: "b", text: "Hoe heb je dit vorige week opgelost?" },
    ],
    correctOptionId: "b",
    rationale:
      "De tweede vraag vraagt naar een werkelijk voorval. Toekomstige intentie blijft onzeker.",
    difficulty: 1,
  },
  {
    id: "review-evidence-a",
    conceptId: "evidence",
    prompt: "Een medewerker schat twee uur tijdverlies. Wat weet je nu?",
    options: [
      { id: "a", text: "Dat jouw oplossing twee uur zal besparen." },
      { id: "b", text: "Dat er een schatting is die je nog moet controleren." },
    ],
    correctOptionId: "b",
    rationale:
      "Een schatting is een bruikbaar startpunt, geen gemeten besparing of bewezen producteffect.",
    difficulty: 1,
  },
  {
    id: "review-evidence-b",
    conceptId: "evidence",
    prompt: "Wat is een hypothese?",
    options: [
      { id: "a", text: "Een mogelijke verklaring die je nog wilt toetsen." },
      {
        id: "b",
        text: "Een vastgesteld feit omdat iemand enthousiast reageerde.",
      },
    ],
    correctOptionId: "a",
    rationale:
      "Een hypothese moet nog getoetst worden. Enthousiasme alleen maakt een verklaring niet waar.",
    difficulty: 1,
  },
  {
    id: "review-step-a",
    conceptId: "next-step",
    prompt: "De impact is nog onduidelijk. Welke vervolgstap past?",
    options: [
      { id: "a", text: "Een jaarcontract met een gegarandeerde besparing." },
      { id: "b", text: "Een kleine afgesproken observatie met een meetdoel." },
    ],
    correctOptionId: "b",
    rationale:
      "Een kleine proef kan informatie opleveren. Een grote belofte gaat verder dan het beschikbare bewijs.",
    difficulty: 1,
  },
  {
    id: "review-step-b",
    conceptId: "next-step",
    prompt: "De koper wil geen vervolg. Hoe ga je daarmee om?",
    options: [
      {
        id: "a",
        text: "De grens respecteren en alleen een vervolg afspreken als dat nuttig is.",
      },
      {
        id: "b",
        text: "Urgentie verzinnen om toch een afspraak af te dwingen.",
      },
    ],
    correctOptionId: "a",
    rationale:
      "Een afwijzing is een legitieme uitkomst. Druk of verzonnen urgentie levert geen eerlijker besluit op.",
    difficulty: 1,
  },
];

export const registry: Registry = {
  academies: academies.map((academy, i) => ({
    ...academy,
    status: academy.id === "queen" ? "published" : "planned",
    moduleIds: [`${academy.id}-w01`],
    sourceIds: academy.id === "queen" ? ["S04"] : [],
    suggestedAcademyIds: i ? [academies[i - 1].id] : [],
  })),
  modules: academies.map((academy) => ({
    id: `${academy.id}-w01`,
    academyId: academy.id,
    title:
      academy.id === "queen"
        ? "Kopercontext en luisteren"
        : `Introductie ${academy.skill}`,
    status: academy.id === "queen" ? "published" : "planned",
    outcomes: [academy.description],
    lessonIds: academy.id === "queen" ? [LESSON_ID, "queen-q02"] : [],
    missionId: academy.id === "queen" ? "queen-w01-mission" : null,
  })),
  lessons: [
    {
      id: LESSON_ID,
      moduleId: "queen-w01",
      title: "Eerst begrijpen, dan voorstellen",
      status: "published",
      contentPath: "curriculum/queen-q01.md",
      durationMinutes: 15,
      objectives: [
        "Recent gedrag onderzoeken",
        "Waarneming en hypothese scheiden",
        "Een passende vervolgstap kiezen",
      ],
      concepts: ["recent-behavior", "evidence", "next-step"],
      prerequisiteIds: [],
      sourceIds: ["S04"],
      quizId: QUIZ_ID,
      scenarioId: SCENARIO_ID,
    },
    {
      id: "queen-q02",
      moduleId: "queen-w01",
      title: "Luisteren en doorvragen",
      status: "planned",
      contentPath: null,
      durationMinutes: 15,
      objectives: ["Een gebeurtenis verdiepen zonder te sturen"],
      concepts: [],
      prerequisiteIds: [LESSON_ID],
      sourceIds: [],
      quizId: null,
      scenarioId: null,
    },
  ],
  concepts: [
    {
      id: "recent-behavior",
      title: "Recent gedrag onderzoeken",
      lessonId: LESSON_ID,
      sourceIds: ["S04"],
      reviewQuestionIds: ["review-behavior-a", "review-behavior-b"],
    },
    {
      id: "evidence",
      title: "Feit en aanname onderscheiden",
      lessonId: LESSON_ID,
      sourceIds: ["S04"],
      reviewQuestionIds: ["review-evidence-a", "review-evidence-b"],
    },
    {
      id: "next-step",
      title: "Een passende vervolgstap",
      lessonId: LESSON_ID,
      sourceIds: ["S04"],
      reviewQuestionIds: ["review-step-a", "review-step-b"],
    },
  ],
  quizzes: [
    {
      id: QUIZ_ID,
      lessonId: LESSON_ID,
      contentVersion: 1,
      questionIds: questions.map((question) => question.id),
    },
  ],
  questions: [
    ...questions.map((question) => ({ ...question, difficulty: 1 })),
    ...reviewQuestions,
  ],
  sources: sourceLinks.map((source) => ({
    ...source,
    checkedAt: "2026-12-03",
    supportedClaim: source.description,
    limitation:
      "Startbron; geen onafhankelijke certificering of bewezen ondernemersresultaat.",
  })),
  scenarios: seeds.scenarios
    .filter((scenario) => scenario.id === SCENARIO_ID)
    .map((scenario) => ({
      ...scenario,
      status: "published",
      lessonId: LESSON_ID,
    })),
  missions: [
    {
      id: "queen-w01-mission",
      moduleId: "queen-w01",
      title: "Onderzoek één echt klantprobleem",
      status: "published",
      ventureRequired: true,
      instructions:
        "Bereid een gesprek voor en onderzoek één recente gebeurtenis, het huidige alternatief en het gevolg. Noteer wat je werkelijk zag, hoe je dat interpreteert en wat je volgende stap is. Geen gesprekspartner beschikbaar? Gebruik een fictieve oefensituatie en markeer die als oefening.",
      rubric: [
        "Concrete observatie",
        "Interpretatie los van waarneming",
        "Passende volgende stap",
      ],
    },
  ],
};

export const publishedLessons = () =>
  registry.lessons.filter((lesson) => lesson.status === "published");
export const publishedMissions = () =>
  registry.missions.filter((mission) => mission.status === "published");
export const getQuestion = (id: string) =>
  registry.questions.find((question) => question.id === id);
export const getQuiz = (id: string) =>
  registry.quizzes.find((quiz) => quiz.id === id);

export function contentEntityIds() {
  return new Set(
    [
      ...registry.lessons,
      ...registry.quizzes,
      ...registry.concepts,
      ...registry.scenarios,
      ...registry.missions,
    ].map((item) => item.id),
  );
}

export const availableLessonCount = (academyId: string) => {
  const modules = registry.modules
    .filter((entry) => entry.academyId === academyId)
    .map((entry) => entry.id);
  return publishedLessons().filter((lesson) =>
    modules.includes(lesson.moduleId),
  ).length;
};
