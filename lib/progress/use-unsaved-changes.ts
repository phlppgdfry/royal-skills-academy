"use client";
import { useEffect } from "react";
import { useProgress } from "@/components/progress-provider";

export const UNSAVED_MESSAGE = "Je hebt onbewaarde invoer. Wil je die verlaten? Kies Annuleren om eerst te bewaren.";

/** Protect explicitly unsaved input; saved session-only work is covered by the storage banner. */
export function useUnsavedChanges(dirty: boolean, automaticallySaved = false) {
  const { status } = useProgress();
  useEffect(() => {
    if (!dirty || (automaticallySaved && status === "ready")) return;
    const beforeUnload = (event: BeforeUnloadEvent) => {
      event.preventDefault();
      event.returnValue = "";
    };
    const beforeLink = (event: MouseEvent) => {
      if (event.defaultPrevented || event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
      const target = event.target instanceof Element ? event.target.closest("a[href]") : null;
      if (!(target instanceof HTMLAnchorElement) || target.hasAttribute("download") || (target.target && target.target !== "_self")) return;
      const next = new URL(target.href, window.location.href);
      if (next.pathname === window.location.pathname && next.search === window.location.search && next.origin === window.location.origin) return;
      if (!window.confirm(UNSAVED_MESSAGE)) {
        event.preventDefault();
        event.stopPropagation();
      }
    };
    window.addEventListener("beforeunload", beforeUnload);
    document.addEventListener("click", beforeLink, true);
    return () => {
      window.removeEventListener("beforeunload", beforeUnload);
      document.removeEventListener("click", beforeLink, true);
    };
  }, [dirty, automaticallySaved, status]);
}
