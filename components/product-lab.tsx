"use client";
import { useDraftState } from "@/lib/progress/use-draft-state";
import Link from "next/link";
import { useState } from "react";
import { z } from "zod";
import { registry } from "@/lib/content/registry";
import { useProgress } from "./progress-provider";
import { eventBase } from "@/lib/progress/model";
import {
  productEntityId,
  productNotes,
  parseProductNote,
  productFields,
  productFromFields,
  productFixture,
  productSheets,
  experimentKeys,
  type ProductSheet,
} from "@/lib/product/drafts";
import { productHistory } from "@/lib/product/history";
import { productFieldConfig, productLabel } from "@/lib/product/fields";
import {
  assumptionPriority,
  priceContribution,
  retentionResult,
} from "@/lib/product/models";
const choices = {
  pending: "Nog geen besluit",
  continue: "Doorgaan met begrensde stap",
  adjust: "Aanpassen",
  stop: "Stoppen",
};
function Sheet({
  worksheet,
  ventureId,
}: {
  worksheet: ProductSheet;
  ventureId: string;
}) {
  const { progress, store, status } = useProgress();
  const notes = productNotes(progress.notes, ventureId);
  const note = notes.find(
      (n) => parseProductNote(n.text).worksheet === worksheet,
    ),
    saved = note ? parseProductNote(note.text) : undefined;
  const [recordId] = useState(() => saved?.recordId ?? crypto.randomUUID());
  const [values, setValues] = useDraftState<Record<string, string>>(`product:${ventureId}:${worksheet}`, "values",
    saved ? productFields(saved) : {},
  );
  const [kind, setKind] = useDraftState<"practice" | "real">(`product:${ventureId}:${worksheet}`, "kind",
    saved?.kind ?? "practice",
  );
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");
  const history = productHistory(progress.events, ventureId);
  const plans = history.filter((h) => h.draft.worksheet === "experiment");
  const title = productSheets.find((s) => s.id === worksheet)!;
  function update(key: string, value: string) {
    setValues((v) => ({
      ...v,
      [key]: value,
      ...(worksheet === "experiment" && experimentKeys.some((k) => k === key)
        ? { revisionReason: "" }
        : {}),
    }));
    setMessage("");
  }
  function load(negative = false) {
    const draft = productFixture(
      worksheet,
      ventureId,
      plans.at(-1)?.eventId ?? "",
      negative,
    );
    setValues(productFields(draft));
    setKind("practice");
    setError("");
    setMessage(
      "Fictief oefenconcept geladen; het is nog niet bewaard en er is niets uitgevoerd.",
    );
  }
  let preview;
  try {
    preview = productFromFields(worksheet, ventureId, kind, {
      ...values,
      recordId,
    });
  } catch {
    preview = undefined;
  }
  return (
    <form
      className="module-panel workspace-form"
      onSubmit={(e) => {
        e.preventDefault();
        try {
          const draft = productFromFields(worksheet, ventureId, kind, {
            ...values,
            recordId,
          });
          if (
            !store.dispatch({
              ...eventBase(productEntityId(draft)),
              type: "reflection-saved",
              payload: { text: JSON.stringify(draft) },
            })
          )
            throw new Error(
              "Bewaren lukte niet. Herstel je opslag via Instellingen; je invoer blijft hier staan.",
            );
          store.clearDraft(`product:${ventureId}:${worksheet}`);
          setError("");
          setMessage(
            "Productwerkblad bewaard. Dit is zelfgerapporteerd werk, geen onafhankelijke validatie. Alleen bewaarde versies komen in je backup.",
          );
        } catch (issue) {
          setError(
            issue instanceof z.ZodError
              ? (issue.issues[0]?.message ?? "Controleer de invoer.")
              : issue instanceof Error
                ? issue.message
                : "Controleer je invoer.",
          );
        }
      }}
    >
      <h2>{title.title}</h2>
      <p className="small muted">
        Weekmissie:{" "}
        {registry.missions.find((m) => m.id === title.missionId)?.title}.
        Compacte velden: maximaal 180 tekens. Bewaar vóór herladen, navigatie of
        venturewisseling.
      </p>
      {saved && (
        <p className="small muted">
          Laatst bewaard: {note!.updatedAt.slice(0, 16).replace("T", " ")} UTC ·{" "}
          {saved.kind === "practice"
            ? "fictieve oefening"
            : "eigen gegevens, zelfgerapporteerd"}
          .
        </p>
      )}
      <fieldset disabled={status === "blocked"}>
        <label htmlFor={`product-${worksheet}-kind`}>Soort werk</label>
        <select
          id={`product-${worksheet}-kind`}
          value={kind}
          onChange={(e) => {
            setKind(e.target.value as "practice" | "real");
            setMessage("");
          }}
        >
          <option value="practice">Fictieve oefening</option>
          <option value="real">Eigen gegevens, zelfgerapporteerd</option>
        </select>
        <div className="button-row">
          <button
            className="button button-secondary"
            type="button"
            onClick={() => load(false)}
          >
            Laad fictief voorbeeld
          </button>
          {worksheet === "decision" && (
            <button
              className="button button-secondary"
              type="button"
              onClick={() => load(true)}
            >
              Laad ontkrachtende oefenuitkomst
            </button>
          )}
        </div>
        {worksheet === "experiment" && (
          <p className="note-box">
            Bewaar criteria vóór je een resultaat noteert. Bij wijziging van
            bewaarde criteria is een reden nodig. Eerdere versies blijven in het
            log; een besluit verwijst naar één gekozen versie.
          </p>
        )}
        {worksheet === "decision" && (
          <p className="note-box">
            Niet uitgevoerd blijft plan. De uitgevoerde status is
            zelfgerapporteerd of een fictieve oefening; de app verifieert geen
            echte uitvoering. Gunstige en ontkrachtende oefenuitkomsten zijn
            alternatieve scenario’s, geen echte resultaten.
          </p>
        )}
        {productFieldConfig[worksheet].map((f) => {
          const id = `product-${worksheet}-${f.key}`,
            label = productLabel(f.key),
            value = values[f.key] ?? "";
          let options: [string, string][] | undefined;
          if (f.type === "choice")
            options = [
              ["a", "A"],
              ["b", "B"],
              ["c", "C"],
            ];
          if (f.type === "importance")
            options = [
              ["1", "1 · beperkt"],
              ["2", "2 · relevant"],
              ["3", "3 · doorslaggevend"],
            ];
          if (f.type === "strength")
            options = [
              ["0", "0 · ontbrekend"],
              ["1", "1 · zwak"],
              ["2", "2 · beperkt"],
              ["3", "3 · gerichter, zelf ingeschat"],
            ];
          if (f.type === "execution")
            options = [
              ["not-run", "Plan, nog niet uitgevoerd"],
              [
                "performed",
                kind === "practice"
                  ? "Uitgevoerd binnen fictieve oefening"
                  : "Uitgevoerd, zelfgerapporteerd",
              ],
            ];
          if (f.type === "verdict") options = Object.entries(choices);
          if (f.type === "reference")
            options = [
              ["", "Kies een eerder bewaarde proefversie"],
              ...plans.map(
                (h, i) =>
                  [
                    h.eventId,
                    `Proefversie ${i + 1} · ${h.occurredAt.slice(0, 16).replace("T", " ")} UTC`,
                  ] as [string, string],
              ),
            ];
          const fallback =
            f.type === "importance"
              ? "1"
              : f.type === "strength"
                ? "0"
                : f.type === "choice"
                  ? "a"
                  : f.type === "execution"
                    ? "not-run"
                    : f.type === "verdict"
                      ? "pending"
                      : "";
          return (
            <div key={f.key} className="lab-field">
              <label htmlFor={id}>{label}</label>
              {options ? (
                <select
                  id={id}
                  value={value || fallback}
                  onChange={(e) => update(f.key, e.target.value)}
                >
                  {options.map(([v, t]) => (
                    <option key={v} value={v}>
                      {t}
                    </option>
                  ))}
                </select>
              ) : f.type ? (
                <input
                  id={id}
                  type={f.type === "date" ? "date" : "text"}
                  inputMode={f.type === "number" ? "decimal" : undefined}
                  placeholder={f.type === "number" ? "Onbekend" : undefined}
                  value={value}
                  onChange={(e) => update(f.key, e.target.value)}
                />
              ) : (
                <textarea
                  id={id}
                  rows={3}
                  maxLength={180}
                  value={value}
                  onChange={(e) => update(f.key, e.target.value)}
                />
              )}
            </div>
          );
        })}
        <label htmlFor={`product-${worksheet}-review`}>
          Mijn onderbouwde zelfreview
        </label>
        <textarea
          id={`product-${worksheet}-review`}
          rows={3}
          maxLength={180}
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
      {preview?.worksheet === "assumptions" && (
        <div className="note-box">
          <h3>Transparante oefenprioriteit</h3>
          <p>
            Belangrijkheid × (3 − bewijssterkte), op jouw eigen invoer. Geen
            kansberekening of fitpercentage.
          </p>
          <ul>
            {preview.assumptions.map((a, i) => (
              <li key={i}>
                Aanname {String.fromCharCode(65 + i)}:{" "}
                {a.claim.trim()
                  ? `${a.importance} × (3 − ${a.strength}) = ${assumptionPriority(a.importance, a.strength)}`
                  : "nog geen uitspraak"}
              </li>
            ))}
          </ul>
        </div>
      )}
      {preview?.worksheet === "pricing" && (
        <div className="note-box">
          <h3>Prijs minus directe leverkosten</h3>
          <ul>
            {preview.options.map((o, i) => (
              <li key={i}>
                Optie {String.fromCharCode(65 + i)}:{" "}
                {priceContribution(o.price, o.cost) === null
                  ? "onbekend"
                  : `${priceContribution(o.price, o.cost)} EUR`}{" "}
                vóór overige kosten en eigen tijd. Inzet:{" "}
                {o.hours ?? "onbekend"} uur.
              </li>
            ))}
          </ul>
          <p>
            Geen optimale prijs of nettowinst berekend; vergelijk ook scope,
            waarde, capaciteit en alternatieven.
          </p>
        </div>
      )}
      {preview?.worksheet === "retention" && (
        <div className="note-box" aria-live="polite">
          <h3>Cohortberekening</h3>
          <ul>
            {retentionResult(preview).issues.map((i) => (
              <li key={i}>{i}</li>
            ))}
          </ul>
          <ul>
            {retentionResult(preview).ratios.map((r, i) => (
              <li key={i}>
                Venster {i + 1}:{" "}
                {r.percent === null
                  ? "niet berekenbaar"
                  : `${r.percent.toLocaleString("nl-BE", { maximumFractionDigits: 2 })}%`}{" "}
                · teller {r.returned ?? "onbekend"} / vaste noemer{" "}
                {r.size ?? "onbekend"}
                {!r.complete ? " · nog niet volledig waargenomen" : ""}
              </li>
            ))}
          </ul>
          <p>
            Kleine aantallen, selectie en gebruiksgelegenheid begrenzen de
            conclusie. Geen product-market-fitpercentage of causale uitspraak.
          </p>
        </div>
      )}
      <p>
        <Link className="text-link" href="/ventures/">
          Koppel bewaard werk aan praktijkbewijs
        </Link>
        . Kies dezelfde venture en de passende missie. Labwerk heeft geen eigen
        XP.
      </p>
    </form>
  );
}
function VersionLog({ ventureId }: { ventureId: string }) {
  const { progress } = useProgress();
  const history = productHistory(progress.events, ventureId),
    plans = history.filter((h) => h.draft.worksheet === "experiment"),
    decisions = history.filter((h) => h.draft.worksheet === "decision");
  return (
    <section className="module-panel">
      <h2>Proefcriteria en besluiten: versielog</h2>
      <p>
        Eerdere bewaarde versies blijven hier zichtbaar. Het log toont
        bewaarmomenten, geen onafhankelijke verificatie van echte gesprekken of
        uitvoering.
      </p>
      {!plans.length && <p>Nog geen proefcriteria bewaard.</p>}
      {plans.map((h, i) => {
        const d = h.draft;
        if (d.worksheet !== "experiment") return null;
        return (
          <details className="lesson-reference" key={h.eventId}>
            <summary>
              Proefversie {i + 1} ·{" "}
              {h.occurredAt.slice(0, 16).replace("T", " ")} UTC
            </summary>
            <p>
              {d.kind === "practice"
                ? "Fictieve oefencriteria"
                : "Eigen criteria, zelfgerapporteerd"}{" "}
              · bewaard plan, geen uitvoering geregistreerd door dit plan.
            </p>
            <p>
              Wijzigingsreden:{" "}
              {d.revisionReason ||
                (i === 0
                  ? "eerste bewaarde versie"
                  : "geen criteriumwijziging opgegeven")}
            </p>
            <dl>
              {experimentKeys.map((k) => (
                <div key={k}>
                  <dt>{productLabel(k)}</dt>
                  <dd>{d[k] || "nog open"}</dd>
                </div>
              ))}
            </dl>
          </details>
        );
      })}
      {decisions.map((h) => {
        const d = h.draft;
        if (d.worksheet !== "decision") return null;
        const index = plans.findIndex((p) => p.eventId === d.experimentEventId);
        return (
          <article className="evidence-record" key={h.eventId}>
            <h3>
              {choices[d.choice]} ·{" "}
              {d.kind === "practice"
                ? "fictieve oefening"
                : "zelfgerapporteerd"}
            </h3>
            <p>
              {h.occurredAt.slice(0, 16).replace("T", " ")} UTC ·{" "}
              {index < 0
                ? "geen proefversie gekozen"
                : `gekoppeld aan proefversie ${index + 1}`}{" "}
              ·{" "}
              {d.execution === "not-run"
                ? "plan, niet uitgevoerd"
                : "uitgevoerd volgens invoer"}
            </p>
            <p>{d.result || "nog geen uitkomst"}</p>
            <p>Tegenbewijs: {d.counterEvidence || "nog open"}</p>
            <p>Uitleg: {d.interpretation || "nog open"}</p>
            <p>Vervolg: {d.nextStep || "nog open"}</p>
          </article>
        );
      })}
    </section>
  );
}
export function ProductLab() {
  const { progress, store, status } = useProgress();
  const [tab, setTab] = useDraftState<ProductSheet>(`product:selection:${progress.profile.activeVentureId ?? "general"}`, "tab", "problem", value => productSheets.some(s => s.id === value));
  if (status === "loading") return <p>Je productwerk laden…</p>;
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
        <label htmlFor="product-venture">
          Focusventure voor dit productonderzoek
        </label>
        <select
          id="product-venture"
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
        De Werkbank-voorbeelden zijn fictief, ook als je een eigen venture
        kiest. Er worden geen klantreacties opgehaald of ingevuld. Geen proef,
        betaling, advertentie of nieuw ventureproduct wordt automatisch gestart.
        Open invoer blijft bij tabwisseling behouden; bewaar vóór navigatie of
        herladen.
      </p>
      {active ? (
        <div key={active.id}>
          <div className="lab-tabs" aria-label="Productwerkbladen">
            {productSheets.map((s) => (
              <button
                key={s.id}
                className="button button-secondary"
                aria-pressed={tab === s.id}
                onClick={() => setTab(s.id)}
              >
                {s.title}
              </button>
            ))}
          </div>
          {productSheets.map((s) => (
            <div key={s.id} hidden={tab !== s.id}>
              <Sheet worksheet={s.id} ventureId={active.id} />
            </div>
          ))}
          <VersionLog ventureId={active.id} />
        </div>
      ) : (
        <p>
          Kies een context om probleem, aanname en proefplan te bewaren. Een
          fictieve oefenventure is ook mogelijk.
        </p>
      )}
    </>
  );
}
