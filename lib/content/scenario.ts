import seeds from "../../examples/sales-scenarios.json";
import { SCENARIO_ID } from "./catalog";

export const scenario = seeds.scenarios.find(
  (item) => item.id === SCENARIO_ID,
)!;
export type ScenarioNode = (typeof scenario.nodes)[number];
export type ScenarioStep = { nodeId: string; choiceId: string };

export const getScenario = (id: string) =>
  seeds.scenarios.find((s) => s.id === id);

export function validScenarioPath(steps: ScenarioStep[], id = SCENARIO_ID) {
  const scenario = getScenario(id);
  if (!scenario) return false;
  let nodeId = scenario.initialNodeId;
  if (steps.length < 2 || steps.length > 10) return false;
  for (const step of steps) {
    if (step.nodeId !== nodeId) return false;
    const node = scenario.nodes.find((item) => item.id === nodeId);
    const choice = node?.choices.find((item) => item.id === step.choiceId);
    if (!choice) return false;
    nodeId = choice.nextNodeId;
  }
  return scenario.nodes.find((item) => item.id === nodeId)?.terminal === true;
}
