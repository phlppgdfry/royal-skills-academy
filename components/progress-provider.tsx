"use client";

import {
  createContext,
  useContext,
  useEffect,
  useState,
  useSyncExternalStore,
  type ReactNode,
} from "react";
import { ProgressStore, type Snapshot } from "@/lib/progress/store";
import { STORAGE_KEY } from "@/lib/progress/schema";

const Context = createContext<(Snapshot & { store: ProgressStore }) | null>(
  null,
);

export function ProgressProvider({ children }: { children: ReactNode }) {
  const [store] = useState(() => new ProgressStore());
  const state = useSyncExternalStore(
    store.subscribe,
    store.getSnapshot,
    store.getServerSnapshot,
  );
  useEffect(() => {
    store.initialize(() => window.localStorage);
    const onStorage = (event: StorageEvent) => {
      if (
        (event.key === STORAGE_KEY || event.key === null) &&
        event.storageArea === window.localStorage
      )
        store.observeExternalChange(event.key === null ? null : event.newValue);
    };
    window.addEventListener("storage", onStorage);
    return () => window.removeEventListener("storage", onStorage);
  }, [store]);
  return (
    <Context.Provider value={{ ...state, store }}>{children}</Context.Provider>
  );
}

export function useProgress() {
  const context = useContext(Context);
  if (!context) throw new Error("ProgressProvider ontbreekt.");
  return context;
}
