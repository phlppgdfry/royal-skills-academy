import Link from "next/link";
import { notFound } from "next/navigation";
import { academies, LESSON_ID } from "@/lib/content/catalog";
import { Icon } from "@/components/icon";
import {
  registry,
  publishedLessons,
  availableLessonCount,
} from "@/lib/content/registry";

export const dynamicParams = false;
export function generateStaticParams() {
  return academies.map((academy) => ({ academyId: academy.id }));
}

export default async function AcademyPage({
  params,
}: {
  params: Promise<{ academyId: string }>;
}) {
  const { academyId } = await params;
  const academy = academies.find((item) => item.id === academyId);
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
              <p className="small muted">
                Alleen volledig gepubliceerde lessen tellen als beschikbaar. De
                verdere opleiding blijft gepland.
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
