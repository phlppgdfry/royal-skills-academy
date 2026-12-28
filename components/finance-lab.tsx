"use client";
import { useDraftState } from "@/lib/progress/use-draft-state";
import Link from "next/link";
import { useState } from "react";
import { z } from "zod";
import { useProgress } from "./progress-provider";
import { eventBase } from "@/lib/progress/model";
import {
  financeNotes,
  parseFinanceNote,
  financeFields,
  financeFromFields,
  financeFixture,
  financeEntityId,
  scenarioKeys,
  periodLabel,
  type FinanceDraft,
} from "@/lib/finance/draft";
import {
  scenarioResult,
  cashPlan,
  npv,
  eur,
  addDays,
  periodValid,
  periodNames,
  type Period,
} from "@/lib/finance/math";
const scenarioNames = ["Base", "Upside", "Downside"];
const labels: Record<string, string> = {
  price: "Prijs per geleverde eenheid",
  cogsPerUnit: "Variabele productkosten per eenheid (COGS in dit model)",
  otherVariablePerUnit: "Andere variabele kosten per eenheid",
  fixedCosts: "Vaste resultaatkosten per periode",
  units: "Verkochte en geleverde eenheden per periode",
  cash: "Beschikbaar geld aan het begin van de periode",
  receipts: "Kasontvangsten per periode",
  payments: "Kasbetalingen per periode",
  acquisitionSpend: "Gekozen acquisitiekosten binnen de periodekosten",
  newCustomers: "Nieuwe klanten uit dezelfde gekozen periode/cohortbasis",
  contributionPerCustomer: "Bijdrage per klant vóór acquisitie, per periode",
  ltvPeriods: "Veronderstelde klantduur in perioden (0–120, optioneel)",
};
const views = [
  ["unit", "Bijdrage en marges"],
  ["cash", "Burn en runway"],
  ["cac", "CAC en payback"],
  ["scenarios", "Drie scenario’s"],
  ["plan", "13-weken-kasplan"],
  ["npv", "Contante waarde"],
  ["memo", "Besluitmemo"],
] as const;
type View = (typeof views)[number][0];
const num = (n: number | null) =>
  n === null
    ? "Onbekend / niet berekenbaar"
    : n.toLocaleString("nl-BE", { maximumFractionDigits: 2 });
const pct = (n: number | null) =>
  n === null
    ? "Niet berekenbaar"
    : `${(100 * n).toLocaleString("nl-BE", { maximumFractionDigits: 2 })}%`;
