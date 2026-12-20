"use client";
import { capitalNotes } from "@/lib/capital/drafts";
import { leadershipHistory } from "@/lib/leadership/journal";
import { workshopNotes } from "@/lib/leverage/workshop";

import Link from "next/link";
import { financeNotes } from "@/lib/finance/draft";
import { productNotes } from "@/lib/product/drafts";
import { getMarketingNotes } from "@/lib/marketing/drafts";
import { examResult, examHistory, type ExamEvent } from "@/lib/progress/exam";
import { useState } from "react";
import { registry } from "@/lib/content/registry";
import { academyProgress, totalXP } from "@/lib/progress/model";
import { useProgress } from "./progress-provider";

function ExamSummary({ examId }: { examId: string }) {
  const { progress } = useProgress();
  const exam = registry.exams.find((e) => e.id === examId)!;
  const attempts = progress.events
    .filter(
      (e): e is ExamEvent =>
        e.type === "exam-submitted" && e.entityId === examId,
    );
  const history = examHistory(attempts), latest = history.latest, practical = history.latestPractical;
  const state = latest && examResult(latest);
  const practicalState = practical && examResult(practical);
  return (
    <section className="module-panel">
      <h2>
        {registry.academies.find((a) => a.id === exam.academyId)!.title}-examen
      </h2>
      <p>
        Kennis:{" "}
        {latest
          ? `${latest.payload.correctCount}/${latest.payload.totalCount}${state?.knowledgePassed ? " · richtdrempel gehaald" : " · nog oefenen"}`
          : "nog niet getoetst"}
        .
      </p>
      <p>
        Praktijk:{" "}
        {practical
          ? practicalState?.practicalPassed
            ? "ingevulde zelfreview voldoet aan de richtdrempel"
            : "zelfreview vraagt gerichte oefening"
          : "nog niet bewaard"}
        . Zelfbeoordeling, geen onafhankelijke certificering.
      </p>
      <Link className="text-link" href={`/exam/${exam.academyId}/`}>
        Naar examen en historiek
      </Link>
    </section>
  );
}

