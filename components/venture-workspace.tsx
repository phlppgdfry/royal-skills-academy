"use client";
import { useFormDraft } from "@/lib/progress/use-form-draft";
import { useDraftState } from "@/lib/progress/use-draft-state";
import {
  capitalNotes,
  parseCapital,
  capitalSummary,
} from "@/lib/capital/drafts";
import {
  leadershipHistory,
  leadershipSummary,
  leadershipSheets,
} from "@/lib/leadership/journal";
import {
  workshopNotes,
  parseWorkshop,
  workshopSummary,
  sheets as systemSheets,
} from "@/lib/leverage/workshop";

import {
  financeNotes,
  parseFinanceNote,
  financeSummary,
} from "@/lib/finance/draft";
import {
  productNotes,
  parseProductNote,
  productSummary,
  productSheets,
} from "@/lib/product/drafts";
import { productHistory } from "@/lib/product/history";
import { useState, useRef, type FormEvent } from "react";
import {
  getMarketingNotes,
  marketingSummary,
  parseMarketingNote,
  sheets,
} from "@/lib/marketing/drafts";
import { publishedMissions, registry } from "@/lib/content/registry";
import { isoWeek, localDate } from "@/lib/progress/calendar";
import type { Progress } from "@/lib/progress/schema";
import { useProgress } from "./progress-provider";

type Venture = Progress["ventures"][number];
const value = (form: FormData, key: string) =>
  String(form.get(key) ?? "").trim();
const errorText = (issue: unknown) =>
  issue instanceof Error ? issue.message : "Dit kon niet worden bewaard.";

function VentureForm({
  venture,
  onSaved,
}: {
  venture: Venture | undefined;
  onSaved: () => void;
}) {
  const { store, status } = useProgress();
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");
  const formDraft = useFormDraft(`venture:${venture?.id ?? "new"}`);
  function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    try {
      const metrics = { ...(venture?.baselineMetrics ?? {}) };
      for (const key of ["gesprekken", "klanten", "omzet"] as const) {
        const raw = value(data, key);
        if (
          raw &&
          (!/^\d+(?:[.,]\d+)?$/.test(raw) ||
            !Number.isFinite(Number(raw.replace(",", "."))))
        )
          throw new Error(
            "Gebruik bij de baseline een positief getal zonder duizendtalseparator, of laat het veld leeg voor onbekend.",
          );
        metrics[key] = raw ? Number(raw.replace(",", ".")) : null;
      }
      const saved = store.saveVenture({
        id: venture?.id ?? crypto.randomUUID(),
        name: value(data, "name"),
        model: value(data, "model"),
        customerHypothesis: value(data, "customer"),
        currentProblem: value(data, "problem"),
        baselineMetrics: metrics,
      });
      if (!saved) throw new Error("Herstel eerst je opslag via Instellingen.");
      setError("");
      setMessage("Venture bewaard. Lege baselinevelden blijven onbekend.");
      store.clearDraft(`venture:${venture?.id ?? "new"}`);
      onSaved();
    } catch (issue) {
      setError(errorText(issue));
    }
  }
  return (
    <form {...formDraft} className="workspace-form settings-section" onSubmit={submit}>
      <h2>{venture ? "Je focusventure" : "Een venture toevoegen"}</h2>
      <p className="small muted">
        Schrijf aannames als aannames. Er worden geen gegevens uit je echte
        projecten opgehaald.
      </p>
      <fieldset disabled={status === "blocked"}>
        <label>
          Naam
          <input
            name="name"
            defaultValue={venture?.name ?? ""}
            maxLength={100}
            required
          />
        </label>
        <label>
          Bedrijfsmodel of context
          <textarea
            name="model"
            defaultValue={venture?.model ?? ""}
            maxLength={4000}
            rows={2}
          />
        </label>
        <label>
          Klanthypothese
          <textarea
            name="customer"
            defaultValue={venture?.customerHypothesis ?? ""}
            maxLength={4000}
            rows={2}
          />
        </label>
        <label>
          Probleem dat je nu onderzoekt
          <textarea
            name="problem"
            defaultValue={venture?.currentProblem ?? ""}
            maxLength={4000}
            rows={3}
          />
        </label>
        <h3>Baseline — leeg betekent onbekend</h3>
        <div className="baseline-grid">
          {[
            { key: "gesprekken", title: "Relevante gesprekken (aantal)" },
            { key: "klanten", title: "Klanten (aantal)" },
            { key: "omzet", title: "Omzet (EUR, excl. belastingen)" },
          ].map((metric) => (
            <label key={metric.key}>
              {metric.title}
              <input
                name={metric.key}
                inputMode="decimal"
                defaultValue={venture?.baselineMetrics[metric.key] ?? ""}
                placeholder="Onbekend"
              />
            </label>
          ))}
        </div>
        <p className="small muted">
          Noteer periode, definitie en bron bij je context. Een baseline zonder
          meetperiode kan niet zinvol worden vergeleken.
        </p>
        <button className="button button-primary">Bewaar venture</button>
      </fieldset>
      {error && (
        <p className="error-text" role="alert">
          {error}
        </p>
      )}
      {message && (
        <p className="success-message" role="status">
          {message}{" "}
          {status === "session"
            ? "Alleen in dit tabblad; maak een export."
            : "Opgeslagen in deze browser."}
        </p>
      )}
    </form>
  );
}

