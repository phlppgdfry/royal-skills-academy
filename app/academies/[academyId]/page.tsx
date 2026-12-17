import Link from "next/link";
import { notFound } from "next/navigation";
import { allLearningPaths, LESSON_ID } from "@/lib/content/catalog";
import { Icon } from "@/components/icon";
import {
  registry,
  publishedLessons,
  availableLessonCount,
} from "@/lib/content/registry";

export const dynamicParams = false;
export function generateStaticParams() {
  return allLearningPaths.map((academy) => ({ academyId: academy.id }));
}

export default async function AcademyPage({
  params,
}: {
  params: Promise<{ academyId: string }>;
}) {
  const { academyId } = await params;
  const academy = allLearningPaths.find((item) => item.id === academyId);
  if (!academy) notFound();
  const count = availableLessonCount(academy.id);
  const available = count > 0;
  const modules = registry.modules.filter(
    (entry) =>
      entry.academyId === academy.id &&
      publishedLessons().some((lesson) => lesson.moduleId === entry.id),
  );
  return (
    <div className="page-content">
      <Link href="/academies/" className="breadcrumb">
        Alle academies
      </Link>
      <div className="academy-detail-heading">
        <div className="academy-symbol">
          <Icon name={academy.symbol} size={36} />
        </div>
        <div>
          <h1>{academy.title} Academy</h1>
          <p>{academy.skill}</p>
        </div>
      </div>
      <p className="lead narrow">{academy.description}</p>
      <div className="metadata-line">
        <span>Voorstel: weken {academy.weeks}</span>
        <span>{academy.lessons} lessen gepland</span>
        <span>
          {available
            ? `${count} ${count === 1 ? "les" : "lessen"} beschikbaar`
            : "Nog geen lessen beschikbaar"}
        </span>
      </div>
      {available ? (
        <>
          {academyId === "queen" && (
            <p className="button-row">
              <Link className="button button-secondary" href="/worksheets/">
                Vier werkbladen
              </Link>
              <Link className="button button-primary" href="/exam/queen/">
                Queen-examen
              </Link>
            </p>
          )}
          {academyId === "king" && (
            <p className="button-row">
              <Link className="button button-secondary" href="/labs/marketing/">
                Marketing Lab
              </Link>
              <Link className="button button-primary" href="/exam/king/">
                King-examen
              </Link>
            </p>
          )}
          {academyId === "emperor" && (
            <p className="button-row">
              <Link className="button button-secondary" href="/labs/product/">
                Product Lab
              </Link>
              <Link className="button button-primary" href="/exam/emperor/">
                Emperor-examen
              </Link>
            </p>
          )}
          {academyId === "financial" && (
            <p className="button-row">
              <Link className="button button-secondary" href="/labs/finance/">
                Finance Lab
              </Link>
              <Link className="button button-primary" href="/exam/financial/">
                Financial-examen
              </Link>
            </p>
          )}
          {academyId === "leverage" && (
            <p className="button-row">
              <Link className="button button-secondary" href="/labs/systems/">
                Systemenwerkplaats
              </Link>
              <Link className="button button-primary" href="/exam/leverage/">
                Leverage-examen
              </Link>
            </p>
          )}
          {academyId === "leadership" && (
            <p className="button-row">
              <Link
                className="button button-secondary"
                href="/labs/leadership/"
              >
                Besliswerkplaats
              </Link>
              <Link className="button button-primary" href="/exam/leadership/">
                Leadership-examen
              </Link>
            </p>
          )}
          {academyId === "capital" && (
            <p className="button-row">
              <Link className="button button-secondary" href="/labs/capital/">
                Allocatiewerkplaats
              </Link>
              <Link className="button button-primary" href="/exam/capital/">
                Capital-examen
              </Link>
            </p>
          )}
          {modules.map((entry) => (
            <section className="module-panel" key={entry.id}>
              <div className="section-heading">
                <h2>{entry.title}</h2>
                <span className="status available">Beschikbaar</span>
              </div>
              {publishedLessons()
                .filter((lesson) => lesson.moduleId === entry.id)
                .map((lesson, i) => (
                  <Link
                    href={`/learn/${lesson.id}/`}
                    className="lesson-list-item"
                    key={lesson.id}
                  >
                    <span className="lesson-index">{i + 1}</span>
                    <div>
                      <h3>{lesson.title}</h3>
                      <p>{lesson.objectives.join(". ")}.</p>
                    </div>
                    <span className="small muted">
                      {lesson.durationMinutes} min theorie
                    </span>
                  </Link>
                ))}
              {entry.caseStudy && (
                <details className="lesson-reference">
                  <summary>Modulecase · {entry.caseStudy.title}</summary>
                  <p>{entry.caseStudy.context}</p>
                  <ul>
                    {entry.caseStudy.questions.map((q) => (
                      <li key={q}>{q}</li>
                    ))}
                  </ul>
                  <details>
                    <summary>Vergelijk je redenering</summary>
                    <p>{entry.caseStudy.reasoning}</p>
                  </details>
                </details>
              )}
              <Link className="text-link" href="/ventures/">
                Weekmissie:{" "}
                {registry.missions.find((m) => m.id === entry.missionId)?.title}
              </Link>
              <p className="small muted">
                Week {Number(entry.id.slice(-2))} · Drie lessen, oefening en
                praktijkbewijs. Kies een haalbaar eigen tempo.
              </p>
            </section>
          ))}
        </>
      ) : (
        <section className="empty-panel">
          <Icon name="book" size={36} />
          <h2>Dit onderdeel wordt nog uitgewerkt.</h2>
          <p>
            De doelen en weekindeling zijn voorbereid. Er staat hier nog geen
            volledige opleiding klaar.
          </p>
          <Link className="button button-primary" href={`/learn/${LESSON_ID}/`}>
            Begin met de beschikbare salesles
          </Link>
        </section>
      )}
    </div>
  );
}
