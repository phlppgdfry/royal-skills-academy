import { appendEvent, eventBase } from "./model";
import { z } from "zod";
import { draftSchema } from "./drafts";
import { isoWeek } from "./calendar";
import {
  emptyProgress,
  createExport,
  MAX_IMPORT_BYTES,
  eventSchema,
  ventureSchema,
  evidenceSchema,
  progressSchema,
  STORAGE_KEY,
  type Progress,
  type ProgressEvent,
} from "./schema";

export type StoragePort = Pick<Storage, "getItem" | "setItem">;
export type Snapshot = {
  status: "loading" | "ready" | "session" | "blocked";
  progress: Progress;
  message: string | null;
};
const initial: Snapshot = {
  status: "loading",
  progress: emptyProgress(),
  message: null,
};

export class ProgressStore {
  private current = initial;
  private listeners = new Set<() => void>();
  private storage: StoragePort | null = null;
  private baseline: string | null = null;
  private loaded = false;
  getSnapshot = () => this.current;
  getServerSnapshot = () => initial;
  subscribe = (listener: () => void) => {
    this.listeners.add(listener);
    return () => {
      this.listeners.delete(listener);
    };
  };
  private update(value: Snapshot) {
    this.current = value;
    this.listeners.forEach((listener) => listener());
  }

  initialize(getStorage: () => StoragePort) {
    if (this.loaded) return;
    this.loaded = true;
    try {
      this.storage = getStorage();
      this.baseline = this.storage.getItem(STORAGE_KEY);
    } catch {
      this.update({
        ...initial,
        status: "session",
        message:
          "Browseropslag is niet toegankelijk. Je kunt tijdelijk oefenen; download een export vóór je dit tabblad sluit.",
      });
      return;
    }
    if (this.baseline === null) {
      this.update({ ...initial, status: "ready" });
      return;
    }
    try {
      const progress = progressSchema.parse(JSON.parse(this.baseline));
      this.update({ status: "ready", progress, message: null });
    } catch {
      this.update({
        ...initial,
        status: "blocked",
        message:
          "De bewaarde gegevens zijn beschadigd of van een onbekende versie. Ze zijn niet overschreven. Bewaar eerst het originele bestand of importeer een geldige backup.",
      });
    }
  }

  originalData = () => this.baseline;
  temporarySession = () =>
    this.update({
      ...this.current,
      status: "session",
      message:
        "Je werkt tijdelijk zonder opslag. De oorspronkelijke gegevens blijven staan. Download je nieuwe voortgang vóór je afsluit.",
    });

  private commit(progress: Progress) {
    if (this.current.status === "loading" || this.current.status === "blocked")
      return false;
    if (
      new TextEncoder().encode(JSON.stringify(createExport(progress)))
        .byteLength > MAX_IMPORT_BYTES
    ) {
      this.update({
        ...this.current,
        message:
          "Deze wijziging past niet meer in een herstelbare backup van 1 MB. Je huidige gegevens zijn behouden. Exporteer eerst je voortgang; de nieuwe invoer is nog niet bewaard.",
      });
      return false;
    }
    if (this.current.status === "session") {
      this.update({ ...this.current, progress });
      return true;
    }
    try {
      if (
        !this.storage ||
        this.storage.getItem(STORAGE_KEY) !== this.baseline
      ) {
        this.update({
          status: "session",
          progress,
          message:
            "Je opslag is in een ander tabblad gewijzigd. Je nieuwe werk blijft alleen in dit tabblad. Exporteer het en herlaad om de andere versie te bekijken.",
        });
        return true;
      }
      const serialized = JSON.stringify(progress);
      this.storage.setItem(STORAGE_KEY, serialized);
      this.baseline = serialized;
      this.update({ status: "ready", progress, message: null });
    } catch {
      this.update({
        status: "session",
        progress,
        message:
          "Opslaan lukte niet, mogelijk omdat de browseropslag vol of geblokkeerd is. Je werk blijft in dit tabblad. Download een export.",
      });
    }
    return true;
  }

  dispatch = (event: ProgressEvent) => {
    const validated = eventSchema.parse(event);
    return this.commit(
      progressSchema.parse(appendEvent(this.current.progress, validated)),
    );
  };

  saveDraft = (scope: string, field: string, value: unknown) => {
    const previous = this.current.progress.drafts?.find(d => d.scope === scope);
    const serialized = JSON.stringify(value);
    if (previous?.values[field] === serialized) return true;
    const draft = draftSchema.parse({ scope, updatedAt: new Date().toISOString(), values: { ...previous?.values, [field]: serialized } });
    return this.commit(progressSchema.parse({
      ...this.current.progress,
      drafts: [...(this.current.progress.drafts ?? []).filter(d => d.scope !== scope), draft],
    }));
  };

  clearDraft = (scope?: string, fields?: string[]) => {
    const { drafts, ...rest } = this.current.progress;
    if (!drafts?.length) return true;
    const remaining = scope ? drafts.flatMap(d => {
      if (d.scope !== scope) return [d];
      if (!fields) return [];
      const values = Object.fromEntries(Object.entries(d.values).filter(([field]) => !fields.includes(field)));
      return Object.keys(values).length ? [{ ...d, values }] : [];
    }) : [];
    return this.commit({ ...rest, ...(remaining.length ? { drafts: remaining } : {}) });
  };

