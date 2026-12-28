"use client";
import { useEffect, useRef, useState, type FormEvent } from "react";
import { useProgress } from "@/components/progress-provider";
import { useUnsavedChanges } from "./use-unsaved-changes";

/** Uncontrolled FormData forms. Controlled fields use useDraftState instead. */
export function useFormDraft(scope: string, skip: string[] = []) {
  const { store, status } = useProgress();
  const ref = useRef<HTMLFormElement>(null);
  const [unprotected, setUnprotected] = useState(false);
  useUnsavedChanges(unprotected);
  const skipKey = skip.join(",");
  useEffect(() => {
    if (status === "loading" || status === "blocked" || !ref.current) return;
    const raw = store.getSnapshot().progress.drafts?.find(d => d.scope === scope)?.values.form;
    const fields: unknown = raw ? JSON.parse(raw) : {};
    if (typeof fields !== "object" || fields === null || Array.isArray(fields)) return;
    for (const element of Array.from(ref.current.elements)) {
      if (!(element instanceof HTMLInputElement || element instanceof HTMLTextAreaElement || element instanceof HTMLSelectElement) || !element.name || skipKey.split(",").includes(element.name) || element.name === "confirmed") continue;
      const value = (fields as Record<string, unknown>)[element.name];
      if (element instanceof HTMLInputElement && ["file", "password", "checkbox", "radio", "hidden"].includes(element.type)) continue;
      element.value = typeof value === "string" ? value : element instanceof HTMLSelectElement
        ? Array.from(element.options).find(o => o.defaultSelected)?.value ?? element.options[0]?.value ?? ""
        : element.defaultValue;
    }
  }, [scope, store, status, skipKey]);
  function capture(event: FormEvent<HTMLFormElement>) {
    const fields: Record<string, string> = {};
    for (const element of Array.from(event.currentTarget.elements)) {
      if (!(element instanceof HTMLInputElement || element instanceof HTMLTextAreaElement || element instanceof HTMLSelectElement) || !element.name || skip.includes(element.name) || element.name === "confirmed") continue;
      if (element instanceof HTMLInputElement && ["file", "password", "checkbox", "radio", "hidden"].includes(element.type)) continue;
      fields[element.name] = element.value;
    }
    try { setUnprotected(!store.saveDraft(scope, "form", fields)); }
    catch { setUnprotected(true); }
  }
  return { ref, onInput: capture, onChange: capture };
}
