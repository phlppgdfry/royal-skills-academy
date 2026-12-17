import integratedCases from "../../curriculum/integrated-cases.json";
import integrationLessons from "../../curriculum/integration-data.json";
import integrationModules from "../../curriculum/integration-modules.json";
import capitalLessons from "../../curriculum/capital-data.json";
import capitalModules from "../../curriculum/capital-modules.json";
import capitalExam from "../../curriculum/capital-exam.json";
import leadershipLessons from "../../curriculum/leadership-data.json";
import leadershipModules from "../../curriculum/leadership-modules.json";
import leadershipExam from "../../curriculum/leadership-exam.json";
import leverageLessons from "../../curriculum/leverage-data.json";
import leverageModules from "../../curriculum/leverage-modules.json";
import leverageExam from "../../curriculum/leverage-exam.json";
import {
  academies,
  LESSON_ID,
  QUIZ_ID,
  SCENARIO_ID,
  questions,
  sourceLinks,
} from "./catalog";
import financialLessons from "../../curriculum/financial-data.json";
import financialModules from "../../curriculum/financial-modules.json";
import financialExam from "../../curriculum/financial-exam.json";
import emperorLessons from "../../curriculum/emperor-data.json";
import emperorModules from "../../curriculum/emperor-modules.json";
import emperorExam from "../../curriculum/emperor-exam.json";
import kingLessons from "../../curriculum/king-data.json";
import kingModules from "../../curriculum/king-modules.json";
import kingExam from "../../curriculum/king-exam.json";
import queenLessons from "../../curriculum/queen-data.json";
import queenModules from "../../curriculum/queen-modules.json";
import queenExam from "../../curriculum/queen-exam.json";
import { scenarios, type ScenarioEntry } from "./scenario-catalog";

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
    weekNumber?: number;
    id: string;
    academyId: string;
    title: string;
    status: ContentStatus;
    outcomes: string[];
    lessonIds: string[];
    missionId: string | null;
    caseStudy?: {
      title: string;
      context: string;
      questions: string[];
      reasoning: string;
    };
  }[];
  lessons: LessonEntry[];
  exams: (Omit<typeof queenExam, "questions"> & { status: ContentStatus })[];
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
  scenarios: (ScenarioEntry & {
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
  exams: [],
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
  scenarios: [],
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

// MP03 keeps all MP01/02 IDs and Q01 content/version stable.
registry.academies.find((a) => a.id === "queen")!.moduleIds = queenModules.map(
  (m) => m.id,
);
registry.modules = [
  ...queenModules.map((m) => ({
    id: m.id,
    academyId: m.academyId,
    title: m.title,
    status: "published" as const,
    outcomes: m.outcomes,
    lessonIds: m.lessonIds,
    missionId: m.missionId,
    caseStudy: m.caseStudy,
  })),
  ...registry.modules.filter((m) => m.academyId !== "queen"),
];
registry.lessons = [
  registry.lessons[0],
  ...queenLessons.map((l) => ({
    id: l.id,
    moduleId: l.moduleId,
    title: l.title,
    status: "published" as const,
    contentPath: l.contentPath,
    durationMinutes: l.durationMinutes,
    objectives: l.objectives,
    concepts: l.concepts,
    prerequisiteIds: l.prerequisiteIds,
    sourceIds: l.sourceIds,
    quizId: l.quizId,
    scenarioId: l.scenarioId,
  })),
];
for (const lesson of queenLessons) {
  const conceptId = lesson.concepts[0];
  const reviews = lesson.review.map(
    ([prompt, options, answer, rationale], i) => ({
      id: `${conceptId}-review-${i + 1}`,
      conceptId,
      prompt: prompt as string,
      options: (options as string[]).map((text, j) => ({
        id: String.fromCharCode(97 + j),
        text,
      })),
      correctOptionId: answer as string,
      rationale: rationale as string,
      difficulty: 2,
    }),
  );
  registry.questions.push(...lesson.questions, ...reviews);
  registry.concepts.push({
    id: conceptId,
    title: lesson.conceptTitle,
    lessonId: lesson.id,
    sourceIds: lesson.sourceIds,
    reviewQuestionIds: reviews.map((q) => q.id),
  });
  registry.quizzes.push({
    id: lesson.quizId,
    lessonId: lesson.id,
    contentVersion: 1,
    questionIds: lesson.questions.map((q) => q.id),
  });
}
registry.missions = queenModules.map((m) => ({
  ...m.mission,
  id: m.missionId,
  moduleId: m.id,
  status: "published",
  ventureRequired: true,
}));
registry.scenarios = scenarios.map((s) => ({ ...s, status: "published" }));
const { questions: examQuestions, ...exam } = queenExam;
registry.exams = [{ ...exam, status: "published" }];
registry.questions.push(...examQuestions);
registry.sources.push(
  {
    id: "S14",
    title: "Program on Negotiation — BATNA",
    url: "https://www.pon.harvard.edu/daily/batna/translate-your-batna-to-the-current-deal/",
    checkedAt: "2026-12-05",
    supportedClaim:
      "BATNA is het beste alternatief zonder deze overeenkomst; het helpt een akkoord met een buitenoptie vergelijken.",
    limitation:
      "Begrip gecontroleerd via de primaire zoekindex; rechtstreeks openen mislukte. Geen effectclaim of overgenomen onderhandelingscase.",
  },
  {
    id: "S15",
    title: "Salesforce Trailhead — Learn About the Sales Process",
    url: "https://trailhead.salesforce.com/it/content/learn/modules/build-a-sales-process/learn-about-the-sales-process",
    checkedAt: "2026-12-05",
    supportedClaim:
      "Kwalificatie onderzoekt behoefte, budget, tijdpad en bevoegdheid. Deze categorieën zijn een geheugensteun, geen slaagkansmodel.",
    limitation:
      "Primaire leverancierstekst, gecontroleerd via zoekindex; geen onafhankelijk bewijs voor verkoopsucces. De Academy-afwegingen zijn eigen onderwijskeuzes.",
  },
  {
    id: "S16",
    title: "HubSpot — Objection handling",
    url: "https://blog.hubspot.com/sales/handling-common-sales-objections",
    checkedAt: "2026-12-05",
    supportedClaim:
      "Een bezwaar kan een onderliggende aankoopzorg uitdrukken; onderzoek de zorg vóór je antwoordt.",
    limitation:
      "Commerciële praktijkbron. Geen scripts, quizvragen, statistieken of volledige methode overgenomen; een nee hoeft niet overwonnen te worden.",
  },
);

const kingAcademy = registry.academies.find((a) => a.id === "king")!;
kingAcademy.status = "published";
kingAcademy.moduleIds = kingModules.map((m) => m.id);
kingAcademy.sourceIds = ["S17", "S18"];
registry.modules = [
  ...registry.modules.filter((m) => m.academyId !== "king"),
  ...kingModules.map((m) => ({
    id: m.id,
    academyId: m.academyId,
    title: m.title,
    status: "published" as const,
    outcomes: m.outcomes,
    lessonIds: m.lessonIds,
    missionId: m.missionId,
    caseStudy: m.caseStudy,
  })),
];
for (const m of registry.modules)
  if (m.status === "published") m.weekNumber = Number(m.id.slice(-2));
for (const l of kingLessons) {
  registry.lessons.push({
    id: l.id,
    moduleId: l.moduleId,
    title: l.title,
    status: "published",
    contentPath: l.contentPath,
    durationMinutes: l.durationMinutes,
    objectives: l.objectives,
    concepts: l.concepts,
    prerequisiteIds: l.prerequisiteIds,
    sourceIds: l.sourceIds,
    quizId: l.quizId,
    scenarioId: l.scenarioId,
  });
  const conceptId = l.concepts[0];
  const reviews = l.review.map(([prompt, options, answer, rationale], i) => ({
    id: `${conceptId}-review-${i + 1}`,
    conceptId,
    prompt: prompt as string,
    options: (options as string[]).map((text, j) => ({
      id: String.fromCharCode(97 + j),
      text,
    })),
    correctOptionId: answer as string,
    rationale: rationale as string,
    difficulty: 2,
  }));
  registry.questions.push(...l.questions, ...reviews);
  registry.concepts.push({
    id: conceptId,
    title: l.conceptTitle,
    lessonId: l.id,
    sourceIds: l.sourceIds,
    reviewQuestionIds: reviews.map((q) => q.id),
  });
  registry.quizzes.push({
    id: l.quizId,
    lessonId: l.id,
    contentVersion: 1,
    questionIds: l.questions.map((q) => q.id),
  });
}
registry.missions.push(
  ...kingModules.map((m) => ({
    ...m.mission,
    id: m.missionId,
    moduleId: m.id,
    status: "published" as const,
    ventureRequired: true,
  })),
);
const { questions: kingExamQuestions, ...kingExamEntry } = kingExam;
registry.exams.push({ ...kingExamEntry, status: "published" });
registry.questions.push(...kingExamQuestions);
registry.sources.push(
  {
    id: "S17",
    title: "OpenStax — Product Positioning",
    url: "https://openstax.org/books/principles-marketing/pages/5-6-product-positioning",
    checkedAt: "2026-12-06",
    supportedClaim:
      "Segmentatie, doelgroepkeuze en positionering hangen samen. Positionering stuurt hoe een aanbod begrepen moet worden ten opzichte van alternatieven.",
    limitation:
      "Leerboekreferentie; geen effecten of bedrijfsvoorbeelden overgenomen. King-cases en oefeningen zijn eigen lesmateriaal, geen bewezen omzetmethode.",
  },
  {
    id: "S18",
    title: "Google Search Central — SEO Starter Guide",
    url: "https://developers.google.com/search/docs/fundamentals/seo-starter-guide",
    checkedAt: "2026-12-06",
    supportedClaim:
      "SEO helpt inhoud begrijpen en vinden. Nuttige leesbare informatie is belangrijk; indexatie en eerste positie zijn niet gegarandeerd.",
    limitation:
      "Officiële gids gecontroleerd, geen implementatieaudit of rankingtest. Platformdetails vóór live uitvoering opnieuw controleren; hier wordt geen website gepubliceerd.",
  },
);

const emperorAcademy = registry.academies.find((a) => a.id === "emperor")!;
emperorAcademy.status = "published";
emperorAcademy.moduleIds = emperorModules.map((m) => m.id);
emperorAcademy.sourceIds = ["S19"];
registry.modules = [
  ...registry.modules.filter((m) => m.academyId !== "emperor"),
  ...emperorModules.map((m) => ({
    id: m.id,
    academyId: m.academyId,
    weekNumber: m.weekNumber,
    title: m.title,
    status: "published" as const,
    outcomes: m.outcomes,
    lessonIds: m.lessonIds,
    missionId: m.missionId,
    caseStudy: m.caseStudy,
  })),
];
for (const m of registry.modules)
  if (m.status === "published") m.weekNumber = Number(m.id.slice(-2));
for (const l of emperorLessons) {
  registry.lessons.push({
    id: l.id,
    moduleId: l.moduleId,
    title: l.title,
    status: "published",
    contentPath: l.contentPath,
    durationMinutes: l.durationMinutes,
    objectives: l.objectives,
    concepts: l.concepts,
    prerequisiteIds: l.prerequisiteIds,
    sourceIds: l.sourceIds,
    quizId: l.quizId,
    scenarioId: l.scenarioId,
  });
  const conceptId = l.concepts[0];
  const reviews = l.review.map(([prompt, options, answer, rationale], i) => ({
    id: `${conceptId}-review-${i + 1}`,
    conceptId,
    prompt: prompt as string,
    options: (options as string[]).map((text, j) => ({
      id: String.fromCharCode(97 + j),
      text,
    })),
    correctOptionId: answer as string,
    rationale: rationale as string,
    difficulty: 2,
  }));
  registry.questions.push(...l.questions, ...reviews);
  registry.concepts.push({
    id: conceptId,
    title: l.conceptTitle,
    lessonId: l.id,
    sourceIds: l.sourceIds,
    reviewQuestionIds: reviews.map((q) => q.id),
  });
  registry.quizzes.push({
    id: l.quizId,
    lessonId: l.id,
    contentVersion: 1,
    questionIds: l.questions.map((q) => q.id),
  });
}
registry.missions.push(
  ...emperorModules.map((m) => ({
    ...m.mission,
    id: m.missionId,
    moduleId: m.id,
    status: "published" as const,
    ventureRequired: true,
  })),
);
const { questions: emperorExamQuestions, ...emperorExamEntry } = emperorExam;
registry.exams.push({ ...emperorExamEntry, status: "published" });
registry.questions.push(...emperorExamQuestions);
registry.sources.push({
  id: "S19",
  title: "Strategyzer — Formulating Strong Hypotheses",
  url: "https://www.strategyzer.com/library/mastering-business-testing-formulating-strong-hypotheses",
  checkedAt: "2026-12-06",
  supportedClaim:
    "Producthypothesen moeten concreet toetsbaar zijn; belang en risico helpen een te onderzoeken aanname kiezen.",
  limitation:
    "Primaire praktijkreferentie, rechtstreeks gecontroleerd. De Academy gebruikt eigen cases, schalen, beslisregels en werkbladen; geen effectgarantie of overgenomen cursus. Retentie- en prijsberekeningen zijn expliciete eigen oefenmodellen.",
});

const financialAcademy = registry.academies.find((a) => a.id === "financial")!;
financialAcademy.status = "published";
financialAcademy.moduleIds = financialModules.map((m) => m.id);
financialAcademy.sourceIds = ["S20", "S21", "S22"];
registry.modules = [
  ...registry.modules.filter((m) => m.academyId !== "financial"),
  ...financialModules.map((m) => ({
    id: m.id,
    academyId: m.academyId,
    weekNumber: m.weekNumber,
    title: m.title,
    status: "published" as const,
    outcomes: m.outcomes,
    lessonIds: m.lessonIds,
    missionId: m.missionId,
    caseStudy: m.caseStudy,
  })),
];
for (const l of financialLessons) {
  registry.lessons.push({
    id: l.id,
    moduleId: l.moduleId,
    title: l.title,
    status: "published",
    contentPath: l.contentPath,
    durationMinutes: l.durationMinutes,
    objectives: l.objectives,
    concepts: l.concepts,
    prerequisiteIds: l.prerequisiteIds,
    sourceIds: l.sourceIds,
    quizId: l.quizId,
    scenarioId: l.scenarioId,
  });
  const conceptId = l.concepts[0];
  const reviews = l.review.map(([prompt, options, answer, rationale], i) => ({
    id: `${conceptId}-review-${i + 1}`,
    conceptId,
    prompt: prompt as string,
    options: (options as string[]).map((text, j) => ({
      id: String.fromCharCode(97 + j),
      text,
    })),
    correctOptionId: answer as string,
    rationale: rationale as string,
    difficulty: 2,
  }));
  registry.questions.push(...l.questions, ...reviews);
  registry.concepts.push({
    id: conceptId,
    title: l.conceptTitle,
    lessonId: l.id,
    sourceIds: l.sourceIds,
    reviewQuestionIds: reviews.map((q) => q.id),
  });
  registry.quizzes.push({
    id: l.quizId,
    lessonId: l.id,
    contentVersion: 1,
    questionIds: l.questions.map((q) => q.id),
  });
}
registry.missions.push(
  ...financialModules.map((m) => ({
    ...m.mission,
    id: m.missionId,
    moduleId: m.id,
    status: "published" as const,
    ventureRequired: true,
  })),
);
const { questions: financialExamQuestions, ...financialExamEntry } =
  financialExam;
registry.exams.push({ ...financialExamEntry, status: "published" });
registry.questions.push(...financialExamQuestions);
registry.sources.push(
  {
    id: "S20",
    title: "SEC — Beginners' Guide to Financial Statements",
    url: "https://www.sec.gov/about/reports-publications/beginners-guide-financial-statements",
    checkedAt: "2026-12-07",
    supportedClaim:
      "Balans, resultatenrekening en kasstromen beschrijven verschillende financiële invalshoeken. Bezittingen sluiten aan op verplichtingen plus eigen vermogen.",
    limitation:
      "Primaire onderwijsbron, geen Belgische verslaggevings- of belastinggoedkeuring. Alle mini-administraties en afbakeningen zijn eigen fictieve lesmodellen.",
  },
  {
    id: "S21",
    title: "SBA — Break-Even Calculator",
    url: "https://www.sba.gov/counseling/plan-your-business/break-even-point-calculator/",
    checkedAt: "2026-12-07",
    supportedClaim:
      "Break-even in eenheden gebruikt vaste kosten gedeeld door verkoopprijs min variabele kosten per eenheid.",
    limitation:
      "Eenvoudig model met constante aannames. De Academy toont eigen afrondings- en randgevalregels; geen bewijs van vraag, capaciteit of financierbaarheid.",
  },
  {
    id: "S22",
    title: "Stripe — CAC payback period",
    url: "https://stripe.com/resources/more/what-is-the-cac-payback-period",
    checkedAt: "2026-12-07",
    supportedClaim:
      "Payback beoordeelt het terugverdienen van acquisitiekosten vanuit een winstgerichte klantbijdrage, niet alleen onverminderde omzet.",
    limitation:
      "Commerciële praktijkreferentie. De Academy kiest een expliciet bijdragepakket en neemt geen benchmarks of gegarandeerde klantlevensduur over; geen Stripe-integratie.",
  },
);

const leverageAcademy = registry.academies.find((a) => a.id === "leverage")!;
leverageAcademy.status = "published";
leverageAcademy.moduleIds = leverageModules.map((m) => m.id);
leverageAcademy.sourceIds = ["S23", "S24", "S25"];
registry.modules = [
  ...registry.modules.filter((m) => m.academyId !== "leverage"),
  ...leverageModules.map((m) => ({
    id: m.id,
    academyId: m.academyId,
    weekNumber: m.weekNumber,
    title: m.title,
    status: "published" as const,
    outcomes: m.outcomes,
    lessonIds: m.lessonIds,
    missionId: m.missionId,
    caseStudy: m.caseStudy,
  })),
];
for (const l of leverageLessons) {
  registry.lessons.push({
    id: l.id,
    moduleId: l.moduleId,
    title: l.title,
    status: "published",
    contentPath: l.contentPath,
    durationMinutes: l.durationMinutes,
    objectives: l.objectives,
    concepts: l.concepts,
    prerequisiteIds: l.prerequisiteIds,
    sourceIds: l.sourceIds,
    quizId: l.quizId,
    scenarioId: l.scenarioId,
  });
  const conceptId = l.concepts[0];
  const reviews = l.review.map(([prompt, options, answer, rationale], i) => ({
    id: `${conceptId}-review-${i + 1}`,
    conceptId,
    prompt: prompt as string,
    options: (options as string[]).map((text, j) => ({
      id: String.fromCharCode(97 + j),
      text,
    })),
    correctOptionId: answer as string,
    rationale: rationale as string,
    difficulty: 2,
  }));
  registry.questions.push(...l.questions, ...reviews);
  registry.concepts.push({
    id: conceptId,
    title: l.conceptTitle,
    lessonId: l.id,
    sourceIds: l.sourceIds,
    reviewQuestionIds: reviews.map((q) => q.id),
  });
  registry.quizzes.push({
    id: l.quizId,
    lessonId: l.id,
    contentVersion: 1,
    questionIds: l.questions.map((q) => q.id),
  });
}
registry.missions.push(
  ...leverageModules.map((m) => ({
    ...m.mission,
    id: m.missionId,
    moduleId: m.id,
    status: "published" as const,
    ventureRequired: true,
  })),
);
const { questions: leverageExamQuestions, ...leverageExamEntry } = leverageExam;
registry.exams.push({ ...leverageExamEntry, status: "published" });
registry.questions.push(...leverageExamQuestions);
registry.sources.push(
  {
    id: "S23",
    title: "Google SRE — Eliminating Toil",
    url: "https://sre.google/sre-book/eliminating-toil/",
    checkedAt: "2026-12-09",
    supportedClaim:
      "Herhaald operationeel werk kan een kandidaat voor blijvende procesverbetering zijn; niet alle handmatige taken zijn hetzelfde.",
    limitation:
      "Primaire engineeringreferentie. Geen universeel tijdsdoel overgenomen; SOP, delegatie en ROI zijn eigen onderwijsmodellen, geen Google-methodiek of effectgarantie.",
  },
  {
    id: "S24",
    title: "NIST — Generative AI Profile (AI 600-1)",
    url: "https://www.nist.gov/publications/artificial-intelligence-risk-management-framework-generative-artificial-intelligence",
    checkedAt: "2026-12-09",
    supportedClaim:
      "Risico- en betrouwbaarheidsafwegingen horen bij ontwerp, gebruik en evaluatie van generatieve AI.",
    limitation:
      "Primaire profielpagina en abstract gecontroleerd. De tiengevallen-set, stopgrens en zelfreview zijn eigen onderwijskeuzes, geen NIST-certificering of volledige implementatie van het raamwerk.",
  },
  {
    id: "S25",
    title: "AWS Builders’ Library — Making retries safe with idempotent APIs",
    url: "https://aws.amazon.com/builders-library/making-retries-safe-with-idempotent-APIs/",
    checkedAt: "2026-12-09",
    supportedClaim:
      "Expliciete verzoekidentificatie en parameterbetekenis helpen herhaalde bedoelde acties zonder extra effect behandelen.",
    limitation:
      "Primaire conceptreferentie. Geen AWS-aanroep, SDK of integratie gebouwd. De droge proef toont vaste lokale redeneringen en bewijst geen productie-idempotentie.",
  },
);
const leadershipAcademy = registry.academies.find(
  (a) => a.id === "leadership",
)!;
leadershipAcademy.status = "published";
leadershipAcademy.moduleIds = leadershipModules.map((m) => m.id);
leadershipAcademy.sourceIds = ["S26", "S27", "S28", "S14", "S23"];
registry.modules = [
  ...registry.modules.filter((m) => m.academyId !== "leadership"),
  ...leadershipModules.map((m) => ({
    id: m.id,
    academyId: m.academyId,
    weekNumber: m.weekNumber,
    title: m.title,
    status: "published" as const,
    outcomes: m.outcomes,
    lessonIds: m.lessonIds,
    missionId: m.missionId,
    caseStudy: m.caseStudy,
  })),
];
for (const l of leadershipLessons) {
  registry.lessons.push({
    id: l.id,
    moduleId: l.moduleId,
    title: l.title,
    status: "published",
    contentPath: l.contentPath,
    durationMinutes: l.durationMinutes,
    objectives: l.objectives,
    concepts: l.concepts,
    prerequisiteIds: l.prerequisiteIds,
    sourceIds: l.sourceIds,
    quizId: l.quizId,
    scenarioId: l.scenarioId,
  });
  const conceptId = l.concepts[0];
  const reviews = l.review.map(([prompt, options, answer, rationale], i) => ({
    id: `${conceptId}-review-${i + 1}`,
    conceptId,
    prompt: prompt as string,
    options: (options as string[]).map((text, j) => ({
      id: String.fromCharCode(97 + j),
      text,
    })),
    correctOptionId: answer as string,
    rationale: rationale as string,
    difficulty: 2,
  }));
  registry.questions.push(...l.questions, ...reviews);
  registry.concepts.push({
    id: conceptId,
    title: l.conceptTitle,
    lessonId: l.id,
    sourceIds: l.sourceIds,
    reviewQuestionIds: reviews.map((q) => q.id),
  });
  registry.quizzes.push({
    id: l.quizId,
    lessonId: l.id,
    contentVersion: 1,
    questionIds: l.questions.map((q) => q.id),
  });
}
registry.missions.push(
  ...leadershipModules.map((m) => ({
    ...m.mission,
    id: m.missionId,
    moduleId: m.id,
    status: "published" as const,
    ventureRequired: true,
  })),
);
const { questions: leadershipExamQuestions, ...leadershipExamEntry } =
  leadershipExam;
registry.exams.push({ ...leadershipExamEntry, status: "published" });
registry.questions.push(...leadershipExamQuestions);
registry.sources.push(
  {
    id: "S26",
    title: "CCL — Situation–Behavior–Impact and inquiry about intent",
    url: "https://www.ccl.org/articles/leading-effectively-articles/closing-the-gap-between-intent-vs-impact-sbii/",
    checkedAt: "2026-12-13",
    supportedClaim:
      "Feedback kan situatie, observeerbaar gedrag en impact onderscheiden en intentie onderzoeken in plaats van invullen.",
    limitation:
      "Primaire aanbiederspagina. Alleen begripsreferentie; geen effectpercentages, externe cases of volledige methode gekopieerd. Eigen oefeningen, geen CCL-certificering.",
  },
  {
    id: "S27",
    title: "Harvard ISC — Making Strategic Trade-offs",
    url: "https://www.isc.hbs.edu/strategy/creating-a-successful-strategy/Pages/making-strategic-trade-offs.aspx",
    checkedAt: "2026-12-13",
    supportedClaim:
      "Strategie bevat keuzes tussen activiteiten die niet onbeperkt tegelijk verenigbaar zijn.",
    limitation:
      "Primaire conceptpagina. Eigen fictieve afwegingen, doelen- en besliswerkbladen; geen overgenomen bedrijfsvoorbeelden, volledige strategiemethode of effectgarantie.",
  },
  {
    id: "S28",
    title: "Gary Klein — Pre-mortem Method of Risk Assessment",
    url: "https://www.gary-klein.com/premortem",
    checkedAt: "2026-12-13",
    supportedClaim:
      "Een premortem onderzoekt mogelijke kwetsbaarheden vanuit een denkbeeldige mislukking van een voorstel.",
    limitation:
      "Primaire auteurspagina geopend. De vijf eigen risico’s, kwalitatieve kansvelden en signaal-/maatregelbladen zijn eigen onderwijskeuzes, geen nauwkeurige voorspelling of gevalideerde risicoscore.",
  },
);
const capitalAcademy = registry.academies.find((a) => a.id === "capital")!;
capitalAcademy.status = "published";
capitalAcademy.moduleIds = capitalModules.map((m) => m.id);
capitalAcademy.sourceIds = ["S29", "S30", "S31"];
registry.modules = [
  ...registry.modules.filter((m) => m.academyId !== "capital"),
  ...capitalModules.map((m) => ({
    id: m.id,
    academyId: m.academyId,
    weekNumber: m.weekNumber,
    title: m.title,
    status: "published" as const,
    outcomes: m.outcomes,
    lessonIds: m.lessonIds,
    missionId: m.missionId,
    caseStudy: m.caseStudy,
  })),
];
for (const l of capitalLessons) {
  registry.lessons.push({
    id: l.id,
    moduleId: l.moduleId,
    title: l.title,
    status: "published",
    contentPath: l.contentPath,
    durationMinutes: l.durationMinutes,
    objectives: l.objectives,
    concepts: l.concepts,
    prerequisiteIds: l.prerequisiteIds,
    sourceIds: l.sourceIds,
    quizId: l.quizId,
    scenarioId: l.scenarioId,
  });
  const conceptId = l.concepts[0];
  const reviews = l.review.map(([prompt, options, answer, rationale], i) => ({
    id: `${conceptId}-review-${i + 1}`,
    conceptId,
    prompt: prompt as string,
    options: (options as string[]).map((text, j) => ({
      id: String.fromCharCode(97 + j),
      text,
    })),
    correctOptionId: answer as string,
    rationale: rationale as string,
    difficulty: 2,
  }));
  registry.questions.push(...l.questions, ...reviews);
  registry.concepts.push({
    id: conceptId,
    title: l.conceptTitle,
    lessonId: l.id,
    sourceIds: l.sourceIds,
    reviewQuestionIds: reviews.map((q) => q.id),
  });
  registry.quizzes.push({
    id: l.quizId,
    lessonId: l.id,
    contentVersion: 1,
    questionIds: l.questions.map((q) => q.id),
  });
}
registry.missions.push(
  ...capitalModules.map((m) => ({
    ...m.mission,
    id: m.missionId,
    moduleId: m.id,
    status: "published" as const,
    ventureRequired: true,
  })),
);
const { questions: capitalExamQuestions, ...capitalExamEntry } = capitalExam;
registry.exams.push({ ...capitalExamEntry, status: "published" });
registry.questions.push(...capitalExamQuestions);
registry.sources.push(
  {
    id: "S29",
    title: "OpenStax — Net Present Value Method",
    url: "https://openstax.org/books/principles-finance/pages/16-2-net-present-value-npv-method",
    checkedAt: "2026-12-13",
    supportedClaim:
      "NPV vergelijkt contant gemaakte projectkasstromen met de initiële inzet; kasmomenten en rente horen bij de gekozen perioden.",
    limitation:
      "Primaire open leertekst, relevante formule gecontroleerd. Eigen EUR-cases en getallen; geen bedrijfsvoorbeeld of aanbeveling overgenomen. Positieve NPV is binnen het lab geen automatische investeringsgoedkeuring.",
  },
  {
    id: "S30",
    title: "Aswath Damodaran — First Principles",
    url: "https://pages.stern.nyu.edu/~adamodar/New_Home_Page/cfin2E/firstprin.htm",
    checkedAt: "2026-12-13",
    supportedClaim:
      "Een investeringsafweging kijkt naar projectkasstromen, timing en neveneffecten; vereiste opbrengst hangt samen met risico en financiering.",
    limitation:
      "Primaire conceptpagina, aanvulling op S06. De labvoet en alle stromen zijn fictief; geen actuele rendementen, persoonlijke financieringskeuze of volledige waarderingsmethode.",
  },
  {
    id: "S31",
    title: "U.S. SBA — Plan your business / buying a business",
    url: "https://www.sba.gov/counseling/plan-your-business/",
    checkedAt: "2026-12-13",
    supportedClaim:
      "Bij een zakelijke overname zijn beschikbare middelen, operatie, bestaande kasstromen en gericht onderzoek relevant.",
    limitation:
      "Officiële primaire pagina na redirect, relevante overnamesecties gelezen. Geen Amerikaanse of Belgische juridische/fiscale regels, actuele financieringsvoorwaarden of echte documenten overgenomen. Diligencecanvas is een eigen oefenplan.",
  },
);
// MP10 connects new exercises to existing lessons without changing their IDs.
for (const s of registry.scenarios) {
  const l = registry.lessons.find((l) => l.id === s.lessonId);
  if (l && !l.scenarioId) l.scenarioId = s.id;
}
// MP11 adds two learning paths; the seven academy identities stay unchanged.
for (const [id, title, skill, previous] of [
  ["integration", "Integratie", "Gecombineerde bedrijfscases", "capital"],
  ["graduation", "Capstone", "Van baseline naar verdediging", "integration"],
]) {
  registry.academies.push({ id, title, skill, status: "published", moduleIds: integrationModules.filter(m => m.academyId === id).map(m => m.id), sourceIds: [], suggestedAcademyIds: [previous] });
}
registry.modules.push(...integrationModules.map(m => ({ ...m, status: "published" as const })));
for (const l of integrationLessons) {
  registry.lessons.push({ ...l, status: "published" });
  const reviews = l.reviewQuestions.map((q, i) => ({ ...q, id: `${l.id}-review-${i+1}`, prompt: `Herhaal de case: ${q.prompt}` }));
  registry.questions.push(...l.questions, ...reviews);
  registry.concepts.push({ id: l.concepts[0], title: l.conceptTitle, lessonId: l.id, sourceIds: l.sourceIds, reviewQuestionIds: reviews.map(q => q.id) });
  registry.quizzes.push({ id: l.quizId, lessonId: l.id, contentVersion: 1, questionIds: l.questions.map(q => q.id) });
}
registry.missions.push(...integrationModules.map(m => ({ ...m.mission, id: m.missionId, moduleId: m.id, status: "published" as const, ventureRequired: true })));
registry.sources.push(
  { id: "S32", title: "Strategyzer — Business testing", url: "https://www.strategyzer.com/training-programs/mastering-business-testing-how-to-design-and-assess-winning-business-models", checkedAt: "2026-12-17", supportedClaim: "Aannames gericht toetsen met klanten is een manier om onzekerheid over een bedrijfsmodel te onderzoeken.", limitation: "Commerciële trainingspagina na redirect vanaf de Test Card. Alleen deze algemene conceptclaim gecontroleerd; geen lesmateriaal, effectcijfers, kaart of quiz overgenomen. Cases en beslisregels zijn eigen ontwerp." },
  { id: "S33", title: "OpenStax — Contribution margin", url: "https://openstax.org/books/principles-managerial-accounting/pages/3-1-explain-contribution-margin-and-calculate-contribution-margin-per-unit-contribution-margin-ratio-and-total-contribution-margin", checkedAt: "2026-12-17", supportedClaim: "Bijdrage is verkoopprijs min variabele kosten; vaste kosten gelden binnen een relevante capaciteitsrange.", limitation: "Primaire open leertekst, formule en bereik gecontroleerd. De EUR-bedragen en oefeningen zijn origineel en fictief; eigen arbeid, belasting en kasmomenten zijn per case expliciet begrensd." },
);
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
      ...registry.exams,
      ...integratedCases.map(c => ({id: `case-${c.id}`})),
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

export const getExam = (id: string) =>
  registry.exams.find((e) => e.id === id && e.status === "published");