  chooseVenture = (name: string) => {
    if (!name)
      return this.commit({
        ...this.current.progress,
        profile: { ...this.current.progress.profile, activeVentureId: null },
      });
    const displayName = ["Reviewell", "SOLRIO", "QDocs", "Shatterpath"].find(
      (item) => item.toLowerCase() === name.toLowerCase(),
    );
    if (!displayName) return false;
    const venture = {
      id: displayName.toLowerCase(),
      name: displayName,
      model: "",
      customerHypothesis: "",
      currentProblem: "",
      baselineMetrics: {},
      ...this.current.progress.ventures.find(
        (item) => item.id === displayName.toLowerCase(),
      ),
    };
    return this.commit(
      progressSchema.parse({
        ...this.current.progress,
        profile: {
          ...this.current.progress.profile,
          activeVentureId: venture.id,
        },
        ventures: [
          ...this.current.progress.ventures.filter(
            (item) => item.id !== venture.id,
          ),
          venture,
        ],
      }),
    );
  };

  observeExternalChange = (raw: string | null) => {
    if (!this.loaded || raw === this.baseline) return;
    this.update({
      ...this.current,
      status: "session",
      message:
        "Een ander tabblad heeft je voortgang gewijzigd. Dit tabblad houdt zijn eigen werk vast en schrijft niets meer naar opslag. Exporteer eerst je werk en laad daarna de bewaarde versie.",
    });
  };

  reloadFromStorage = () => {
    if (!this.storage)
      throw new Error(
        "Browseropslag is niet toegankelijk. Bewaar een export en controleer je browserinstellingen.",
      );
    try {
      const raw = this.storage.getItem(STORAGE_KEY);
      const progress =
        raw === null ? emptyProgress() : progressSchema.parse(JSON.parse(raw));
      this.baseline = raw;
      this.update({ status: "ready", progress, message: null });
      return true;
    } catch {
      throw new Error(
        "De bewaarde versie kon niet worden geladen. Je werk in dit tabblad blijft behouden.",
      );
    }
  };

  saveVenture = (input: z.infer<typeof ventureSchema>) => {
    const venture = ventureSchema.parse(input);
    return this.commit(
      progressSchema.parse({
        ...this.current.progress,
        profile: {
          ...this.current.progress.profile,
          activeVentureId: venture.id,
        },
        ventures: [
          ...this.current.progress.ventures.filter((v) => v.id !== venture.id),
          venture,
        ],
      }),
    );
  };

  activateVenture = (id: string) => {
    if (!this.current.progress.ventures.some((v) => v.id === id)) return false;
    return this.commit({
      ...this.current.progress,
      profile: { ...this.current.progress.profile, activeVentureId: id },
    });
  };

  submitEvidence = (input: z.infer<typeof evidenceSchema>) => {
    const evidence = evidenceSchema.parse(input);
    if (this.current.progress.evidence.some((e) => e.id === evidence.id))
      throw new Error(
        "Dit bewijs-ID bestaat al. Bestaand bewijs wordt niet overschreven.",
      );
    const progress = {
      ...this.current.progress,
      evidence: [...this.current.progress.evidence, evidence],
    };
    const event = eventSchema.parse({
      ...eventBase(evidence.missionId),
      type: "evidence-submitted",
      payload: { evidenceId: evidence.id },
      awardKey: `mission:${evidence.missionId}`,
    });
    return this.commit(progressSchema.parse(appendEvent(progress, event)));
  };

  submitWeeklyReview = (input: {
    ventureId: string;
    observation: string;
    decision: string;
    nextStep: string;
  }) => {
    const base = eventBase("weekly-review");
    const week = isoWeek(base.localDate);
    return this.dispatch({
      ...base,
      type: "weekly-review-submitted",
      payload: { ...input, week },
      awardKey: `weekly-review:${week}`,
    });
  };

  replace = (progress: Progress) => {
    const validated = progressSchema.parse(progress);
    if (
      new TextEncoder().encode(JSON.stringify(createExport(validated)))
        .byteLength > MAX_IMPORT_BYTES
    )
      throw new Error(
        "Deze gegevens zijn te groot voor een herstelbare backup van 1 MB. Je huidige voortgang blijft behouden.",
      );
    if (this.current.status === "loading") return false;
    try {
      const storage = this.storage;
      if (!storage || storage.getItem(STORAGE_KEY) !== this.baseline)
        throw new Error(
          "De opslag is gewijzigd of niet toegankelijk. Herlaad vóór je importeert.",
        );
      const serialized = JSON.stringify(validated);
      storage.setItem(STORAGE_KEY, serialized);
      this.baseline = serialized;
      this.update({ status: "ready", progress: validated, message: null });
      return true;
    } catch {
      throw new Error(
        "Importeren kon niet worden opgeslagen. Je huidige gegevens zijn niet vervangen. Controleer browseropslag en probeer opnieuw.",
      );
    }
  };
}
