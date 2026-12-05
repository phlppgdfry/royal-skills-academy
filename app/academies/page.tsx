import Link from "next/link";
import { academies } from "@/lib/content/catalog";
import { Icon } from "@/components/icon";
import { availableLessonCount } from "@/lib/content/registry";

export const metadata = { title: "Het leerpad" };

export default function AcademiesPage() {
  return (
    <div className="page-content">
      <div className="page-intro">
        <h1>
          Zeven vaardigheden.
          <br />
          Eén samenhangend leerpad.
        </h1>
        <p>
          Van een beter klantgesprek naar onderbouwde zakelijke keuzes.
          <br />
          Begin klein en pas wat je leert toe op je eigen onderneming.
        </p>
      </div>
      <div className="curriculum-notice">
        <Icon name="book" />
        <p>
          <strong>De eerste salesles staat voor je klaar.</strong> Het volledige
          jaarpad is gepland; de overige lessen worden stapsgewijs uitgewerkt.
        </p>
      </div>
      <div className="academy-list">
        {academies.map((academy, i) => (
          <Link
            className="academy-row"
            key={academy.id}
            href={`/academies/${academy.id}/`}
          >
            <div className="academy-symbol">
              <Icon name={academy.symbol} size={30} />
            </div>
            <div className="academy-row-content">
              <span className="small muted">
                Domein {i + 1} · Weken {academy.weeks}
              </span>
              <h2>
                {academy.title}
                <span>{academy.skill}</span>
              </h2>
              <p>{academy.description}</p>
            </div>
            <span
              className={
                availableLessonCount(academy.id) > 0
                  ? "status available"
                  : "status"
              }
            >
              {availableLessonCount(academy.id)
                ? `${availableLessonCount(academy.id)} ${availableLessonCount(academy.id) === 1 ? "les" : "lessen"} beschikbaar`
                : "Curriculum gepland"}
            </span>
          </Link>
        ))}
      </div>
      <section className="closing-note">
        <h2>Een planning, geen race.</h2>
        <p>
          De eerste 41 weken richten zich op zeven domeinen. Daarna volgen
          integratiecases en een eindproject. Het jaarpad is een voorstel: je
          werkelijke leertijd en praktijk bepalen het tempo.
        </p>
        <p className="small muted">
          Queen, King en Emperor zijn geïnspireerd op Tai Lopez. De vier
          aanvullende academies zijn onze eigen curriculumuitbreiding.
        </p>
        <Link className="text-link" href="/sources/">
          Lees over de herkomst
        </Link>
      </section>
    </div>
  );
}
