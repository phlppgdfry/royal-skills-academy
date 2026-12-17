import Link from "next/link";
import { notFound } from "next/navigation";
import { getLesson } from "@/lib/content/lesson";
import { registry, publishedLessons } from "@/lib/content/registry";
import { Markdown } from "@/components/markdown";
import { Quiz, ReadAction, Reflection } from "@/components/lesson-interactions";
import { Icon } from "@/components/icon";

export const dynamicParams = false;
export function generateStaticParams() {
  return publishedLessons().map((lesson) => ({ lessonId: lesson.id }));
}
export async function generateMetadata({
  params,
}: {
  params: Promise<{ lessonId: string }>;
}) {
  const { lessonId } = await params;
  return {
    title:
      publishedLessons().find((l) => l.id === lessonId)?.title ?? "Academyles",
  };
}

export default async function LessonPage({
  params,
}: {
  params: Promise<{ lessonId: string }>;
}) {
  const { lessonId } = await params;
  if (!publishedLessons().some((lesson) => lesson.id === lessonId)) notFound();
  const lesson = getLesson(lessonId);
  const learningModule = registry.modules.find(
    (m) => m.id === lesson.moduleId,
  )!;
  const academy = registry.academies.find(
    (a) => a.id === learningModule.academyId,
  )!;
  const list = publishedLessons().filter((l) =>
    academy.moduleIds.includes(l.moduleId),
  );
  const index = list.findIndex((l) => l.id === lessonId);
  const next = list[index + 1];
  return (
    <div className="page-content lesson-page">
      <Link className="breadcrumb" href={`/academies/${academy.id}/`}>
        {academy.title} Academy · {academy.skill}
      </Link>
      <header className="lesson-header">
        <h1>{lesson.title}</h1>
        <p className="lead">{lesson.objectives.join(" · ")}</p>
        <div className="metadata-line">
          <span>
            <Icon name="clock" size={17} />
            {lesson.durationMinutes} minuten theorie
          </span>
          <span>
            Les {index + 1} · Week {learningModule.weekNumber}
          </span>
          <span>Eigen les · {lesson.sourceIds.join(", ")}</span>
        </div>
      </header>
      <nav className="lesson-jump-links" aria-label="Onderdelen van deze les">
        <a href="#theory">Theorie</a>
        <a href="#quiz">Quiz</a>
        {lesson.scenarioId && (
          <Link href={`/practice/${lesson.scenarioId}/`}>Scenario oefenen</Link>
        )}
        <a href="#mission">Praktijkactie</a>
      </nav>
      <article id="theory" className="prose">
        {lesson.theory.map((section, i) => (
          <section
            className={i === 0 ? "objectives-box" : undefined}
            key={section.title}
          >
            <h2>{section.title}</h2>
            <Markdown text={section.markdown} />
          </section>
        ))}
        <ReadAction lessonId={lesson.id} />
      </article>
      <Quiz quizId={lesson.quizId!} scenarioId={lesson.scenarioId} />
      <section className="mission-panel" id="mission">
        <div className="section-heading">
          <div>
            <p className="section-label">Toepassen</p>
            <h2>Je praktijkactie</h2>
          </div>
          <Icon name="chat" size={28} />
        </div>
        <Markdown text={lesson.mission.markdown} />
        <p className="small muted">
          Dit is een voorgenomen actie. De website registreert geen automatisch
          gevoerde gesprekken of behaalde omzet.
        </p>
        <Reflection lessonId={lesson.id} />
        <details className="lesson-reference">
          <summary>Vragen voor je terugblik en herhaling</summary>
          <Markdown text={lesson.review.markdown} />
        </details>
        <details className="lesson-reference">
          <summary>Naslag: beslisoefening en zelfreview</summary>
          <Markdown text={lesson.exercise.markdown} />
          <p>
            {academy.id === "financial"
              ? "Zelfbeoordeling: kloppen formule, eenheid, kostenafbakening en periode? Welke invoer is onzeker en wat verandert daardoor aan je besluit?"
              : academy.id === "leverage"
                ? "Zelfbeoordeling: zijn taakgrens, eigenaar, kwaliteitscontrole, kosten en terugval concreet? Welke observatie ontbreekt nog?"
                : academy.id === "leadership"
                  ? "Zelfbeoordeling: welk doel, bewijs, belang en alternatief heb je afgewogen? Houd oorspronkelijke aannames en latere uitkomst apart."
                  : academy.id === "capital"
                    ? "Zelfbeoordeling: zijn perioden, kasstromen, inzet, tijd en alternatieven expliciet? Welke aanname of kasgrens verandert de keuze?"
                    : ["integration", "graduation"].includes(academy.id) ? "Zelfbeoordeling: sluiten probleem, aanbod, uitvoering en middelen op elkaar aan? Benoem je bewijs, aannames, beste alternatief en een herzieningssignaal." : "Zelfbeoordeling: stelde je een concrete vraag, onderzocht je de kopercontext en vermeed je onbewezen claims? Wat zou je anders doen?"}
          </p>
        </details>
      </section>
      <div className="lesson-footer">
        <Link href="/sources/">Bronnen en grenzen</Link>
        <Link
          href={
            academy.id === "king"
              ? "/labs/marketing/"
              : academy.id === "emperor"
                ? "/labs/product/"
                : academy.id === "financial"
                  ? "/labs/finance/"
                  : academy.id === "leverage"
                    ? "/labs/systems/"
                    : academy.id === "leadership"
                      ? "/labs/leadership/"
                      : academy.id === "capital"
                        ? "/labs/capital/"
                        : academy.id === "integration" ? "/cases/" : academy.id === "graduation" ? "/capstone/" : "/worksheets/"
          }
        >
          Werkbladen
        </Link>
        {index > 0 && (
          <Link href={`/learn/${list[index - 1].id}/`}>Vorige les</Link>
        )}
        <Link href="/ventures/">Bewijs bij je weekmissie</Link>
        <Link
          href={next ? `/learn/${next.id}/` : academy.id === "integration" ? "/academies/graduation/" : academy.id === "graduation" ? "/capstone/" : `/exam/${academy.id}/`}
          className="button button-primary"
        >
          {next
            ? `Volgende les: ${next.title}`
            : academy.id === "integration" ? "Begin je capstone" : academy.id === "graduation" ? "Werk je capstonedossier af" : `Naar het ${academy.title}-examen`}
        </Link>
      </div>
    </div>
  );
}
