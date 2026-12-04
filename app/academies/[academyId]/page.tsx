import Link from "next/link";
import { notFound } from "next/navigation";
import { academies, LESSON_ID } from "@/lib/content/catalog";
import { Icon } from "@/components/icon";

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
  const available = academy.id === "queen";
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
          {available ? "1 les beschikbaar" : "Nog geen lessen beschikbaar"}
        </span>
      </div>
      {available ? (
        <section className="module-panel">
          <div className="section-heading">
            <div>
              <p className="section-label">Module 1</p>
              <h2>Kopercontext en luisteren</h2>
            </div>
            <span className="status available">Start hier</span>
          </div>
          <Link href={`/learn/${LESSON_ID}/`} className="lesson-list-item">
            <span className="lesson-index">1</span>
            <div>
              <h3>Eerst begrijpen, dan voorstellen</h3>
              <p>Recent gedrag, echte impact en een passende vervolgstap.</p>
            </div>
            <span className="small muted">15 min theorie</span>
          </Link>
          <p className="small muted">
            De andere elf saleslessen zijn gepland. Ze tellen nog niet mee als
            beschikbare inhoud.
          </p>
        </section>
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