function Workbook({ ventureId }: { ventureId: string }) {
  const { progress, store, status } = useProgress();
  const note = financeNotes(progress.notes, ventureId)[0];
  const saved = note ? parseFinanceNote(note.text) : undefined;
  const [recordId] = useState(() => saved?.recordId ?? crypto.randomUUID());
  const [fields, setFields] = useDraftState<Record<string, string>>(`finance:${ventureId}`, "fields",
    saved ? financeFields(saved) : {},
  );
  const [kind, setKind] = useDraftState<"practice" | "real">(`finance:${ventureId}`, "kind",
    saved?.kind ?? "practice",
  );
  const [view, setView] = useDraftState<View>(`finance:${ventureId}`, "view", "unit", value => views.some(([id]) => id === value));
  const [message, setMessage] = useState(""),
    [error, setError] = useState("");
  const update = (k: string, v: string) => {
    setFields((f) => ({ ...f, [k]: v }));
    setMessage("");
  };
  let draft: FinanceDraft | undefined;
  let previewError = "";
  try {
    draft = financeFromFields(ventureId, recordId, kind, fields);
  } catch (issue) {
    previewError =
      issue instanceof Error ? issue.message : "Controleer de invoer.";
  }
  const results = draft?.scenarios.map((s) =>
      scenarioResult(s, draft.period, draft.start, draft.end),
    ),
    base = results?.[0];
  const input = (
    key: string,
    label: string,
    type: "text" | "date" = "text",
  ) => (
    <div className="lab-field" key={key}>
      <label htmlFor={`finance-${key}`}>{label}</label>
      <input
        id={`finance-${key}`}
        type={type}
        inputMode={type === "text" ? "decimal" : undefined}
        value={fields[key] ?? ""}
        placeholder={type === "text" ? "Onbekend" : undefined}
        onChange={(e) => update(key, e.target.value)}
      />
    </div>
  );
  const scenarioInput = (i: number, key: string) =>
    input(
      `scenarios.${i}.${key}`,
      `${scenarioNames[i]} · ${labels[key]}${["units", "newCustomers", "ltvPeriods"].includes(key) ? " (aantal)" : " (EUR)"}`,
    );
  const text = (key: string, label: string) => (
    <div className="lab-field">
      <label htmlFor={`finance-${key}`}>{label}</label>
      <textarea
        id={`finance-${key}`}
        rows={3}
        maxLength={180}
        value={fields[key] ?? ""}
        onChange={(e) => update(key, e.target.value)}
      />
    </div>
  );
  return (
    <form
      className="workspace-form"
      onSubmit={(e) => {
        e.preventDefault();
        try {
          const d = financeFromFields(ventureId, recordId, kind, fields);
          if (
            !store.dispatch({
              ...eventBase(financeEntityId(d)),
              type: "reflection-saved",
              payload: { text: JSON.stringify(d) },
            })
          )
            throw new Error(
              "Bewaren lukte niet. Herstel je opslag via Instellingen; je invoer blijft hier staan.",
            );
          store.clearDraft(`finance:${ventureId}`);
          setError("");
          setMessage(
            "Financieel rekenblad bewaard, inclusief alle scenario’s, kasweken en memo. Dit is geen professionele goedkeuring.",
          );
        } catch (issue) {
          setError(
            issue instanceof z.ZodError
              ? (issue.issues[0]?.message ?? "Controleer de invoer.")
              : issue instanceof Error
                ? issue.message
                : "Controleer de invoer.",
          );
        }
      }}
    >
      <section className="module-panel">
        <h2>Definities voor dit rekenblad</h2>
        <p>
          EUR, bedragen exclusief belastingen. In dit model is COGS volledig
          variabel; overige variabele kosten staan apart. Vaste resultaatkosten
          bevatten alle overige opgenomen kosten; acquisitiekosten zijn een
          gekozen deelverzameling en worden niet nogmaals afgetrokken. Rente,
          afschrijving en belastingen alleen als vereenvoudiging buiten model.
          Controleer of dit bij je eigen gegevens past.
        </p>
        {saved && (
          <p className="small muted">
            Laatst bewaard: {note!.updatedAt.slice(0, 16).replace("T", " ")} UTC
            ·{" "}
            {saved.kind === "practice"
              ? "fictieve oefening"
              : "eigen invoer, zelfgerapporteerd"}
            .
          </p>
        )}
        <fieldset disabled={status === "blocked"}>
          <label htmlFor="finance-kind">Soort invoer</label>
          <select
            id="finance-kind"
            value={kind}
            onChange={(e) => {
              setKind(e.target.value as "practice" | "real");
              setMessage("");
            }}
          >
            <option value="practice">Fictieve oefening</option>
            <option value="real">
              Eigen invoer en aannames, zelfgerapporteerd
            </option>
          </select>
          <button
            className="button button-secondary"
            type="button"
            onClick={() => {
              setFields(financeFields(financeFixture(ventureId, recordId)));
              setKind("practice");
              setError("");
              setMessage(
                "Fictief rekenvoorbeeld geladen; dit vervangt alleen de open invoer. Bewaren is een aparte stap.",
              );
            }}
          >
            Laad fictief financieel voorbeeld
          </button>
          <label htmlFor="finance-period">
            Gelijke periode voor alle drie scenario’s
          </label>
          <select
            id="finance-period"
            value={fields.period || "month"}
            onChange={(e) => update("period", e.target.value)}
          >
            <option value="month">Kalendermaand</option>
            <option value="week">Zeven opeenvolgende dagen</option>
            <option value="year">Kalenderjaar</option>
          </select>
          <p className="small muted">
            Een periodewijziging rekent bedragen niet automatisch om. Gebruik
            bijpassende datums en dezelfde definities. De weekplanning hieronder
            heeft een eigen startdatum.
          </p>
          <div className="finance-two">
            {input("start", "Begin scenario-periode", "date")}
            {input("end", "Einde scenario-periode", "date")}
          </div>
          {text(
            "costDefinition",
            "Kostendefinitie, inbegrepen posten en weglatingen",
          )}
          {text(
            "source",
            "Bron, cohortafbakening en onzekerheid van de invoer",
          )}
        </fieldset>
      </section>
      <div className="lab-tabs" aria-label="Financiële werkbladen">
        {views.map(([id, title]) => (
          <button
            type="button"
            className="button button-secondary"
            key={id}
            aria-pressed={view === id}
            onClick={() => setView(id)}
          >
            {title}
          </button>
        ))}
      </div>
      {previewError && (
        <p className="error-text" role="status">
          Berekening niet beschikbaar: {previewError} Je open invoer blijft
          staan.
        </p>
      )}
      {base?.issues.length ? (
        <ul className="note-box">
          {base.issues.map((i) => (
            <li key={i}>{i}</li>
          ))}
        </ul>
      ) : null}
      <fieldset disabled={status === "blocked"}>
        {view === "unit" && (
          <section className="module-panel">
            <h2>Bijdrage en marges · Base</h2>
            <p>
              Eenheid: één verkocht én geleverd product. Bijdrage = prijs − COGS
              per eenheid − andere variabele kosten. Brutomarge = (omzet − COGS)
              / omzet. Contributiemarge = (omzet − alle variabele kosten) /
              omzet. De productmix en kostenstructuur zijn constant
              verondersteld.
            </p>
            {[
              "price",
              "cogsPerUnit",
              "otherVariablePerUnit",
              "units",
              "fixedCosts",
            ].map((k) => scenarioInput(0, k))}
            <div className="note-box" aria-live="polite">
              <p>
                Bijdrage per eenheid: {eur(base?.unit.amount ?? null)} · ratio{" "}
                {pct(base?.unit.ratio ?? null)}.
              </p>
              <p>
                Omzet: {eur(base?.revenue ?? null)}. Bruto:{" "}
                {eur(base?.grossProfit ?? null)} ·{" "}
                {pct(base?.grossRatio ?? null)}.
              </p>
              <p>
                Totale bijdrage: {eur(base?.contribution ?? null)} ·{" "}
                {pct(base?.contributionRatio ?? null)}. Resultaat na genoemde
                vaste kosten: {eur(base?.profit ?? null)}.
              </p>
              <p>
                Break-even = vaste kosten / positieve eenheidsbijdrage, naar
                boven voor ondeelbare producten:{" "}
                {base?.breakEven === null
                  ? base.unit.amount !== null && base.unit.amount <= 0
                    ? "geen eindig break-evenpunt binnen dit model"
                    : "onbekend / niet berekenbaar"
                  : num(base?.breakEven ?? null)}{" "}
                eenheden.
              </p>
            </div>
          </section>
        )}
        {view === "cash" && (
          <section className="module-panel">
            <h2>Netto burn en runway · Base</h2>
            <p>
              Netto burn = kasbetalingen − kasontvangsten per{" "}
              {periodLabel((fields.period || "month") as Period)}. Runway =
              beschikbaar startgeld / positieve netto burn. Het saldo hoort bij
              de startdatum; de stromen zijn constant verondersteld. Een lening
              is niet vanzelf een terugkerende bedrijfsontvangst.
            </p>
            {["cash", "receipts", "payments"].map((k) => scenarioInput(0, k))}
            <div className="note-box" aria-live="polite">
              <p>
                Netto burn: {eur(base?.burn ?? null)} per{" "}
                {periodLabel((fields.period || "month") as Period)}.
              </p>
              <p>
                Runway:{" "}
                {base?.burn !== null &&
                base?.burn !== undefined &&
                base.burn <= 0
                  ? "geen eindige runway volgens deze formule (nul of negatieve burn)"
                  : `${num(base?.runway ?? null)} ${periodNames[(fields.period || "month") as Period]}`}
                .
              </p>
              <p>
                Geen zekerheid over overleving; grote losse betalingen, inning
                en nieuwe investeringen kunnen het tijdpad veranderen.
              </p>
            </div>
          </section>
        )}
        {view === "cac" && (
          <section className="module-panel">
            <h2>CAC en bijdragegerichte payback · Base</h2>
            <p>
              CAC = gekozen acquisitiekosten / nieuwe klanten op dezelfde
              periode/cohortbasis. Payback = CAC / positieve bijdrage per klant
              vóór acquisitie, per gekozen periode. Het kostenpakket moet bij je
              klantdefinitie passen. Dit bewijst geen kanaalcausaliteit.
            </p>
            {[
              "acquisitionSpend",
              "newCustomers",
              "contributionPerCustomer",
              "ltvPeriods",
            ].map((k) => scenarioInput(0, k))}
            <div className="note-box" aria-live="polite">
              <p>
                CAC:{" "}
                {draft?.scenarios[0].newCustomers === 0
                  ? "niet berekenbaar bij nul nieuwe klanten"
                  : eur(base?.cac ?? null)}
                .
              </p>
              <p>
                Payback:{" "}
                {draft?.scenarios[0].contributionPerCustomer !== null &&
                draft?.scenarios[0].contributionPerCustomer !== undefined &&
                draft.scenarios[0].contributionPerCustomer <= 0
                  ? "geen eindige terugverdientijd bij niet-positieve bijdrage"
                  : `${num(base?.payback ?? null)} ${periodNames[(fields.period || "month") as Period]}`}
                .
              </p>
              <p>
                Vereenvoudigd levensduurscenario: {eur(base?.ltv ?? null)} vóór
                overige kosten. Bijdrage blijft constant en de klant blijft en
                betaalt alle ingevulde perioden; uitval is niet apart
                gemodelleerd. Geen zekere LTV of optimale acquisitieprijs.
              </p>
            </div>
          </section>
        )}
        {view === "scenarios" && (
          <section className="module-panel">
            <h2>Base, Upside en Downside</h2>
            <p>
              Dezelfde periode en definities voor alle invoer. Namen zijn geen
              waarschijnlijkheden. Omzet en kosten zijn niet automatisch
              kasontvangsten en betalingen. De acquisitiekosten worden niet
              dubbel naast de vaste resultaatkosten afgetrokken.
            </p>
            <div className="finance-three">
              {scenarioNames.map((name, i) => (
                <section key={name}>
                  <h3>{name}</h3>
                  {scenarioKeys.map((k) => scenarioInput(i, k))}
                  <div className="note-box">
                    <p>Resultaat: {eur(results?.[i].profit ?? null)}.</p>
                    <p>Netto burn: {eur(results?.[i].burn ?? null)}.</p>
                    <p>
                      Break-even:{" "}
                      {results?.[i].unit.amount !== null &&
                      results?.[i].unit.amount !== undefined &&
                      results[i].unit.amount! <= 0
                        ? "geen eindig punt"
                        : num(results?.[i].breakEven ?? null)}{" "}
                      eenheden.
                    </p>
                  </div>
                </section>
              ))}
            </div>
            <p>
              Gevoeligheid: verander één invoer bewust en noteer in het memo wat
              het besluit doet kantelen. Scenario's bevatten aannames, geen
              voorspelde omzet of gerealiseerd resultaat.
            </p>
          </section>
        )}
        {view === "plan" && (
          <section className="module-panel">
            <h2>Dertienweken-kasplan</h2>
            <p>
              Iedere week: beginsaldo + ontvangsten − betalingen = eindsaldo.
              Alle bedragen EUR exclusief belastingen. Dit is een afzonderlijk
              weekschema, geen automatische omrekening van maandscenario’s. Een
              lege cel blijft onbekend en maakt latere doorlopende saldi
              onbekend; expliciet 0 betekent een nulaanname.
            </p>
            {input("cashOpening", "Kas aan begin van de eerste week (EUR)")}
            {input("cashStart", "Startdatum week 1", "date")}
            <div className="finance-two">
              {Array.from({ length: 13 }, (_, i) => {
                const row = draft
                  ? cashPlan(draft.cashOpening, draft.weeks)[i]
                  : undefined;
                const start = addDays(fields.cashStart ?? "", 7 * i);
                return (
                  <section className="finance-week" key={i}>
                    <h3>Week {i + 1}</h3>
                    <p className="small muted">
                      {start
                        ? `${start} tot ${addDays(start, 6)}`
                        : "Begin- en einddatum onbekend"}
                    </p>
                    {input(
                      `weeks.${i}.receipts`,
                      `Week ${i + 1} · ontvangsten EUR`,
                    )}
                    {input(
                      `weeks.${i}.payments`,
                      `Week ${i + 1} · betalingen EUR`,
                    )}
                    <p>
                      Netto: {eur(start ? (row?.net ?? null) : null)}. Eind kas:{" "}
                      {eur(start ? (row?.closing ?? null) : null)}.
                    </p>
                  </section>
                );
              })}
            </div>
            <p>
              Een negatief saldo is een modeltekort, geen automatisch
              beschikbare kredietruimte. Kijk ook naar tussentijdse tekorten.
            </p>
          </section>
        )}
        {view === "npv" && (
          <section className="module-panel">
            <h2>Extra rekenoefening: contante waarde</h2>
            <p>
              NPV = −startinvestering + som(kasstroom op einde periode t / (1 +
              rente per periode)^t). De startinvestering ligt op t=0. Rente en
              kasstromen gebruiken dezelfde gekozen periode. Geen persoonlijk
              beleggingsadvies of risico-oordeel; de discontovoet is een
              fictieve aanname.
            </p>
            {input("npv.investment", "Startinvestering EUR")}
            {input(
              "npv.ratePercent",
              "Rente per gekozen periode in procent (meer dan −100)",
            )}
            <label htmlFor="finance-npv.periods">
              Aantal gemodelleerde perioden
            </label>
            <select
              id="finance-npv.periods"
              value={fields["npv.periods"] || "2"}
              onChange={(e) => update("npv.periods", e.target.value)}
            >
              {[1, 2, 3].map((n) => (
                <option key={n} value={n}>
                  {n}
                </option>
              ))}
            </select>
            {Array.from(
              { length: Number(fields["npv.periods"] || 2) },
              (_, i) =>
                input(
                  `npv.cashflows.${i}`,
                  `Kasstroom einde periode ${i + 1} EUR`,
                ),
            )}
            <div className="note-box">
              <p>
                NPV:{" "}
                {eur(
                  draft && periodValid(draft.period, draft.start, draft.end)
                    ? npv(
                        draft.npv.investment,
                        draft.npv.ratePercent === null
                          ? null
                          : draft.npv.ratePercent / 100,
                        draft.npv.cashflows.slice(0, draft.npv.periods),
                      )
                    : null,
                )}
                .
              </p>
              <p>
                Onbekende kasstromen, rente ≤ −100% of buiten het veilige
                rekenbereik geven geen uitkomst. Positieve contante waarde
                binnen dit model is geen professionele investeringsgoedkeuring.
              </p>
            </div>
          </section>
        )}
        {view === "memo" && (
          <section className="module-panel">
            <h2>Financieel besluitmemo</h2>
            <p>
              Noem winst en kas apart, leg de invloedrijkste aanname vast en
              benoem wat een deskundige zou moeten controleren. Een scenario of
              leeruitkomst is geen professioneel financieel oordeel.
            </p>
            <label htmlFor="finance-decision">Begrensde keuze</label>
            <select
              id="finance-decision"
              value={fields.decision || "pending"}
              onChange={(e) => update("decision", e.target.value)}
            >
              <option value="pending">Nog geen besluit</option>
              <option value="continue">Doorgaan met beperkte stap</option>
              <option value="adjust">Aanpassen of uitstellen</option>
              <option value="stop">Stoppen</option>
            </select>
            {text(
              "reason",
              "Reden, kas/winstverschil en belangrijkste gevoeligheid",
            )}
            {text(
              "unknowns",
              "Onbekenden, tegenvaller en benodigde deskundige review",
            )}
            {text("review", "Mijn onderbouwde zelfreview")}
          </section>
        )}
      </fieldset>
      <section className="module-panel">
        <p className="small muted">
          Invoer: 1234,56 of 1234.56, maximaal twee decimalen, geen
          duizendtalseparatoren of exponenten. 1,000 is ongeldig. Aantallen zijn
          gehele getallen. Geldinvoer maximaal 1 miljard EUR per veld.
          Geldsommen en break-even gebruiken centen; ratio's en contante waarde
          behouden precisie tot weergave (EUR/percentages twee decimalen).
          Alleen break-eveneenheden ronden opwaarts af.
        </p>
        <button
          className="button button-primary"
          disabled={status === "blocked"}
        >
          Bewaar financieel rekenblad
        </button>
        {error && (
          <p className="error-text" role="alert">
            {error}
          </p>
        )}
        {message && (
          <p className="success-message" role="status">
            {message}{" "}
            {message.startsWith("Financieel rekenblad bewaard") &&
              (status === "session"
                ? "Alleen in dit tabblad; exporteer vóór sluiten."
                : "Opgeslagen in deze browser.")}
          </p>
        )}
        <p>
          <Link className="text-link" href="/ventures/">
            Koppel bewaard werk aan praktijkbewijs
          </Link>
          . Kies dezelfde venture en passende weekmissie. Bewaren of overnemen
          levert geen extra lab-XP op.
        </p>
      </section>
    </form>
  );
}
export function FinanceLab() {
  const { progress, store, status } = useProgress();
  if (status === "loading") return <p>Je financiële werk laden…</p>;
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
        <label htmlFor="finance-venture">
          Focusventure voor dit financiële model
        </label>
        <select
          id="finance-venture"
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
        <Link href="/ventures/">Andere venture toevoegen</Link>
      </section>
      <p className="note-box">
        Geen bank-, boekhoud- of marktintegratie. Fictieve voorbeelden zijn geen
        gegevens van je gekozen onderneming. Bewaar vóór herladen, navigatie of
        venturewisseling; de tabs delen open invoer. Dit lab is onderwijs, geen
        persoonlijk belasting- of beleggingsadvies.
      </p>
      {active ? (
        <Workbook key={active.id} ventureId={active.id} />
      ) : (
        <p>
          Kies eerst een context. Je kunt ook een fictieve oefenventure
          toevoegen.
        </p>
      )}
    </>
  );
}
