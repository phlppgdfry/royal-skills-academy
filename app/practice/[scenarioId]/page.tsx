import Link from "next/link";
import { notFound } from "next/navigation";
import { SCENARIO_ID, LESSON_ID } from "@/lib/content/catalog";
import { ScenarioRunner } from "@/components/scenario-runner";

export const dynamicParams = false;
export function generateStaticParams() {
  return [{ scenarioId: SCENARIO_ID }];
}
export const metadata = { title: "Oefen het klantgesprek" };

export default async function PracticePage({
  params,
}: {
  params: Promise<{ scenarioId: string }>;
}) {
  const { scenarioId } = await params;
  if (scenarioId !== SCENARIO_ID) notFound();
  return (
    <div className="page-content">
      <Link className="breadcrumb" href={`/learn/${LESSON_ID}/`}>
        Terug naar de salesles
      </Link>
      <div className="page-intro">
        <h1>De sceptische zaakvoerder.</h1>
        <p>
          Oefen een eerste reactie. Ontdek het probleem vóór je een oplossing
          verkoopt.
        </p>
      </div>
      <ScenarioRunner />
    </div>
  );
}
