"use client";

import { useState } from "react";
import {
  createExport,
  MAX_IMPORT_BYTES,
  orphanedIds,
  parseImport,
  type Progress,
} from "@/lib/progress/schema";
import { totalXP } from "@/lib/progress/model";
import { useProgress } from "./progress-provider";
import { Icon } from "./icon";
import { StorageReload } from "./storage-reload";

function download(content: string, name: string) {
  const url = URL.createObjectURL(
    new Blob([content], { type: "application/json" }),
  );
  const anchor = document.createElement("a");
  anchor.href = url;
  anchor.download = name;
  anchor.click();
  setTimeout(() => URL.revokeObjectURL(url), 1000);
}

export function SettingsPanel() {
  const { progress, status, store } = useProgress();
  const [pending, setPending] = useState<Progress | null>(null);
  const [error, setError] = useState("");
  const [message, setMessage] = useState("");
  const [confirmed, setConfirmed] = useState(false);
  const ready = status !== "loading";
  const unknown = pending ? orphanedIds(pending) : [];
  return (
    <div className="settings-grid">
      <div>
        <section className="settings-section">
          <div className="section-heading">
            <h2>Een kopie voor jezelf</h2>
            <Icon name="shield" />
          </div>
          <p>
            Bewaar je resultaten en reflecties in een bestand. Je kunt ze later
            in dezelfde of een andere browser terugzetten.
          </p>
          <div className="data-summary">
            <span>{progress.events.length} acties</span>
            <span>{progress.notes.length} reflecties</span>
            <span>{totalXP(progress)} XP</span>
            <span>{progress.evidence.length} bewijsstukken</span>
            <span>{progress.ventures.length} ventures</span>
            <span>{progress.drafts?.length ?? 0} concepten</span>
          </div>
          <button
            className="button button-primary"
            disabled={!ready || status === "blocked"}
            onClick={() => {
              download(
                JSON.stringify(createExport(progress)),
                `royal-skills-backup-${new Date().toISOString().slice(0, 10)}.json`,
              );
              setMessage("Je backup is aangeboden als download.");
            }}
          >
            Download mijn backup
          </button>
          <p className="small muted">
            Het bestand bevat je ingevoerde tekst. Bewaar het op een
            privélocatie.
          </p>
        </section>
        <section className="settings-section">
          <h2>Een backup terugzetten</h2>
          <p>
            Kies een Academy-export van maximaal 1 MB. Je ziet eerst een
            controleoverzicht. Er verandert nog niets bij het kiezen van een
            bestand.
          </p>
          <label className="file-label" htmlFor="import-file">
            Selecteer je backupbestand
          </label>
          <input
            id="import-file"
            type="file"
            accept=".json,application/json"
            disabled={!ready}
            onChange={async (event) => {
              const file = event.target.files?.[0];
              event.target.value = "";
              setPending(null);
              setError("");
              setMessage("");
              setConfirmed(false);
              if (!file) return;
              try {
                if (file.size > MAX_IMPORT_BYTES)
                  throw new Error("Het bestand is groter dan 1 MB.");
                setPending(parseImport(await file.text()));
              } catch (issue) {
                setError(
                  issue instanceof Error
                    ? issue.message
                    : "Dit bestand kon niet worden gelezen.",
                );
              }
            }}
          />
          {error && (
            <p className="error-text" role="alert">
              {error}
            </p>
          )}
          {pending && (
            <div className="import-preview">
              <h3>Controleer je import</h3>
              <dl>
                <div><dt>Automatische concepten</dt><dd>{pending.drafts?.length ?? 0}</dd></div>
                <div>
                  <dt>Acties</dt>
                  <dd>{pending.events.length}</dd>
                </div>
                <div>
                  <dt>Reflecties</dt>
                  <dd>{pending.notes.length}</dd>
                </div>
                <div>
                  <dt>Praktijkbewijzen</dt>
                  <dd>{pending.evidence.length}</dd>
                </div>
                <div>
                  <dt>Ventures</dt>
                  <dd>{pending.ventures.length}</dd>
                </div>
                <div>
                  <dt>XP voor beschikbare inhoud</dt>
                  <dd>{totalXP(pending)}</dd>
                </div>
              </dl>
              {unknown.length > 0 && (
                <p>
                  Deze backup bevat {unknown.length} verwijzingen naar inhoud
                  die hier niet beschikbaar is. De gegevens blijven bewaard,
                  maar tellen niet mee voor deze eerste leercyclus.
                </p>
              )}
              <p>
                Download eerst een backup van je huidige gegevens. Terugzetten
                vervangt je huidige voortgang; resultaten worden niet
                samengevoegd.
              </p>
              <label className="confirm-label">
                <input
                  type="checkbox"
                  checked={confirmed}
                  onChange={(event) => setConfirmed(event.target.checked)}
                />
                Ik wil mijn huidige voortgang vervangen door deze backup.
              </label>
              <div className="button-row">
                <button
                  className="button button-primary"
                  disabled={!confirmed}
                  onClick={() => {
                    try {
                      store.replace(pending);
                      setPending(null);
                      setConfirmed(false);
                      setError("");
                      setMessage(
                        "Backup teruggezet en opgeslagen in deze browser.",
                      );
                    } catch (issue) {
                      setError(
                        issue instanceof Error
                          ? issue.message
                          : "Importeren is niet gelukt.",
                      );
                    }
                  }}
                >
                  Vervang mijn voortgang
                </button>
                <button
                  className="button button-secondary"
                  onClick={() => setPending(null)}
                >
                  Annuleren
                </button>
              </div>
            </div>
          )}
          {message && (
            <p className="success-message" role="status">
              {message}
            </p>
          )}
        </section>
        <StorageReload />
        <section className="settings-section">
          <h2>Automatisch bewaarde concepten</h2>
          <p>Onvolledige invoer wordt bij iedere wijziging in deze browser bewaard, zonder beoordeling of XP. Alleen bewust indienen maakt er een leerresultaat of bewijsstuk van. Concepten gaan mee in je JSON-backup. Bestanden, importbevestigingen en privacytoestemmingen worden niet automatisch hersteld.</p>
          {progress.drafts?.length ? <>
            <p>{progress.drafts.length} concepten bewaard. Een concept hoort bijvoorbeeld bij één les, venturewerkblad of capstonefase.</p>
            <button type="button" className="button button-secondary" disabled={status === "blocked" || !ready} onClick={() => {
              if (!window.confirm("Alle automatische concepten wissen? Je ingediende resultaten, notities en praktijkbewijzen blijven behouden. Download eerst een backup als je twijfelt.")) return;
              if (store.clearDraft()) setMessage("Automatische concepten gewist. Ingediende resultaten zijn behouden.");
            }}>Wis alleen automatische concepten</button>
          </> : <p>Er zijn nog geen automatische concepten.</p>}
          <p className="small muted">Bij geblokkeerde of volle opslag kan werk alleen in het tabblad blijven staan. Volg dan de opslagmelding en download een backup vóór sluiten. Browsergegevens wissen kan ook concepten verwijderen.</p>
        </section>
        {status === "blocked" && (
          <section className="settings-section recovery-section">
            <h2>Herstel zonder overschrijven</h2>
            <p>
              Je oorspronkelijke opslag blijft intact. Download het originele
              bestand vóór je een geldige backup terugzet. Of werk tijdelijk
              zonder op te slaan.
            </p>
            <div className="button-row">
              <button
                className="button button-secondary"
                onClick={() =>
                  download(
                    store.originalData() ?? "",
                    "royal-skills-originele-opslag.json",
                  )
                }
              >
                Bewaar originele opslag
              </button>
              <button
                className="button button-secondary"
                onClick={store.temporarySession}
              >
                Tijdelijk verder zonder opslag
              </button>
            </div>
          </section>
        )}
      </div>
      <aside className="settings-aside">
        <Icon name="shield" size={32} />
        <h2>Alleen in deze browser</h2>
        <p>
          Je voortgang wordt lokaal bewaard. Er is geen account, cloudsync of
          externe analytics.
        </p>
        <ul>
          <li>Browseropslag is niet versleuteld.</li>
          <li>
            Een ander apparaat of adres heeft niet automatisch dezelfde
            voortgang.
          </li>
          <li>Wissen van browsergegevens kan je resultaten verwijderen.</li>
          <li>Privémodus kan je voortgang bij het sluiten wissen.</li>
          <li>Maak regelmatig een backup.</li>
        </ul>
        <h3>Ook op GitHub Pages</h3>
        <p>
          Op een gehoste versie blijven je bewaarde resultaten na herladen in
          dezelfde browser beschikbaar. GitHub bewaart geen backup van je
          voortgang. Er is geen synchronisatie tussen telefoon en computer.
        </p>
        <p>
          Verhuis je van de lokale app naar een webadres? Download hier eerst
          je backup. Open op het nieuwe adres Instellingen, selecteer het
          bestand, controleer de preview en bevestig het terugzetten.
        </p>
        <p className="small">
          Gebruik één vaste URL. Andere projecten op hetzelfde github.io-domein
          delen de browseropslag; een mappad is geen aparte privacygrens.
          Bij hosting ontvangt de host normale webverzoeken, waaronder je
          IP-adres. Je leerinvoer wordt door deze app niet verstuurd.
        </p>
        <p className="small">
          Deze website heeft geen AI-provider aangesloten. Er worden geen
          reflecties naar een model verstuurd.
        </p>
      </aside>
    </div>
  );
}