export function ProgressDashboard() {
  const { progress, status } = useProgress();
  const [view, setView] = useState<"tree" | "list">("tree");
  if (status === "loading") return <p>Je voortgang laden…</p>;
  const attempts = progress.events.filter((e) => e.type === "quiz-submitted");
  const latest = attempts.slice(-10).reverse();
  return (
    <>
      <div className="curriculum-notice">
        <p>
          <strong>{totalXP(progress)} XP uit unieke leeracties.</strong> Dit is
          geen totaalscore voor je ondernemerschap. Kennis, oefening en praktijk
          staan apart.
        </p>
      </div>
      {registry.exams
        .filter((e) => e.status === "published")
        .map((e) => (
          <ExamSummary key={e.id} examId={e.id} />
        ))}
      <section className="module-panel">
        <h2>Marketing Lab</h2>
        <p>
          {
            getMarketingNotes(
              progress.notes,
              progress.profile.activeVentureId ?? "",
            ).length
          }{" "}
          werkbladen bewaard voor je huidige focusventure. Concepten en
          zelfreviews zijn geen uitgevoerde campagne of gevalideerde klantvraag.
        </p>
        <Link className="text-link" href="/labs/marketing/">
          Naar positionering en experimentplan
        </Link>
      </section>
      <section className="module-panel">
        <h2>Product Lab</h2>
        <p>
          {
            productNotes(progress.notes, progress.profile.activeVentureId ?? "")
              .length
          }{" "}
          werkbladen voor je focusventure. Bewaarde criteria, resultaten en
          besluiten blijven afzonderlijk; een ingevuld plan is niet uitgevoerd.
        </p>
        <Link className="text-link" href="/labs/product/">
          Naar aannames, proefplan en versielog
        </Link>
      </section>
      <section className="module-panel">
        <h2>Finance Lab</h2>
        <p>
          {
            financeNotes(progress.notes, progress.profile.activeVentureId ?? "")
              .length
          }{" "}
          rekenblad(en) voor je focusventure. Winst, kas en aannames blijven
          apart; dit is geen professionele financiële goedkeuring.
        </p>
        <Link className="text-link" href="/labs/finance/">
          Naar scenario’s en kasplan
        </Link>
      </section>
      <section className="module-panel">
        <h2>Systemenwerkplaats</h2>
        <p>
          {
            workshopNotes(
              progress.notes,
              progress.profile.activeVentureId ?? "",
            ).length
          }{" "}
          werkbladen voor je focusventure. Plannen, zelfreview en gerapporteerde
          uitkomsten blijven onderscheiden; er draait geen model of
          bedrijfsproces.
        </p>
        <Link className="text-link" href="/labs/systems/">
          Naar proces, SOP en evaluatie
        </Link>
      </section>
      <section className="module-panel">
        <h2>Besliswerkplaats</h2>
        <p>
          {
            leadershipHistory(
              progress.events,
              progress.profile.activeVentureId ?? "",
            ).length
          }{" "}
          vastleggingen voor je focusventure. Oorspronkelijke afweging en latere
          review blijven afzonderlijk; dit meet geen leiderschapsniveau.
        </p>
        <Link className="text-link" href="/labs/leadership/">
          Naar besluiten en reviewlog
        </Link>
      </section>
      <section className="module-panel">
        <h2>Allocatiewerkplaats</h2>
        <p>
          {
            capitalNotes(progress.notes, progress.profile.activeVentureId ?? "")
              .length
          }{" "}
          werkbladen voor je focusventure. Scenario’s zijn aannames; positieve
          NPV is geen professionele goedkeuring.
        </p>
        <Link className="text-link" href="/labs/capital/">
          Naar alternatieven en memo
        </Link>
      </section>
      <div className="section-heading">
        <h2>Jouw skill tree</h2>
        <div className="view-toggle" aria-label="Weergave">
          <button
            aria-pressed={view === "tree"}
            onClick={() => setView("tree")}
          >
            Skill tree
          </button>
          <button
            aria-pressed={view === "list"}
            onClick={() => setView("list")}
          >
            Lijst
          </button>
        </div>
      </div>
      <p className="muted">
        De volgorde is aanbevolen. Beschikbare lessen blijven altijd
        toegankelijk, ook zonder alle voorwaarden.
      </p>
      <ol className={view === "tree" ? "skill-tree" : "skill-list"}>
        {registry.academies.map((academy) => {
          const state = academyProgress(progress, academy.id);
          return (
            <li key={academy.id}>
              <div className="section-heading">
                <h3>
                  <Link href={`/academies/${academy.id}/`}>
                    {academy.title} · {academy.skill}
                  </Link>
                </h3>
                <span
                  className={state.available ? "status available" : "status"}
                >
                  {state.available
                    ? `${state.available} les beschikbaar`
                    : "Gepland"}
                </span>
              </div>
              {academy.suggestedAcademyIds.length > 0 && (
                <p className="small muted">
                  Aanbevolen basis:{" "}
                  {academy.suggestedAcademyIds
                    .map(
                      (id) =>
                        registry.academies.find((a) => a.id === id)?.title,
                    )
                    .join(", ")}
                  . Geen toegangsblokkade.
                </p>
              )}
              {state.available > 0 ? (
                <>
                  <dl className="learning-metrics">
                    <div>
                      <dt>Gelezen</dt>
                      <dd>
                        {state.read}/{state.available}
                      </dd>
                    </div>
                    <div>
                      <dt>Kennis</dt>
                      <dd>
                        {state.latestQuiz?.type === "quiz-submitted"
                          ? `${state.latestQuiz.payload.correctCount}/${state.latestQuiz.payload.totalCount} (laatste, v${state.latestQuiz.payload.contentVersion})`
                          : "Nog niet getoetst"}
                      </dd>
                    </div>
                    <div>
                      <dt>Oefening</dt>
                      <dd>
                        {state.practiced
                          ? `${state.practiced} ${state.practiced === 1 ? "scenario" : "scenario’s"}`
                          : "Nog niet geoefend"}
                      </dd>
                    </div>
                    <div>
                      <dt>Praktijkbewijs</dt>
                      <dd>
                        {state.realEvidence} echt · {state.practiceEvidence}{" "}
                        oefening
                      </dd>
                    </div>
                  </dl>
                  <ul className="skill-lessons">
                    {registry.lessons
                      .filter((lesson) =>
                        academy.moduleIds.includes(lesson.moduleId),
                      )
                      .map((lesson) => (
                        <li key={lesson.id}>
                          {lesson.status === "published" ? (
                            <Link href={`/learn/${lesson.id}/`}>
                              {lesson.title}
                            </Link>
                          ) : (
                            <span>{lesson.title} — gepland</span>
                          )}
                          {lesson.prerequisiteIds.length > 0 && (
                            <small>
                              Aanbevolen na:{" "}
                              {lesson.prerequisiteIds
                                .map(
                                  (id) =>
                                    registry.lessons.find((l) => l.id === id)
                                      ?.title,
                                )
                                .join(", ")}
                            </small>
                          )}
                        </li>
                      ))}
                  </ul>
                </>
              ) : (
                <p className="small muted">
                  Nog niet beoordeeld. Het curriculumplan telt niet mee als
                  afgewerkte les.
                </p>
              )}
            </li>
          );
        })}
      </ol>
      <section className="settings-section">
        <div className="section-heading">
          <h2>Je quizpogingen</h2>
          <span className="small muted">
            Laatste {latest.length} van {attempts.length}
          </span>
        </div>
        {latest.length ? (
          <ul className="history-list">
            {latest.map((event) => (
              <li key={event.id}>
                <strong>
                  {registry.lessons.find((l) => l.quizId === event.entityId)
                    ?.title ?? "Eerdere quiz (inhoud niet beschikbaar)"}
                </strong>
                <span>
                  {event.payload.correctCount}/{event.payload.totalCount} ·
                  inhoud v{event.payload.contentVersion}
                </span>
                <time dateTime={event.occurredAt}>{event.localDate}</time>
              </li>
            ))}
          </ul>
        ) : (
          <p>Er zijn nog geen quizpogingen. Dat is geen score van nul.</p>
        )}
        <p className="small muted">
          Alle pogingen blijven bewaard en komen mee in je export.
          Praktijkbewijzen zijn standaard zelfgerapporteerd.
        </p>
      </section>
      <Link className="button button-secondary" href="/ventures/">
        Bekijk je praktijklogboek
      </Link>
    </>
  );
}
