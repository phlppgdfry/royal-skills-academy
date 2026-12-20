"use client";

import Link from "next/link";
import { academies, allLearningPaths } from "@/lib/content/catalog";
import { registry, availableLessonCount } from "@/lib/content/registry";
import { lessonStatus, academyProgress } from "@/lib/progress/model";
import { nextAction } from "@/lib/progress/next-action";
import { reviewQueue } from "@/lib/progress/reviews";
import { useProgress } from "./progress-provider";
import { Icon } from "./icon";

export function Today() {
  const { progress, status, store } = useProgress();

  const ready = status !== "loading";
  const active = progress.ventures.find(
    (venture) => venture.id === progress.profile.activeVentureId,
  );
  const next = nextAction(progress);
  const lesson = registry.lessons.find((l) => l.id === next.lessonId);
  const state = lesson ? lessonStatus(progress, lesson.id) : { read: false, quizPassed: false, practiced: false };
  const academyId = next.academyId;
  const academy = allLearningPaths.find(a => a.id === academyId);
  const academyState = academyProgress(progress, academyId ?? undefined);
  const dueCount = reviewQueue(progress).filter((card) => card.isDue).length;

  return (
    <div className="page-content">
      <div className="page-intro flex flex-col gap-5 md:flex-row md:items-end md:justify-between">
        <div>
          <h1>
            Een goed bedrijf
            <br />
            begint bij de klant.
          </h1>
          <p>Maak vandaag van een nieuw inzicht een concrete stap.</p>
        </div>
        <div className="venture-select">
          <label htmlFor="venture">Jouw praktijkcontext</label>
          <select
            id="venture"
            value={progress.profile.activeVentureId ?? ""}
            disabled={!ready || status === "blocked"}
            onChange={(event) => {
              if (progress.ventures.some((v) => v.id === event.target.value))
                store.activateVenture(event.target.value);
              else store.chooseVenture(event.target.value);
            }}
          >
            <option value="">Kies een onderneming</option>
            {progress.ventures
              .filter(
                (v) =>
                  !["reviewell", "solrio", "qdocs", "shatterpath"].includes(
                    v.id,
                  ),
              )
              .map((v) => (
                <option value={v.id} key={v.id}>
                  {v.name}
                </option>
              ))}
            {["Reviewell", "SOLRIO", "QDocs", "Shatterpath"].map((name) => (
              <option value={name.toLowerCase()} key={name}>
                {name}
              </option>
            ))}
          </select>
        </div>
      </div>
      <div className="today-grid">
        <section className="lesson-feature" aria-labelledby="next-lesson">
          <div className="feature-top">
            <span className="feature-label">
              <Icon name={academy?.symbol ?? "clock"} size={20} />
              {academy ? `${academy.title}${academies.some(a => a.id === academy.id) ? " Academy" : ""}` : "Herhalen · alle leerpaden"}
            </span>
            <span className="feature-time">
              <Icon name="clock" size={16} />
              {lesson
                ? `${lesson.durationMinutes} min theorie`
                : "Ophalen en toepassen"}
            </span>
          </div>
          <div>
            <p className="lesson-number">
              {lesson
                ? `Les ${registry.lessons.filter((l) => registry.modules.some((m) => m.id === l.moduleId && m.academyId === academyId)).findIndex((l) => l.id === lesson.id) + 1} · Week ${Number(lesson.moduleId.slice(-2))}`
                : "Je volgende leeractie"}
            </p>
            <h2 id="next-lesson">{next.title}</h2>
            <p className="feature-description">{next.reason}</p>
            <Link className="button button-gold" href={next.href}>
              {ready ? next.label : "Je volgende stap laden…"}
            </Link>
          </div>
          <div className="feature-bottom">
            <span>Lezen</span>
            <i />
            <span>Ophalen</span>
            <i />
            <span>Oefenen</span>
            <i />
            <span>Toepassen</span>
          </div>
        </section>
        <section className="session-plan" aria-labelledby="session-plan">
          <h2 id="session-plan">Jouw leersessie</h2>
          <p className="muted">Eén onderwerp. Een stap verder.</p>
          {lesson ? <ol className="session-steps">
            <li>
              <span className={state.read ? "step done" : "step"}>
                {state.read ? <Icon name="check" size={16} /> : "1"}
              </span>
              <div>
                <strong>Begrijp het principe</strong>
                <small>
                  {lesson ? lesson.title : "Koppel kennis aan een besluit"}
                </small>
              </div>
              <span className="duration">15 min</span>
            </li>
            <li>
              <span className={state.quizPassed ? "step done" : "step"}>
                {state.quizPassed ? <Icon name="check" size={16} /> : "2"}
              </span>
              <div>
                <strong>Haal actief op</strong>
                <small>Drie vragen, met feedback</small>
              </div>
              <span className="duration">10 min</span>
            </li>
            <li>
              <span className={state.practiced ? "step done" : "step"}>
                {state.practiced ? <Icon name="check" size={16} /> : "3"}
              </span>
              <div>
                <strong>Oefen het scenario</strong>
                <small>
                  {lesson?.scenarioId
                    ? registry.scenarios.find((s) => s.id === lesson.scenarioId)
                        ?.title
                    : "Gebruik de beslisoefening bij je les"}
                </small>
              </div>
              <span className="duration">15 min</span>
            </li>
            <li>
              <span className="step">4</span>
              <div>
                <strong>Zet een praktijkstap</strong>
                <small>Leg bewijs vast als echt of oefening</small>
              </div>
              <span className="duration">20 min</span>
            </li>
          </ol> : <ol className="session-steps">
            {[next.label, next.kind === "exam" ? "Beoordeel kennis en praktijk afzonderlijk" : next.kind === "review" ? "Beantwoord eerst, lees daarna de uitleg" : "Controleer bewijs, aannames en beperkingen", next.kind === "portfolio" ? "Controleer de preview vóór je downloadt" : "Bewaar bewust en kies je volgende stap"].map((step, i) => <li key={step}><span className="step">{i + 1}</span><div><strong>{step}</strong></div></li>)}
          </ol>}
          <p className="session-note">
            {lesson ? "De tijden zijn een richtlijn. Een goede oefening mag langer duren." : "Werk op je eigen tempo en bewaar je werk bewust."}
          </p>
        </section>
      </div>
      <section className="progress-section" aria-labelledby="progress-title">
        <div className="section-heading">
          <h2 id="progress-title">{academy ? `Je ${academy.title}-leerpad` : "Je gehele leerpad"}</h2>
          <span>
            {ready ? "Op basis van jouw acties" : "Lokale voortgang laden…"}
          </span>
        </div>
        <div className="progress-strip">
          <div>
            <span className="metric-label">Gelezen</span>
            <strong>
              {!ready
                ? "—"
                : `${academyState.read} van ${academyState.available} lessen`}
            </strong>
          </div>
          <div>
            <span className="metric-label">Kennis</span>
            <strong>
              {!ready
                ? "—"
                : academyState.latestQuiz?.type === "quiz-submitted"
                  ? `${academyState.latestQuiz.payload.correctCount}/${academyState.latestQuiz.payload.totalCount} · laatste poging`
                  : "Nog niet getoetst"}
            </strong>
          </div>
          <div>
            <span className="metric-label">Scenario-oefeningen</span>
            <strong>
              {!ready
                ? "—"
                : academyState.availableScenarios === 0
                  ? "Geen gekoppelde scenario’s"
                  : academyState.practiced
                  ? `${academyState.practiced} scenario’s afgerond`
                  : "Nog niet geoefend"}
            </strong>
          </div>
          <div>
            <span className="metric-label">Praktijk</span>
            <strong>
              {academyState.realEvidence + academyState.practiceEvidence
                ? `${academyState.realEvidence} echt · ${academyState.practiceEvidence} oefening`
                : "Nog niet beoordeeld"}
            </strong>
          </div>
        </div>
      </section>
      <div className="today-follow-up">
        <p>
          {next.reason}{" "}
          {dueCount
            ? `${dueCount} concepten staan open voor herhaling.`
            : reviewQueue(progress).length ? "Vandaag zijn er geen herhalingen verschuldigd." : "Je herhaalplanning verschijnt na je eerste les."}
        </p>
        <Link className="text-link" href="/progress/">
          Bekijk je voortgang
        </Link>
        <Link className="text-link" href="/review/">
          Naar herhalen
        </Link>
      </div>
      <div className="bottom-grid">
        <section className="practice-mission">
          <span className="small-icon">
            <Icon name="chat" />
          </span>
          <h2>Neem het mee naar buiten.</h2>
          <p>
            Kies één begrensde toepassing bij je weekmissie. Noteer wat je
            werkelijk deed of zag en houd je interpretatie daarvan apart.
          </p>
          <Link href="/ventures/" className="text-link">
            Bekijk je weekmissie en logboek
          </Link>
          <p className="small muted">
            {active
              ? `${active.name} is je gekozen oefencontext. Er zijn geen bedrijfsresultaten ingeladen.`
              : "Kies hierboven een onderneming als oefencontext."}
          </p>
        </section>
        <section className="curriculum-preview">
          <div className="section-heading">
            <h2>
              Zeven vaardigheden,
              <br />
              één ondernemerspraktijk.
            </h2>
            <Link href="/academies/" className="text-link">
              Bekijk het leerpad
            </Link>
          </div>
          {academies.slice(0, 3).map((academy) => (
            <Link
              key={academy.id}
              href={`/academies/${academy.id}/`}
              className="academy-preview-row"
            >
              <Icon name={academy.symbol} />
              <strong>
                {academy.title}
                <span>{academy.skill}</span>
              </strong>
              <span
                className={
                  availableLessonCount(academy.id) > 0
                    ? "status available"
                    : "status"
                }
              >
                {availableLessonCount(academy.id) > 0
                  ? `${availableLessonCount(academy.id)} lessen beschikbaar`
                  : "Gepland"}
              </span>
            </Link>
          ))}
          <p className="small muted">
            Ook in het leerpad: Finance, Leverage, Leadership en Capital.
          </p>
        </section>
      </div>
    </div>
  );
}
