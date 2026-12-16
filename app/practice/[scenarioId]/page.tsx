import Link from "next/link";
import { notFound } from "next/navigation";
import { registry } from "@/lib/content/registry";
import { ScenarioRunner } from "@/components/scenario-runner";

export const dynamicParams = false;
export function generateStaticParams() {
  return registry.scenarios
    .filter((s) => s.status === "published")
    .map((s) => ({ scenarioId: s.id }));
}
export const metadata = { title: "Scenario-oefening" };

export default async function PracticePage({
  params,
}: {
  params: Promise<{ scenarioId: string }>;
}) {
  const { scenarioId } = await params;
  const scenario = registry.scenarios.find(
    (s) => s.id === scenarioId && s.status === "published",
  );
  if (!scenario) notFound();
  return (
    <div className="page-content">
      <Link className="breadcrumb" href={`/learn/${scenario.lessonId}/`}>
        Terug naar de bijbehorende les
      </Link>
      <div className="page-intro">
        <h1>{scenario.title}</h1>
        <p>
          {scenario.goal}. Fictieve keuzeoefening met vooraf geschreven
          feedback.
        </p>
      </div>
      <ScenarioRunner scenarioId={scenarioId} />
    </div>
  );
}
