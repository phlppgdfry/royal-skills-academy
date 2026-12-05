import Link from "next/link";
import { notFound } from "next/navigation";
import { SCENARIO_ID } from "@/lib/content/catalog";
import { getLesson } from "@/lib/content/lesson";
import { publishedLessons } from "@/lib/content/registry";
import { Markdown } from "@/components/markdown";
import { Quiz, ReadAction, Reflection } from "@/components/lesson-interactions";
import { Icon } from "@/components/icon";

export const dynamicParams = false;
export function generateStaticParams() {
  return publishedLessons().map((lesson) => ({ lessonId: lesson.id }));
}
export const metadata = { title: "Eerst begrijpen, dan voorstellen" };

export default async function LessonPage({
  params,
}: {
  params: Promise<{ lessonId: string }>;
}) {
  const { lessonId } = await params;
  if (!publishedLessons().some((lesson) => lesson.id === lessonId)) notFound();
  const lesson = getLesson(lessonId);
  return (
    <div className="page-content lesson-page">
      <Link className="breadcrumb" href="/academies/queen/">
        Queen Academy · Sales
      </Link>
      <header className="lesson-header">
        <h1>{lesson.title}</h1>
        <p className="lead">Een beter gesprek begint met een oprechte vraag.</p>
        <div className="metadata-line">
          <span>
            <Icon name="clock" size={17} />
            15 minuten theorie
          </span>
          <span>Les 1</span>
          <span>Eigen les · bron S04</span>
        </div>
      </header>
      <nav className="lesson-jump-links" aria-label="Onderdelen van deze les">
        <a href="#theory">Theorie</a>
        <a href="#quiz">Quiz</a>
        <Link href={`/practice/${SCENARIO_ID}/`}>Gesprek oefenen</Link>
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
      <Quiz
        quizId={lesson.quizId!}
        scenarioId={lesson.scenarioId ?? SCENARIO_ID}
      />
      <section className="mission-panel" id="mission">
        <div className="section-heading">
          <div>
            <p className="section-label">Toepassen</p>
            <h2>Je eerste praktijkactie</h2>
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
          <summary>Naslag: een mogelijke reactie op de zaakvoerder</summary>
          <Markdown text={lesson.exercise.markdown} />
          <p>
            Zelfbeoordeling: stelde je een concrete vraag, onderzocht je de
            kopercontext en vermeed je onbewezen claims? Wat zou je anders doen?
          </p>
        </details>
      </section>
      <div className="lesson-footer">
        <Link href="/sources/">Bron S04 en inhoudelijke herkomst</Link>
        <Link
          href={`/practice/${SCENARIO_ID}/`}
          className="button button-primary"
        >
          Oefen het gesprek
        </Link>
      </div>
    </div>
  );
}