function EvidenceForm({ venture }: { venture: Venture }) {
  const observationRef = useRef<HTMLTextAreaElement>(null);
  const { progress } = useProgress();
  const financeLabNotes = financeNotes(progress.notes, venture.id);
  const systemsNotes = workshopNotes(progress.notes, venture.id);
  const decisions = leadershipHistory(progress.events, venture.id);
  const allocations = capitalNotes(progress.notes, venture.id);
  const labNotes = getMarketingNotes(progress.notes, venture.id);
  const productLabNotes = productNotes(progress.notes, venture.id);
  const productPlans = productHistory(progress.events, venture.id).filter(
    (h) => h.draft.worksheet === "experiment",
  );
  const [missionId, setMissionId] = useDraftState(`evidence:${venture.id}`, "missionId", publishedMissions()[0].id, value => publishedMissions().some(m => m.id === value));
  const mission = publishedMissions().find((m) => m.id === missionId)!;
  const { store, status } = useProgress();
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");
  const formDraft = useFormDraft(`evidence:${venture.id}:${missionId}`, ["mission"]);
  return (
    <form {...formDraft}
      className="settings-section workspace-form"
      onSubmit={(event) => {
        event.preventDefault();
        const data = new FormData(event.currentTarget);
        try {
          const saved = store.submitEvidence({
            id: crypto.randomUUID(),
            ventureId: venture.id,
            missionId: value(data, "mission"),
            kind: value(data, "kind") === "real" ? "real" : "practice",
            observation: value(data, "observation"),
            interpretation: value(data, "interpretation"),
            nextStep: value(data, "nextStep"),
            reviewStatus:
              value(data, "reviewStatus") === "reviewed"
                ? "reviewed"
                : "self-reported",
            createdAt: new Date().toISOString(),
          });
          if (!saved)
            throw new Error("Herstel eerst je opslag via Instellingen.");
          setError("");
          setMessage(
            "Praktijkbewijs toegevoegd. De eerste volledige missie telt eenmaal voor 50 XP.",
          );
          store.clearDraft(`evidence:${venture.id}:${missionId}`);
          event.currentTarget.reset();
        } catch (issue) {
          setError(errorText(issue));
        }
      }}
    >
      <h2>Leg je praktijkbewijs vast</h2>
      <p className="small muted">
        Voor {venture.name}. Een oefening blijft een oefening. Een echte
        observatie bewijst op zichzelf geen betalingsbereidheid of omzet.
      </p>
      <fieldset disabled={status === "blocked"}>
        <label>
          Missie
          <select
            name="mission"
            value={missionId}
            onChange={(e) => {
              setMissionId(e.target.value);
              setMessage("");
            }}
          >
            {publishedMissions().map((mission) => (
              <option key={mission.id} value={mission.id}>
                {mission.title}
              </option>
            ))}
          </select>
        </label>
        <div className="note-box">
          <p>{mission.instructions}</p>
          <strong>Zelfreview vóór indienen</strong>
          <ul>
            {mission.rubric.map((c) => (
              <li key={c}>{c}</li>
            ))}
          </ul>
          <p className="small muted">
            Geen automatische inhoudsscore. Richtaantallen zijn plannen, geen
            geregistreerde gesprekken.
          </p>
        </div>
        <label>
          Soort bewijs
          <select name="kind">
            <option value="practice">Fictieve oefening</option>
            <option value="real">Werkelijke observatie of gesprek</option>
          </select>
        </label>
        {labNotes.length > 0 && (
          <div className="note-box">
            <p>
              Neem één bewaard marketingwerkblad over als observatie. Dit
              vervangt de open observatietekst. Kies zelf de passende weekmissie
              en het juiste soort bewijs; een concept is geen uitgevoerde
              campagne.
            </p>
            {labNotes.map((n) => (
              <button
                className="button button-secondary"
                type="button"
                key={n.id}
                onClick={() => {
                  if (observationRef.current)
                    observationRef.current.value = marketingSummary(
                      parseMarketingNote(n.text),
                    );
                  setMessage("");
                }}
              >
                Gebruik{" "}
                {sheets
                  .find((s) => s.id === parseMarketingNote(n.text).worksheet)!
                  .title.toLowerCase()}{" "}
                als observatie
              </button>
            ))}
          </div>
        )}
        {allocations.length > 0 && (
          <div className="note-box">
            <p>
              Neem een bewaard allocatiememo over als observatie. Kies zelf
              missie en soort bewijs; dit is geen uitgevoerde investering.
            </p>
            {allocations.map((n) => (
              <button
                type="button"
                className="button button-secondary"
                key={n.id}
                onClick={() => {
                  if (observationRef.current)
                    observationRef.current.value = capitalSummary(
                      parseCapital(n.text),
                    );
                  setMessage("");
                }}
              >
                Gebruik{" "}
                {parseCapital(n.text).worksheet === "allocation"
                  ? "allocatiememo"
                  : "diligencecanvas"}{" "}
                als observatie
              </button>
            ))}
          </div>
        )}
        {decisions.length > 0 && (
          <div className="note-box">
            <p>
              Neem één bewaard leiderschapswerkblad over. Dit vervangt alleen de
              open observatietekst. Kies zelf missie en soort bewijs; een
              besluit is geen uitgevoerde actie.
            </p>
            {decisions.map((h, i) => (
              <button
                type="button"
                className="button button-secondary"
                key={h.eventId}
                onClick={() => {
                  if (observationRef.current)
                    observationRef.current.value = leadershipSummary(h.draft);
                  setMessage("");
                }}
              >
                Gebruik{" "}
                {leadershipSheets
                  .find((s) => s.id === h.draft.worksheet)!
                  .title.toLowerCase()}{" "}
                {i + 1} als observatie
              </button>
            ))}
          </div>
        )}
        {systemsNotes.length > 0 && (
          <div className="note-box">
            <p>
              Neem één bewaard systemenwerkblad over. Dit vervangt alleen de
              open observatietekst. Kies zelf missie en soort bewijs; een plan
              of zelfreview is geen uitgevoerd proces.
            </p>
            {systemsNotes.map((n) => (
              <button
                type="button"
                className="button button-secondary"
                key={n.id}
                onClick={() => {
                  if (observationRef.current)
                    observationRef.current.value = workshopSummary(
                      parseWorkshop(n.text),
                    );
                  setMessage("");
                }}
              >
                Gebruik{" "}
                {systemSheets
                  .find((s) => s.id === parseWorkshop(n.text).worksheet)!
                  .title.toLowerCase()}{" "}
                als observatie
              </button>
            ))}
          </div>
        )}
        {financeLabNotes.length > 0 && (
          <div className="note-box">
            <p>
              Neem je bewaarde financiële rekenblad over. Kies zelf missie en
              soort bewijs; scenario’s zijn geen gerealiseerde cijfers. Dit
              vervangt alleen de open observatietekst.
            </p>
            {financeLabNotes.map((n) => (
              <button
                type="button"
                className="button button-secondary"
                key={n.id}
                onClick={() => {
                  if (observationRef.current)
                    observationRef.current.value = financeSummary(
                      parseFinanceNote(n.text),
                    );
                  setMessage("");
                }}
              >
                Gebruik financieel rekenblad als observatie
              </button>
            ))}
          </div>
        )}
        {productLabNotes.length > 0 && (
          <div className="note-box">
            <p>
              Neem één bewaard productwerkblad over. Dit vervangt alleen de open
              observatietekst. Kies zelf missie en soort bewijs; een plan is
              geen uitgevoerde proef.
            </p>
            {productLabNotes.map((n) => (
              <button
                type="button"
                className="button button-secondary"
                key={n.id}
                onClick={() => {
                  const draft = parseProductNote(n.text);
                  const ref =
                    draft.worksheet === "decision"
                      ? productPlans.find(
                          (h) => h.eventId === draft.experimentEventId,
                        )
                      : undefined;
                  const label = ref
                    ? `Proefversie ${productPlans.indexOf(ref) + 1} · ${ref.occurredAt.slice(0, 16).replace("T", " ")} UTC`
                    : undefined;
                  if (observationRef.current)
                    observationRef.current.value = productSummary(draft, label);
                  setMessage("");
                }}
              >
                Gebruik{" "}
                {productSheets
                  .find((s) => s.id === parseProductNote(n.text).worksheet)!
                  .title.toLowerCase()}{" "}
                als observatie
              </button>
            ))}
          </div>
        )}
        <label>
          Wat heb je werkelijk waargenomen?
          <textarea
            ref={observationRef}
            name="observation"
            required
            rows={3}
            maxLength={4000}
          />
        </label>
        <label>
          Wat is je interpretatie?
          <textarea name="interpretation" required rows={3} maxLength={4000} />
        </label>
        <label>
          Welke stap volgt?
          <textarea name="nextStep" required rows={3} maxLength={4000} />
        </label>
        <label>
          Reviewstatus
          <select name="reviewStatus">
            <option value="self-reported">Zelfgerapporteerd</option>
            <option value="reviewed">
              Door iemand nagekeken (zelf aangegeven)
            </option>
          </select>
        </label>
        <p className="small muted">
          De Academy controleert dit niet onafhankelijk. Gebruik geen namen of
          gevoelige klantgegevens.
        </p>
        <button className="button button-primary">Bewaar praktijkbewijs</button>
      </fieldset>
      {error && (
        <p className="error-text" role="alert">
          {error}
        </p>
      )}
      {message && (
        <p className="success-message" role="status">
          {message}{" "}
          {status === "session"
            ? "Alleen in dit tabblad; maak een export."
            : "Opgeslagen in deze browser."}
        </p>
      )}
    </form>
  );
}

