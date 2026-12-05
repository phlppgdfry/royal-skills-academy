import Link from "next/link";
import { notFound } from "next/navigation";
import { getLesson } from "@/lib/content/lesson";
import { publishedLessons } from "@/lib/content/registry";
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
      publishedLessons().find((l) => l.id === lessonId)?.title ?? "Salesles",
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
  const list = publishedLessons();
  const index = list.findIndex((l) => l.id === lessonId);
  const next = list[index + 1];
  return (
    <div className="page-content lesson-page">
      <Link className="breadcrumb" href="/academies/queen/">
        Queen Academy · Sales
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
            Les {index + 1} · Week {Math.floor(index / 3) + 1}
          </span>
          <span>Eigen les · {lesson.sourceIds.join(", ")}</span>
        </div>
      </header>
      <nav className="lesson-jump-links" aria-label="Onderdelen van deze les">
        <a href="#theory">Theorie</a>
        <a href="#quiz">Quiz</a>
        {lesson.scenarioId && (
          <Link href={`/practice/${lesson.scenarioId}/`}>Gesprek oefenen</Link>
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
            Zelfbeoordeling: stelde je een concrete vraag, onderzocht je de
            kopercontext en vermeed je onbewezen claims? Wat zou je anders doen?
          </p>
        </details>
      </section>
      <div className="lesson-footer">
        <Link href="/sources/">Bronnen en grenzen</Link>
        <Link href="/worksheets/">Werkbladen</Link>
        {index > 0 && (
          <Link href={`/learn/${list[index - 1].id}/`}>Vorige les</Link>
        )}
        <Link href="/ventures/">Bewijs bij je weekmissie</Link>
        <Link
          href={next ? `/learn/${next.id}/` : "/exam/queen/"}
          className="button button-primary"
        >
          {next ? `Volgende les: ${next.title}` : "Naar het Queen-examen"}
        </Link>
      </div>
    </div>
  );
}
