"use client";
import { useFormDraft } from "@/lib/progress/use-form-draft";
import Link from "next/link";
import { useState } from "react";
import { useProgress } from "./progress-provider";
import {
  guidanceSchema,
  guidanceId,
  parseGuidance,
  guidanceSummary,
} from "@/lib/guidance/notes";
import { recommend } from "@/lib/guidance/recommend";
import { registry } from "@/lib/content/registry";
import { lessonStatus } from "@/lib/progress/model";
import { eventBase } from "@/lib/progress/model";
import { isoWeek, localDate } from "@/lib/progress/calendar";
const labRoutes: Record<string, string> = {
  "marketing-lab:": "/labs/marketing/",
  "product-lab:": "/labs/product/",
  "finance-lab:": "/labs/finance/",
  "systems-lab:": "/labs/systems/",
  "leadership-lab:": "/labs/leadership/",
  "capital-lab:": "/labs/capital/",
};
function LinkedLesson({ id }: { id: string }) {
  const { progress } = useProgress();
  const lesson = registry.lessons.find(
    (l) => l.id === id && l.status === "published",
  );
  if (!lesson)
    return (
      <p>
        De gekoppelde les is niet meer beschikbaar; je reflectie blijft bewaard.
      </p>
    );
  const state = lessonStatus(progress, id);
  return (
    <p>
      Door jou gekoppelde les:{" "}
      <Link href={`/learn/${id}/`}>{lesson.title}</Link>. Algemene leerstatus:{" "}
      {state.read ? "gelezen" : "nog niet gelezen"},{" "}
      {state.quizPassed ? "quiz gehaald" : "quiz nog niet gehaald"}; dit is geen
      bewijs van toepassing in deze venture.
    </p>
  );
}
function WeekBrief({ ventureId }: { ventureId: string }) {
  const { store, status } = useProgress();
  const [message, setMessage] = useState(""),
    [error, setError] = useState("");
  const formDraft = useFormDraft(`weekbrief:${ventureId}:${isoWeek(localDate())}`);
  return (
    <form {...formDraft}
      className="module-panel workspace-form"
      onSubmit={(e) => {
        e.preventDefault();
        const f = new FormData(e.currentTarget);
        try {
          const d = guidanceSchema.parse({
            version: 1,
            recordId: crypto.randomUUID(),
            ventureId,
            mode: "weekbrief",
            week: isoWeek(localDate()),
            kind: f.get("kind"),
            learned: f.get("learned"),
            did: f.get("did"),
            observed: f.get("observed"),
            decision: f.get("decision"),
            nextStep: f.get("nextStep"),
            confirmed: f.get("confirmed") === "on",
          });
          if (
            !store.dispatch({
              ...eventBase(guidanceId(d)),
              type: "reflection-saved",
              payload: { text: JSON.stringify(d) },
            })
          )
            throw Error("Opslag niet beschikbaar.");
          store.clearDraft(`weekbrief:${ventureId}:${isoWeek(localDate())}`);
          setError("");
          setMessage(
            status === "session"
              ? "Weekbrief in dit tabblad bewaard; exporteer vóór sluiten."
              : "Weekbrief als nieuwe versie opgeslagen. Geen extra XP.",
          );
        } catch {
          setError(
            "Vul ieder veld in en bevestig het onderscheid tussen uitgevoerd werk, oefening en plannen. Herstel zo nodig opslag; invoer blijft staan.",
          );
        }
      }}
    >
      <h2>Weekbrief {isoWeek(localDate())}</h2>
      <p>
        Je eigen samenvatting. Neem alleen over wat echt in je context gebeurde;
        ontbrekend werk mag je expliciet als niet uitgevoerd beschrijven. Deze
        brief geeft geen XP naast de bestaande weekreview.
      </p>
      <fieldset disabled={status === "blocked"}>
        <label htmlFor="brief-kind">Wat beschrijft deze brief?</label>
        <select id="brief-kind" name="kind">
          <option value="practice">Fictieve oefening</option>
          <option value="real">Werkelijk, zelfgerapporteerd</option>
          <option value="mixed">
            Gemengd, ik onderscheid dit in mijn tekst
          </option>
        </select>
        {[
          ["learned", "Wat leerde ik?"],
          ["did", "Wat deed ik werkelijk?"],
          ["observed", "Wat zag ik, met bron of ontbrekend bewijs?"],
          ["decision", "Wat besluit ik en waarom?"],
          ["nextStep", "Welke begrensde volgende stap kies ik?"],
        ].map(([id, label]) => (
          <div className="lab-field" key={id}>
            <label htmlFor={`brief-${id}`}>{label}</label>
            <textarea
              id={`brief-${id}`}
              name={id}
              rows={3}
              maxLength={id === "nextStep" ? 300 : 600}
              required
              onChange={() => setMessage("")}
            />
          </div>
        ))}
        <label className="checkbox-row">
          <input
            type="checkbox"
            name="confirmed"
            required
            onChange={() => setMessage("")}
          />
          Ik heb uitgevoerd werk, oefening, aannames en nog niet uitgevoerde
          plannen in deze brief onderscheiden.
        </label>
        <button className="button button-primary">Bewaar weekbrief</button>
      </fieldset>
      {error && (
        <p role="alert" className="error-text">
          {error}
        </p>
      )}
      {message && (
        <p role="status" className="success-message">
          {message}
        </p>
      )}
    </form>
  );
}
export function VentureOverview() {
  const { progress, store, status } = useProgress();
  if (status === "loading") return <p>Gekoppeld werk laden…</p>;
  const active = progress.ventures.find(
    (v) => v.id === progress.profile.activeVentureId,
  );
  const notes = progress.notes
    .filter((n) => n.entityId.startsWith("guidance:"))
    .map((n) => ({ ...n, d: parseGuidance(n.text) }))
    .filter((n) => n.d.ventureId === active?.id);
  const labs = progress.notes.flatMap((n) => {
    const prefix = Object.keys(labRoutes).find((p) => n.entityId.startsWith(p));
    if (!prefix) return [];
    const d = JSON.parse(n.text) as {
      ventureId: string;
      worksheet?: string;
      kind?: string;
      context?: string;
      status?: string;
    };
    return d.ventureId === active?.id
      ? [{ ...n, d, href: labRoutes[prefix], prefix }]
      : [];
  });
  const attempts = progress.events.filter(
    (e) =>
      e.type === "scenario-completed" &&
      e.payload.practice?.ventureId === active?.id,
  );
  const evidence = progress.evidence.filter((e) => e.ventureId === active?.id);
  return (
    <>
      <div className="venture-toolbar">
        <label htmlFor="overview-venture">Focusventure</label>
        <select
          id="overview-venture"
          value={active?.id ?? ""}
          disabled={status === "blocked"}
          onChange={(e) => store.activateVenture(e.target.value)}
        >
          <option value="">Kies bestaande venture</option>
          {progress.ventures.map((v) => (
            <option key={v.id} value={v.id}>
              {v.name}
            </option>
          ))}
        </select>
        <Link href="/ventures/">
          Venture kiezen, toevoegen en bewijs vastleggen
        </Link>
      </div>
      {!active ? (
        <p>Kies eerst een venture. Er worden geen bedrijfsgegevens ingevuld.</p>
      ) : (
        <>
          <section className="module-panel">
            <h2>{active.name} · alleen gekoppelde invoer</h2>
            <p>
              Algemene les- en quizhistoriek wordt niet achteraf aan deze
              onderneming toegewezen. Een leerlink hieronder betekent
              relevantie, geen afgeronde les of zakelijk resultaat. De
              omzetbaseline wordt niet uit scores afgeleid.
            </p>
            <dl>
              <dt>Probleemhypothese, zelf ingevoerd</dt>
              <dd>{active.currentProblem || "Nog onbekend"}</dd>
              <dt>Baselinemetingen, zelf ingevoerd</dt>
              <dd>
                {Object.keys(active.baselineMetrics).length
                  ? Object.entries(active.baselineMetrics).map(([k, v]) => (
                      <p key={k}>
                        {k}: {v === null ? "Onbekend" : v}
                      </p>
                    ))
                  : "Nog geen metingen ingevoerd"}
              </dd>
            </dl>
          </section>
          <section className="module-panel">
            <h2>Oefenen en relevante lessen</h2>
            {!attempts.length && (
              <p>
                Nog geen scenario-poging expliciet aan deze venture gekoppeld.
                Eerdere algemene salespogingen blijven algemeen.
              </p>
            )}
            {attempts
              .slice()
              .reverse()
              .map((e) => {
                const s = registry.scenarios.find((s) => s.id === e.entityId);
                return (
                  e.type === "scenario-completed" && (
                    <article className="evidence-record" key={e.id}>
                      <h3>{s?.title ?? "Niet meer beschikbaar scenario"}</h3>
                      <p>{e.localDate} · Fictieve oefening</p>
                      <p>{e.payload.reflection}</p>
                      {s && (
                        <>
                          <Link href={`/practice/${s.id}/`}>
                            Lees poging en feedback
                          </Link>
                          <p>
                            <Link href={`/learn/${s.lessonId}/`}>
                              Relevante gepubliceerde les
                            </Link>
                          </p>
                        </>
                      )}
                    </article>
                  )
                );
              })}
            <Link href="/practice/">Kies een oefening</Link>
          </section>
          <section className="module-panel">
            <h2>Experimenten, rekenwerk en besluitmemo’s</h2>
            <p>
              Actuele bewaarde werkbladen; een plan of zelfreview is geen
              uitgevoerde proef. Oorspronkelijke product- en besluitversies lees
              je in het betreffende lab.
            </p>
            {!labs.length && <p>Nog geen gekoppeld labwerk.</p>}
            {labs.map((n) => (
              <article className="evidence-record" key={n.id}>
                <h3>
                  {n.prefix.replace("-lab:", "")} ·{" "}
                  {n.d.worksheet ?? "reken-/werkblad"}
                </h3>
                <p>
                  {n.d.kind === "practice"
                    ? "Fictieve oefening"
                    : "Zelfgerapporteerde invoer"}{" "}
                  · {n.updatedAt.slice(0, 10)}
                </p>
                {n.d.context && <p>{n.d.context}</p>}
                <Link href={n.href}>Open werkblad en bewaarde details</Link>
              </article>
            ))}
          </section>
          <section className="module-panel">
            <h2>Praktijkbewijs</h2>
            {!evidence.length && <p>Nog geen ingediend praktijkbewijs.</p>}
            {evidence.map((e) => (
              <article key={e.id} className="evidence-record">
                <h3>
                  {registry.missions.find((m) => m.id === e.missionId)?.title ??
                    e.missionId}
                </h3>
                <p>
                  {e.kind === "practice"
                    ? "Oefening"
                    : "Werkelijk, zelfgerapporteerd"}{" "}
                  · {e.createdAt.slice(0, 10)}
                </p>
                <p>Observatie: {e.observation}</p>
                <p>Interpretatie: {e.interpretation}</p>
                <p>Volgende stap: {e.nextStep}</p>
              </article>
            ))}
          </section>
          <WeekBrief key={active.id} ventureId={active.id} />
          <section className="module-panel">
            <h2>Reflecties en weekbrieven</h2>
            {!notes.length && (
              <p>Nog geen gekoppelde reflectie of weekbrief.</p>
            )}
            {notes
              .slice()
              .reverse()
              .map((n) => (
                <article className="evidence-record" key={n.id}>
                  <p className="small muted">{n.updatedAt.slice(0, 10)}</p>
                  <p style={{ whiteSpace: "pre-wrap" }}>
                    {guidanceSummary(n.d)}
                  </p>
                  {n.d.mode === "mentor" && n.d.lessonId && (
                    <LinkedLesson id={n.d.lessonId} />
                  )}
                  {n.d.mode === "mentor" && (
                    <Link href={recommend(n.d.domain, n.d.need).href}>
                      Bijbehorende leerroute
                    </Link>
                  )}
                </article>
              ))}
            <Link href="/mentor/">Begeleide reflectie voorbereiden</Link>
          </section>
        </>
      )}
    </>
  );
}