function WeekForm({ venture }: { venture: Venture }) {
  const { store, status } = useProgress();
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");
  const formDraft = useFormDraft(`weekreview:${venture.id}:${isoWeek(localDate())}`);
  return (
    <form {...formDraft}
      className="settings-section workspace-form"
      onSubmit={(event) => {
        event.preventDefault();
        const data = new FormData(event.currentTarget);
        try {
          const saved = store.submitWeeklyReview({
            ventureId: venture.id,
            observation: value(data, "observation"),
            decision: value(data, "decision"),
            nextStep: value(data, "nextStep"),
          });
          if (!saved) throw new Error("Herstel eerst je opslag.");
          setError("");
          setMessage(
            "Weekreview bewaard. Elke kalenderweek levert maximaal één beloning van 10 XP op.",
          );
          store.clearDraft(`weekreview:${venture.id}:${isoWeek(localDate())}`);
          event.currentTarget.reset();
        } catch (issue) {
          setError(errorText(issue));
        }
      }}
    >
      <h2>Weekreview {isoWeek(localDate())}</h2>
      <p className="small muted">
        Bewaar een nieuw besluit op basis van wat je zag. Een latere review
        vervangt eerdere redeneringen niet.
      </p>
      <fieldset disabled={status === "blocked"}>
        <label>
          Wat leerde je uit je observaties?
          <textarea name="observation" required maxLength={4000} rows={2} />
        </label>
        <label>
          Welke beslissing volgt daaruit?
          <textarea name="decision" required maxLength={4000} rows={2} />
        </label>
        <label>
          Wat doe je volgende week?
          <textarea name="nextStep" required maxLength={4000} rows={2} />
        </label>
        <button className="button button-secondary">Bewaar weekreview</button>
      </fieldset>
      {error && (
        <p className="error-text" role="alert">
          {error}
        </p>
      )}
      {message && (
        <p className="success-message" role="status">
          {message}{" "}
          {status === "session"
            ? "Alleen in dit tabblad; maak een export."
            : "Opgeslagen in deze browser."}
        </p>
      )}
    </form>
  );
}

