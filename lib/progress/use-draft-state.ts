"use client";
import { useState, type Dispatch, type SetStateAction } from "react";
import { useProgress } from "@/components/progress-provider";
import { compatibleDraft } from "./drafts";
import { useUnsavedChanges } from "./use-unsaved-changes";

export function useDraftState<T>(scope: string, field: string, initial: T | (() => T), validate?: (value: unknown) => boolean): [T, Dispatch<SetStateAction<T>>] {
  const { progress, store } = useProgress();
  const [lazyDefault] = useState(initial);
  const fallback = typeof initial === "function" ? lazyDefault : initial;
  const [local, setLocal] = useState<{ scope: string; value: T } | null>(null);
  const [unprotected, setUnprotected] = useState(false);
  useUnsavedChanges(unprotected);
  function read(): T {
    if (unprotected && local?.scope === scope) return local.value;
    const raw = progress.drafts?.find(d => d.scope === scope)?.values[field];
    if (raw !== undefined) {
      try {
        const value: unknown = JSON.parse(raw);
        if (validate ? validate(value) : compatibleDraft(fallback, value)) return value as T;
      } catch { /* Invalid drafts stay in the backup; never execute or silently erase them. */ }
    }
    if (local?.scope === scope) return local.value;
    return fallback as T;
  }
  const value = read();
  const setValue: Dispatch<SetStateAction<T>> = next => {
    const updated = typeof next === "function" ? (next as (v: T) => T)(value) : next;
    setLocal({ scope, value: updated });
    try { setUnprotected(!store.saveDraft(scope, field, updated)); }
    catch { setUnprotected(true); }
  };
  return [value, setValue];
}
