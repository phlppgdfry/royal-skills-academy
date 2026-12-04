import { appendEvent } from "./model";
import {
  emptyProgress,
  eventSchema,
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

  replace = (progress: Progress) => {
    const validated = progressSchema.parse(progress);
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
