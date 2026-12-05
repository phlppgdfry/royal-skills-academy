"use client";

import { useState } from "react";
import { useProgress } from "./progress-provider";

export function StorageReload() {
  const { status, store } = useProgress();
  const [confirm, setConfirm] = useState(false);
  const [error, setError] = useState("");
  if (status !== "session") return null;
  return (
    <section className="settings-section">
      <h2>De bewaarde versie laden</h2>
      <p>
        Download eerst een export van je werk in dit tabblad. Deze actie
        vervangt alleen de werkversie in dit tabblad door wat nu in de
        browseropslag staat. Nog niet bewaarde formuliertekst staat niet in een
        export.
      </p>
      <label className="confirm-label">
        <input
          type="checkbox"
          checked={confirm}
          onChange={(e) => setConfirm(e.target.checked)}
        />
        Ik heb mijn werk veiliggesteld en wil de bewaarde versie laden.
      </label>
      <div className="button-row">
        <button
          className="button button-secondary"
          disabled={!confirm}
          onClick={() => {
            try {
              store.reloadFromStorage();
            } catch (issue) {
              setError(
                issue instanceof Error
                  ? issue.message
                  : "Herstellen is niet gelukt.",
              );
            }
          }}
        >
          Laad de bewaarde versie
        </button>
      </div>
      {error && (
        <p className="error-text" role="alert">
          {error}
        </p>
      )}
    </section>
  );
}
