export const LESSON_ID = "queen-q01";
export const QUIZ_ID = "queen-q01-quiz";
export const SCENARIO_ID = "skeptical-buyer";

export const academies = [
  {
    id: "queen",
    title: "Queen",
    skill: "Sales",
    description:
      "Begrijp de koper. Voer betere gesprekken en maak een relevant aanbod.",
    weeks: "1–4",
    lessons: 12,
    symbol: "queen",
  },
  {
    id: "king",
    title: "King",
    skill: "Marketing",
    description:
      "Verbind de juiste doelgroep, een geloofwaardige boodschap en een passend kanaal.",
    weeks: "5–8",
    lessons: 12,
    symbol: "king",
  },
  {
    id: "emperor",
    title: "Emperor",
    skill: "Product",
    description:
      "Ontdek welk probleem het waard is om op te lossen, voordat je meer bouwt.",
    weeks: "9–13",
    lessons: 15,
    symbol: "crown",
  },
  {
    id: "financial",
    title: "Financial",
    skill: "Financial intelligence",
    description:
      "Leer winst, cashflow en de aannames achter je cijfers begrijpen.",
    weeks: "14–19",
    lessons: 18,
    symbol: "chart",
  },
  {
    id: "leverage",
    title: "Leverage",
    skill: "AI & systemen",
    description:
      "Organiseer werk slimmer, met kwaliteit, controle en een betrouwbaar foutpad.",
    weeks: "20–25",
    lessons: 18,
    symbol: "systems",
  },
  {
    id: "leadership",
    title: "Leadership",
    skill: "Strategisch leiderschap",
    description: "Kies richting, maak afwegingen en organiseer de uitvoering.",
    weeks: "26–33",
    lessons: 24,
    symbol: "compass",
  },
  {
    id: "capital",
    title: "Capital",
    skill: "Kapitaalallocatie",
    description:
      "Weeg tijd en geld af tussen kansen, risico’s en alternatieven.",
    weeks: "34–41",
    lessons: 24,
    symbol: "castle",
  },
] as const;

export const questions = [
  {
    id: "queen-q01-1",
    conceptId: "recent-behavior",
    prompt:
      "Welke openingsvraag levert waarschijnlijk het meest concrete startpunt?",
    options: [
      { id: "a", text: "Zou je een AI-assistent kopen?" },
      {
        id: "b",
        text: "Kun je vertellen hoe je de laatste vergelijkbare vraag hebt afgehandeld?",
      },
      { id: "c", text: "Je wilt toch ook efficiënter werken?" },
    ],
    correctOptionId: "b",
    rationale:
      "B nodigt uit tot een gebeurtenis. A vraagt om een voorspelling zonder context. C stuurt naar instemming en onderzoekt weinig.",
  },
  {
    id: "queen-q01-2",
    conceptId: "evidence",
    prompt: "Een klant zegt: ‘Dit kost ons ongeveer vier uur.’ Wat noteer je?",
    options: [
      { id: "a", text: "Vier bewezen bespaarde uren na installatie." },
      { id: "b", text: "Minstens vier uur structurele verspilling." },
      {
        id: "c",
        text: "Een schatting die we nog moeten uitsplitsen en controleren.",
      },
    ],
    correctOptionId: "c",
    rationale:
      "C bewaart de onzekerheid. A neemt het effect van een oplossing aan; B noemt bestaand werk verspilling zonder analyse.",
  },
  {
    id: "queen-q01-3",
    conceptId: "next-step",
    prompt:
      "Er is een mogelijk probleem maar de impact is onbekend. Wat past het best?",
    options: [
      {
        id: "a",
        text: "Een kleine afgesproken observatie voorstellen met meetdoel.",
      },
      {
        id: "b",
        text: "Een jaarcontract adviseren omdat urgentie belangrijk is.",
      },
      { id: "c", text: "Stellen dat AI altijd minstens 30% bespaart." },
    ],
    correctOptionId: "a",
    rationale:
      "A past de stap aan het bewijs aan. B is te vroeg; C introduceert een ongefundeerde claim.",
  },
] as const;

export type Question = (typeof questions)[number];

export const sourceLinks = [
  {
    id: "S01",
    title: "Tai Lopez bij Russell Brunson",
    description:
      "Oorspronkelijke afleveringpagina; de audio is hier niet onafhankelijk gecontroleerd.",
    url: "https://www.russellbrunson.com/blog/curiosity-copy-and-fast-execution-marketing-lessons-from-tai-lopez-marketing-ep-56",
  },
  {
    id: "S02",
    title: "Transcript van het Royal Skills-model",
    description:
      "Secundair transcript, rond 28:51–30:25. De begripskoppeling komt hieruit; transcripties kunnen fouten bevatten.",
    url: "https://podscripts.co/podcasts/the-russell-brunson-show/curiosity-copy-and-fast-execution-marketing-lessons-from-tai-lopez-marketing-ep-56",
  },
  {
    id: "S04",
    title: "HubSpot Academy — Inbound Sales",
    description:
      "Verdieping over kopercontext en verkennende gesprekken. De les, oefeningen en quiz in deze Academy zijn origineel geschreven.",
    url: "https://academy.hubspot.com/courses/inbound-sales",
  },
] as const;

export const learningPaths = [
  { id: "integration", title: "Integratie", skill: "Gecombineerde bedrijfscases", description: "Verbind zeven domeinen in zeven originele bedrijfscases.", weeks: "42–48", lessons: 21, symbol: "compass" },
  { id: "graduation", title: "Capstone", skill: "Van baseline naar verdediging", description: "Bouw een eerlijk dossier met bronnen, praktijkbewijs en een onderbouwd vervolgbesluit.", weeks: "49–52", lessons: 12, symbol: "castle" },
] as const;
export const allLearningPaths = [...academies, ...learningPaths];
