"use client";
import { useDraftState } from "@/lib/progress/use-draft-state";
import Link from "next/link";
import { registry } from "@/lib/content/registry";
import { useState } from "react";
import { useProgress } from "./progress-provider";
import { eventBase } from "@/lib/progress/model";
import {
  getMarketingNotes,
  draftToFields,
  fieldsToDraft,
  fictionalDraft,
  marketingEntityId,
  missingFields,
  parseMarketingNote,
  sheets,
  type Worksheet,
} from "@/lib/marketing/drafts";
import {
  calculateFunnel,
  stageNames,
  type FunnelStage,
} from "@/lib/marketing/funnel";

type Field = {
  key: string;
  label: string;
  type?: "date" | "number" | "choice";
};
const config: Record<Worksheet, Field[]> = {
  positioning: [
    { key: "segment", label: "Segment: rol, situatie en taak" },
    { key: "problem", label: "Probleem in mogelijke klantwoorden" },
    {
      key: "alternative",
      label: "Huidige alternatieven, inclusief niets veranderen",
    },
    { key: "difference", label: "Relevant verschil en concrete levering" },
    { key: "evidence", label: "Beschikbaar bewijs en bron" },
    { key: "unknowns", label: "Onbekenden en reden om de keuze te herzien" },
  ],
  messages: [
    { key: "audience", label: "Doelgroep en gelijk gehouden aanbod" },
    ...[0, 1, 2].flatMap((i) => [
      {
        key: `variants.${i}.claim`,
        label: `Boodschap ${String.fromCharCode(65 + i)}: tekst en belofte`,
      },
      {
        key: `variants.${i}.evidence`,
        label: `Boodschap ${String.fromCharCode(65 + i)}: passend bewijs`,
      },
      {
        key: `variants.${i}.limits`,
        label: `Boodschap ${String.fromCharCode(65 + i)}: grenzen en aannames`,
      },
    ]),
    { key: "selected", label: "Gekozen boodschap", type: "choice" },
    { key: "reason", label: "Reden en geplande begripstoets" },
  ],
  channels: [
    { key: "behavior", label: "Doelgroepgedrag en gebruiksmoment" },
    ...[0, 1, 2].flatMap((i) => [
      {
        key: `options.${i}.channel`,
        label: `Kanaal ${String.fromCharCode(65 + i)}: route en toegang`,
      },
      {
        key: `options.${i}.effort`,
        label: `Kanaal ${String.fromCharCode(65 + i)}: inspanning en kostenaanname`,
      },
      {
        key: `options.${i}.assumption`,
        label: `Kanaal ${String.fromCharCode(65 + i)}: onbekenden`,
      },
    ]),
    { key: "chosen", label: "Gekozen kanaal", type: "choice" },
    { key: "route", label: "Kleine route en passende volgende stap" },
  ],
  experiment: [
    { key: "audience", label: "Doelgroep en selectie" },
    { key: "hypothesis", label: "Hypothese" },
    { key: "metric", label: "Eén primaire maatstaf: teller" },
    { key: "denominator", label: "Noemer en cohortdefinitie" },
    { key: "start", label: "Begin meetperiode", type: "date" },
    { key: "end", label: "Einde meetperiode", type: "date" },
    {
      key: "plannedCount",
      label: "Gepland aantal (leeg is onbekend)",
      type: "number",
    },
    {
      key: "budget",
      label: "Budgetaanname in EUR (leeg is onbekend)",
      type: "number",
    },
    { key: "effort", label: "Inspanning en tijdsgrens" },
    { key: "rule", label: "Vooraf vastgelegde beslisregel en mogelijke stop" },
    {
      key: "confounders",
      label: "Mogelijke verstoringen en selectiebeperkingen",
    },
  ],
};
function Sheet({
  worksheet,
  ventureId,
}: {
  worksheet: Worksheet;
  ventureId: string;
}) {
  const { progress, store, status } = useProgress();
  const note = getMarketingNotes(progress.notes, ventureId).find(
    (n) => parseMarketingNote(n.text).worksheet === worksheet,
  );
  const saved = note ? parseMarketingNote(note.text) : undefined;
  const [recordId] = useState(() => saved?.recordId ?? crypto.randomUUID());
  const entityId = marketingEntityId({ recordId, worksheet });
  const [values, setValues] = useDraftState<Record<string, string>>(`marketing:${ventureId}:${worksheet}`, "values",
    saved ? draftToFields(saved) : {},
  );
  const [kind, setKind] = useDraftState<"practice" | "real">(`marketing:${ventureId}:${worksheet}`, "kind",
    saved?.kind ?? "practice",
  );
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");
  const title = sheets.find((s) => s.id === worksheet)!;
  const incomplete = saved ? missingFields(saved) : [];
  function update(key: string, value: string) {
    setValues((v) => ({ ...v, [key]: value }));
    setMessage("");
  }
  return (
    <form
      className="module-panel workspace-form"
      onSubmit={(e) => {
        e.preventDefault();
        try {
          const draft = fieldsToDraft(worksheet, ventureId, kind, {
            ...values,
            recordId,
          });
          if (
            !store.dispatch({
              ...eventBase(entityId),
              type: "reflection-saved",
              payload: { text: JSON.stringify(draft) },
            })
          )
            throw new Error(
              "Bewaren lukte niet. Herstel je opslag via Instellingen; je invoer blijft hier staan.",
            );
          store.clearDraft(`marketing:${ventureId}:${worksheet}`);
          setError("");
          setMessage(
            `Werkblad bewaard${missingFields(draft).length ? " als onvolledig concept" : " met alle planvelden ingevuld"}. Dit is geen onafhankelijke inhoudsbeoordeling.`,
          );
        } catch (issue) {
          setError(
            issue instanceof Error ? issue.message : "Controleer je invoer.",
          );
        }
      }}
    >
      <h2>{title.title}</h2>
      <p className="muted">
        Weekmissie:{" "}
        {registry.missions.find((m) => m.id === title.missionId)?.title}. Automatische concepten en bewust bewaarde versies komen in je backup.
        Open invoer wordt per werkblad en venture hersteld.
      </p>
      {saved && (
        <p className="small muted">
          Laatst bewaard: {note!.updatedAt.slice(0, 16).replace("T", " ")} UTC ·{" "}
          {saved.kind === "practice"
            ? "fictieve oefening"
            : "eigen gegevens, zelfgerapporteerd"}{" "}
          ·{" "}
          {incomplete.length
            ? `${incomplete.length} planvelden nog open`
            : "alle planvelden ingevuld"}
          . Geen bewijs dat een campagne is uitgevoerd.
        </p>
      )}
      <fieldset disabled={status === "blocked"}>
        <label htmlFor={`${worksheet}-kind`}>Soort werk</label>
        <select
          id={`${worksheet}-kind`}
          value={kind}
          onChange={(e) => {
            setKind(e.target.value as "practice" | "real");
            setMessage("");
          }}
        >
          <option value="practice">Fictieve oefening</option>
          <option value="real">Eigen gegevens, zelfgerapporteerd</option>
        </select>
        <button
          className="button button-secondary"
          type="button"
          onClick={() => {
            setValues(draftToFields(fictionalDraft(worksheet, ventureId)));
            setKind("practice");
            setError("");
            setMessage(
              "Fictief Papierpad-concept geladen. Dit vervangt alleen de open invoer; bewaren is een aparte stap.",
            );
          }}
        >
          Laad fictief voorbeeld voor dit werkblad
        </button>
        {config[worksheet].map((f) => (
          <div key={f.key} className="lab-field">
            <label htmlFor={`${worksheet}-${f.key}`}>{f.label}</label>
            {f.type === "choice" ? (
              <select
                id={`${worksheet}-${f.key}`}
                value={values[f.key] || "a"}
                onChange={(e) => update(f.key, e.target.value)}
              >
                {["a", "b", "c"].map((v) => (
                  <option key={v} value={v}>
                    {v.toUpperCase()}
                  </option>
                ))}
              </select>
            ) : f.type ? (
              <input
                id={`${worksheet}-${f.key}`}
                type={f.type === "date" ? "date" : "text"}
                inputMode={f.type === "number" ? "decimal" : undefined}
                value={values[f.key] ?? ""}
                onChange={(e) => update(f.key, e.target.value)}
                placeholder={f.type === "number" ? "Onbekend" : undefined}
              />
            ) : (
              <textarea
                id={`${worksheet}-${f.key}`}
                rows={3}
                maxLength={180}
                value={values[f.key] ?? ""}
                onChange={(e) => update(f.key, e.target.value)}
              />
            )}
          </div>
        ))}
        <div className="note-box">
          <strong>Zelfreview vóór bewaren</strong>
          <p>
            Zijn doelgroep, belofte, bewijs, kanaal en meting in verhouding? Wat
            is feit, aanname of onbekend? Welk tegenbewijs zou je keuze
            veranderen? Drie varianten zijn concepten, geen testresultaten.
            Compacte velden: maximaal 180 tekens per tekstveld.
          </p>
        </div>
        <label htmlFor={`${worksheet}-review`}>
          Mijn onderbouwde zelfreview
        </label>
        <textarea
          id={`${worksheet}-review`}
          maxLength={180}
          rows={3}
          value={values.review ?? ""}
          onChange={(e) => update("review", e.target.value)}
        />
        <button className="button button-primary">
          Bewaar {title.title.toLowerCase()}
        </button>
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
            ? "Alleen in dit tabblad; exporteer vóór afsluiten."
            : "Opgeslagen in deze browser."}
        </p>
      )}
      <p>
        <Link className="text-link" href="/ventures/">
          Koppel dit bewaarde werk aan praktijkbewijs
        </Link>
        . Kies daar dezelfde venture en de genoemde weekmissie; je kunt één
        bewaard werkblad als observatie overnemen. Labwerk geeft geen extra XP.
      </p>
    </form>
  );
}
function Funnel() {
  const [stages, setStages] = useDraftState<FunnelStage[]>("marketing:funnel", "stages",
    stageNames.map((name, i) => ({
      count: null,
      definition: i
        ? `${name} uit hetzelfde bezoekerscohort`
        : "Unieke bezoekers in het afgebakende cohort",
      start: "",
      end: "",
    })),
  );
  const [label, setLabel] = useDraftState("marketing:funnel", "label",
    "Eigen invoer — onbekende velden blijven leeg",
  );
  const result = calculateFunnel(stages);
  const update = (i: number, patch: Partial<FunnelStage>) => {
    setStages((s) => s.map((v, j) => (i === j ? { ...v, ...patch } : v)));
    setLabel("Open rekenconcept — automatisch bewaard bij beschikbare browseropslag, geen uitgevoerde campagne");
  };
  return (
    <section className="module-panel" id="funnel">
      <h2>Funnelcalculator</h2>
      <p>
        Vier geneste groepen uit hetzelfde cohort en dezelfde
        waarnemingsperiode. Dit is een rekenmodel, geen tracking of
        voorspelling. De rekeninvoer wordt niet bewaard; neem een onderbouwde
        uitkomst over in je resultaatlog.
      </p>
      <button
        className="button button-secondary"
        onClick={() => {
          setStages(
            stageNames.map((name, i) => ({
              count: [100, 10, 4, 2][i],
              definition: i
                ? `${name} uit hetzelfde bezoekerscohort`
                : "Unieke bezoekers in het afgebakende cohort",
              start: "2026-12-01",
              end: "2026-12-07",
            })),
          );
          setLabel(
            "Fictief rekenvoorbeeld — 100 bezoekers, 10 leads, 4 gesprekken, 2 klanten",
          );
        }}
      >
        Vul fictief funnelvoorbeeld in
      </button>
      <p className="small muted">{label}</p>
      <div className="funnel-input-grid">
        {stages.map((s, i) => (
          <fieldset key={stageNames[i]}>
            <legend>{stageNames[i]}</legend>
            <label htmlFor={`funnel-count-${i}`}>
              Aantal {stageNames[i].toLowerCase()}
            </label>
            <input
              id={`funnel-count-${i}`}
              type="number"
              min="0"
              step="1"
              value={s.count ?? ""}
              placeholder="Onbekend"
              onChange={(e) =>
                update(i, {
                  count: e.target.value === "" ? null : Number(e.target.value),
                })
              }
            />
            <label htmlFor={`funnel-definition-${i}`}>
              Definitie {stageNames[i].toLowerCase()}
            </label>
            <textarea
              id={`funnel-definition-${i}`}
              rows={3}
              maxLength={180}
              value={s.definition}
              onChange={(e) => update(i, { definition: e.target.value })}
            />
            <label htmlFor={`funnel-start-${i}`}>
              Beginperiode {stageNames[i].toLowerCase()}
            </label>
            <input
              id={`funnel-start-${i}`}
              type="date"
              value={s.start}
              onChange={(e) => update(i, { start: e.target.value })}
            />
            <label htmlFor={`funnel-end-${i}`}>
              Eindperiode {stageNames[i].toLowerCase()}
            </label>
            <input
              id={`funnel-end-${i}`}
              type="date"
              value={s.end}
              onChange={(e) => update(i, { end: e.target.value })}
            />
          </fieldset>
        ))}
      </div>
      <div aria-live="polite">
        {result.issues.length > 0 && (
          <ul className="note-box">
            {result.issues.map((t) => (
              <li key={t}>{t}</li>
            ))}
          </ul>
        )}
        <dl className="funnel-results">
          {result.ratios.map((r) => (
            <div key={`${r.from}-${r.to}`}>
              <dt>
                {stageNames[r.from]} → {stageNames[r.to]}
              </dt>
              <dd>
                {r.percent === null
                  ? "Niet berekenbaar"
                  : `${r.percent.toLocaleString("nl-BE", { maximumFractionDigits: 2 })}%`}
                <small>
                  Teller: {r.numerator ?? "onbekend"} · noemer:{" "}
                  {r.denominator ?? "onbekend"}
                </small>
              </dd>
            </div>
          ))}
        </dl>
        <p className="small muted">
          {result.smallSample
            ? "Kleine aantallen: één extra persoon kan de ratio sterk veranderen. "
            : ""}
          Een berekende verhouding bewijst geen oorzakelijk kanaaleffect of
          toekomstige omzet. Geen statistische zekerheid berekend.
        </p>
      </div>
    </section>
  );
}
export function MarketingLab() {
  const { progress, store, status } = useProgress();
  const [tab, setTab] = useDraftState<Worksheet>(`marketing:selection:${progress.profile.activeVentureId ?? "general"}`, "tab", "positioning", value => sheets.some(s => s.id === value));
  if (status === "loading") return <p>Je marketingwerk laden…</p>;
  const active = progress.ventures.find(
    (v) => v.id === progress.profile.activeVentureId,
  );
  const choices = [
    ...new Map([
      ...progress.ventures.map((v) => [v.id, v.name] as const),
      ...["Reviewell", "SOLRIO", "QDocs", "Shatterpath"]
        .filter(
          (name) => !progress.ventures.some((v) => v.id === name.toLowerCase()),
        )
        .map((name) => [name.toLowerCase(), name] as const),
    ]).entries(),
  ];
  return (
    <>
      <section className="venture-toolbar">
        <label htmlFor="marketing-venture">
          Focusventure voor alle vier werkbladen
        </label>
        <select
          id="marketing-venture"
          value={active?.id ?? ""}
          disabled={status === "blocked"}
          onChange={(e) =>
            progress.ventures.some((v) => v.id === e.target.value)
              ? store.activateVenture(e.target.value)
              : store.chooseVenture(e.target.value)
          }
        >
          <option value="">Kies je context</option>
          {choices.map(([id, name]) => (
            <option key={id} value={id}>
              {name}
            </option>
          ))}
        </select>
        <Link href="/ventures/" className="text-link">
          Andere venture toevoegen
        </Link>
      </section>
      <p className="note-box">
        Er worden geen bedrijfsgegevens opgehaald. Het fictieve
        Papierpad-voorbeeld is oefenmateriaal, ook wanneer je QDocs of een
        andere eigen venture als context kiest. Een opgeslagen plan start geen
        mail, advertentie, publicatie of tracking.
      </p>
      {active ? (
        <div key={active.id}>
          <div className="lab-tabs" aria-label="Marketingwerkbladen">
            {sheets.map((s) => (
              <button
                key={s.id}
                aria-pressed={tab === s.id}
                className="button button-secondary"
                onClick={() => setTab(s.id)}
              >
                {s.title}
              </button>
            ))}
          </div>
          {sheets.map((s) => (
            <div key={s.id} hidden={tab !== s.id}>
              <Sheet worksheet={s.id} ventureId={active.id} />
            </div>
          ))}
        </div>
      ) : (
        <p>
          Kies eerst een context om werkbladen te bewaren. Je kunt ook een
          fictieve oefenventure toevoegen.
        </p>
      )}
      <Funnel />
    </>
  );
}
