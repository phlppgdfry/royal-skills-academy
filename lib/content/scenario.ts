import { SCENARIO_ID } from "./catalog";
import {
  scenarios,
  type ScenarioEntry,
  type ScenarioStep,
} from "./scenario-catalog";
export type { ScenarioNode, ScenarioStep } from "./scenario-catalog";
export const getScenario = (id: string) => scenarios.find((s) => s.id === id);
export const scenario = getScenario(SCENARIO_ID)!;
export function validPartialScenarioPath(value: unknown, id: string): value is ScenarioStep[] {
  const scenario = getScenario(id);
  if (!scenario || !Array.isArray(value) || value.length > 50) return false;
  let nodeId = scenario.initialNodeId;
  for (const step of value) {
    if (!step || typeof step !== "object" || step.nodeId !== nodeId) return false;
    const choice = scenario.nodes.find(n => n.id === nodeId)?.choices.find(c => c.id === step.choiceId);
    if (!choice) return false;
    nodeId = choice.nextNodeId;
  }
  return true;
}
export function validScenarioPath(steps: ScenarioStep[], id = SCENARIO_ID) {
  const scenario = getScenario(id);
  if (!scenario || steps.length === 0 || steps.length > 50) return false;
  let nodeId = scenario.initialNodeId;
  for (const step of steps) {
    if (step.nodeId !== nodeId) return false;
    const node = scenario.nodes.find((n) => n.id === nodeId);
    if (!node || node.terminal) return false;
    const choice = node.choices.find((c) => c.id === step.choiceId);
    if (!choice) return false;
    nodeId = choice.nextNodeId;
  }
  return scenario.nodes.find((n) => n.id === nodeId)?.terminal === true;
}
export function scenarioGraphErrors(s: ScenarioEntry) {
  const errors: string[] = [],
    nodes = new Map(s.nodes.map((n) => [n.id, n]));
  if (s.nodes.length > 50)
    errors.push("Te veel nodes voor een begrensd scenario.");
  if (nodes.size !== s.nodes.length || !nodes.has(s.initialNodeId))
    errors.push("Startnode of dubbele node-ID ongeldig.");
  for (const n of s.nodes) {
    if (
      !n.text.trim() ||
      (n.terminal ? n.choices.length !== 0 : n.choices.length === 0)
    )
      errors.push("Tekst of eindstatus ongeldig.");
    if (new Set(n.choices.map((c) => c.id)).size !== n.choices.length)
      errors.push("Dubbele keuze-ID.");
    for (const c of n.choices)
      if (!nodes.has(c.nextNodeId) || !c.text.trim() || !c.feedback.trim())
        errors.push("Overgang of feedback ontbreekt.");
  }
  const seen = new Set<string>(),
    active = new Set<string>();
  const visit = (id: string, depth: number) => {
    if (active.has(id)) {
      errors.push("Cyclus in scenario.");
      return;
    }
    if (depth > 50) {
      errors.push("Pad langer dan opslaglimiet.");
      return;
    }
    if (seen.has(id)) return;
    const n = nodes.get(id);
    if (!n) return;
    active.add(id);
    n.choices.forEach((c) => visit(c.nextNodeId, depth + 1));
    active.delete(id);
    seen.add(id);
  };
  visit(s.initialNodeId, 0);
  if (seen.size !== nodes.size) errors.push("onbereikbare nodes.");
  if (nodes.get(s.initialNodeId)?.terminal || !s.nodes.some((n) => n.terminal))
    errors.push("Begin of einde onbruikbaar.");
  return errors;
}
