import seeds from "../../examples/sales-scenarios.json";
import additions from "../../simulations/scenarios.json";
export const domainNames: Record<string, string> = {
  queen: "Sales",
  king: "Marketing",
  emperor: "Product",
  financial: "Finance",
  leverage: "Systemen",
  leadership: "Leiderschap",
  capital: "Allocatie",
};
export type ScenarioStep = { nodeId: string; choiceId: string };
export type ScenarioNode = {
  id: string;
  speaker: string;
  text: string;
  terminal: boolean;
  choices: { id: string; text: string; feedback: string; nextNodeId: string }[];
};
export type ScenarioEntry = {
  id: string;
  title: string;
  mode: string;
  kind: string;
  goal: string;
  context: string;
  domain: string;
  difficulty: number;
  lessonId: string;
  rubricId: string;
  initialNodeId: string;
  nodes: ScenarioNode[];
  reflectionPrompts: string[];
  scoringNote: string;
  sourceIds: string[];
};
const salesLessons: Record<string, string> = {
  "skeptical-buyer": "queen-q01",
  "unknown-impact": "queen-q04",
  "price-objection": "queen-q08",
  "respectful-no": "queen-q11",
};
export const scenarios: ScenarioEntry[] = [
  ...seeds.scenarios.map((s) => ({
    ...s,
    domain: "queen",
    difficulty: s.id === "skeptical-buyer" ? 1 : 2,
    lessonId: salesLessons[s.id],
    sourceIds: ["S04"],
    context:
      "Originele fictieve B2B-oefencase. De zaakvoerder noemt alleen de informatie in het gesprek. Klanten, besparingen, budget en koopbereidheid zijn niet vooraf bewezen.",
  })),
  ...additions,
];
export const scenarioRubric = (s: ScenarioEntry) => [
  {
    id: "evidence",
    title: "Waarneming en aannames",
    guide: s.reflectionPrompts[0],
  },
  {
    id: "tradeoff",
    title: "Afweging en begrenzing",
    guide: s.reflectionPrompts[1],
  },
  {
    id: "next",
    title: "Passende volgende stap",
    guide: s.reflectionPrompts[2],
  },
];