export function VentureWorkspace() {
  const { progress, status, store } = useProgress();
  const [newVenture, setNewVenture] = useDraftState("ventures:selection", "newVenture", false);
  const [notice, setNotice] = useState("");
  if (status === "loading") return <p>Je venturelogboek laden…</p>;
  const active = progress.ventures.find(
    (venture) => venture.id === progress.profile.activeVentureId,
  );
  const editing = newVenture ? undefined : active;
  const evidence = progress.evidence.filter(
    (record) => record.ventureId === active?.id,
  );
  const weeks = progress.events.filter(
    (event) =>
      event.type === "weekly-review-submitted" &&
      event.payload.ventureId === active?.id,
  );
  return (
    <>
      <section className="venture-toolbar">
        <label htmlFor="focus-venture">Focusventure</label>
        <select
          id="focus-venture"
          value={progress.profile.activeVentureId ?? ""}
          disabled={status === "blocked"}
          onChange={(event) => {
            if (progress.ventures.some((v) => v.id === event.target.value))
              store.activateVenture(event.target.value);
            else store.chooseVenture(event.target.value);
            setNewVenture(false);
          }}
        >
          <option value="">Kies je context</option>
          {[
            ...new Map([
              ...progress.ventures.map((v) => [v.id, v.name] as const),
              ...["Reviewell", "SOLRIO", "QDocs", "Shatterpath"]
                .filter(
                  (name) =>
                    !progress.ventures.some((v) => v.id === name.toLowerCase()),
                )
                .map((name) => [name.toLowerCase(), name] as const),
            ]).entries(),
          ].map(([id, name]) => (
            <option key={id} value={id}>
              {name}
            </option>
          ))}
        </select>
        <button
          className="button button-secondary"
          onClick={() => setNewVenture(true)}
        >
          Andere venture toevoegen
        </button>
      </section>
      {notice && (
        <p className="success-message" role="status">
          {notice}{" "}
          {status === "session"
            ? "Alleen in dit tabblad; maak een export."
            : "Opgeslagen in deze browser."}
        </p>
      )}
      <div className="venture-columns">
        <div>
          <VentureForm
            key={editing?.id ?? "new"}
            venture={editing}
            onSaved={() => {
              setNewVenture(false);
              setNotice(
                "Venture bewaard. Lege baselinevelden blijven onbekend.",
              );
            }}
          />
          {active && !newVenture && (
            <>
              <EvidenceForm key={`evidence-${active.id}`} venture={active} />
              <WeekForm key={`week-${active.id}`} venture={active} />
            </>
          )}
        </div>
        <aside className="venture-log">
          <h2>Je praktijklogboek</h2>
          <p className="small muted">
            {active
              ? `${active.name}: ${evidence.length} bewijsstukken en ${weeks.length} weekreviews.`
              : "Kies of bewaar een venture om bewijs te koppelen."}
          </p>
          {!evidence.length && !weeks.length && (
            <div className="note-box">
              Nog geen praktijkbewijs. Dat is geen zakelijk resultaat van nul.
            </div>
          )}
          {evidence
            .slice()
            .reverse()
            .map((record) => (
              <article className="evidence-record" key={record.id}>
                <div className="section-heading">
                  <h3>
                    {registry.missions.find((m) => m.id === record.missionId)
                      ?.title ?? record.missionId}
                  </h3>
                  <span className="status">
                    {record.kind === "practice"
                      ? "Oefening"
                      : "Echte observatie"}
                  </span>
                </div>
                <p className="small muted">
                  {record.createdAt.slice(0, 10)} ·{" "}
                  {record.reviewStatus === "reviewed"
                    ? "Nagekeken, zelf aangegeven"
                    : "Zelfgerapporteerd"}
                </p>
                <dl>
                  <dt>Observatie</dt>
                  <dd>{record.observation}</dd>
                  <dt>Interpretatie</dt>
                  <dd>{record.interpretation}</dd>
                  <dt>Volgende stap</dt>
                  <dd>{record.nextStep}</dd>
                </dl>
              </article>
            ))}
          {weeks
            .slice()
            .reverse()
            .map(
              (event) =>
                event.type === "weekly-review-submitted" && (
                  <article className="evidence-record" key={event.id}>
                    <h3>Weekreview {event.payload.week}</h3>
                    <dl>
                      <dt>Geleerd</dt>
                      <dd>{event.payload.observation}</dd>
                      <dt>Besluit</dt>
                      <dd>{event.payload.decision}</dd>
                      <dt>Volgende stap</dt>
                      <dd>{event.payload.nextStep}</dd>
                    </dl>
                  </article>
                ),
            )}
        </aside>
      </div>
    </>
  );
}
