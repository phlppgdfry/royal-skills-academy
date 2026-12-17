"use client";
import Link from "next/link";
import { useState } from "react";
import { scenarios, domainNames } from "@/lib/content/scenario-catalog";
import { useProgress } from "./progress-provider";
export function PracticeLibrary() {
  const [domain, setDomain] = useState(""),
    [difficulty, setDifficulty] = useState("");
  const { progress } = useProgress();
  const shown = scenarios.filter(
    (s) =>
      (!domain || s.domain === domain) &&
      (!difficulty || s.difficulty === Number(difficulty)),
  );
  return (
    <>
      <p className="button-row"><Link className="button button-secondary" href="/cases/">Geïntegreerde cases</Link><Link className="button button-secondary" href="/arena/">Business Arena</Link><Link href="/mastery/">Integratie, examens en capstone</Link></p>
      <div className="venture-toolbar">
        <label htmlFor="practice-domain">Domein</label>
        <select
          id="practice-domain"
          value={domain}
          onChange={(e) => setDomain(e.target.value)}
        >
          <option value="">Alle domeinen</option>
          {Object.entries(domainNames)
            .filter(([id]) => id !== "leverage")
            .map(([id, title]) => (
              <option key={id} value={id}>
                {title}
              </option>
            ))}
        </select>
        <label htmlFor="practice-difficulty">Moeilijkheid</label>
        <select
          id="practice-difficulty"
          value={difficulty}
          onChange={(e) => setDifficulty(e.target.value)}
        >
          <option value="">Alle niveaus</option>
          <option value="1">1 · Basis</option>
          <option value="2">2 · Afweging</option>
          <option value="3">3 · Meerdere aannames</option>
        </select>
      </div>
      <p role="status">
        {shown.length} van 14 oefeningen. Niveau is een ontwerpkeuze, geen
        vaardigheidsmeting.
      </p>
      <div className="finance-two">
        {shown.map((s) => {
          const attempts = progress.events.filter(
            (e) => e.type === "scenario-completed" && e.entityId === s.id,
          );
          return (
            <article className="module-panel" key={s.id}>
              <p className="section-label">
                {domainNames[s.domain]} · Niveau {s.difficulty} · Fictief
              </p>
              <h2>{s.title}</h2>
              <p>{s.goal}</p>
              <p className="small muted">
                {attempts.length} bewaarde pogingen · vaste keuzes en feedback ·
                onderbouwde zelfreview
              </p>
              <Link
                className="button button-primary"
                href={`/practice/${s.id}/`}
              >
                Oefen: {s.title}
              </Link>
            </article>
          );
        })}
      </div>
    </>
  );
}
