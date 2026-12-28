"use client";
import { useDraftState } from "@/lib/progress/use-draft-state";
import { useState } from "react";
import Link from "next/link";
import { arenaRounds, arenaResult } from "@/lib/mastery/arena";
import { masteryHistory, masterySchema, masteryId } from "@/lib/mastery/records";
import { useUnsavedChanges, UNSAVED_MESSAGE } from "@/lib/progress/use-unsaved-changes";
import { eventBase } from "@/lib/progress/model";
import { useProgress } from "./progress-provider";
export function Arena() {
  const { progress, status, store } = useProgress();
  const saved = masteryHistory(progress.events).filter(n => n.data.mode === "arena");
  const [path, setPath] = useDraftState<string[]>("arena", "path", [], value => { try { return Array.isArray(value) && Boolean(arenaResult(value)); } catch { return false; } }), [reflection, setReflection] = useDraftState("arena", "reflection", ""), [message, setMessage] = useState("");
  const [savedInput, setSavedInput] = useState("");
  const dirty = path.length > 0 && JSON.stringify({path, reflection}) !== savedInput;
  useUnsavedChanges(dirty, true);
  const result = arenaResult(path), round = arenaRounds[path.length];
  return <>
    <p className="note-box">Fictieve besliscase, geen economische voorspelling. Start: 1500 EUR en 24 uur; eigen kasgrens 500 EUR. Elke keuze telt de getoonde vaste kasverandering op en trekt uren af. Geen rente, belastingen, verborgen inkomsten of echte transacties. Latere informatie verschijnt pas in de volgende ronde. Je krijgt geen XP of ondernemersscore.</p>
    <section className="module-panel" aria-live="polite"><h2>Beschikbaar in de case: {result.cash} EUR · {result.hours} uur</h2>{result.boundary && <p className="error-text">Een kas- of capaciteitsgrens is overschreden. Bespreek welke eerdere toezegging je had moeten begrenzen; er wordt geen financiering verzonnen.</p>}
    {result.history.map(h => <article className="evidence-record" key={h.round}><h3>{h.title}</h3><p>{h.consequence}</p><p>Daarna: {h.cash} EUR · {h.hours} uur.</p></article>)}
    {round && <><h2>{round.title}</h2><p>{round.information}</p><div className="finance-two">{round.choices.map(c => <div className="note-box" key={c.id}><h3>{c.title}</h3><p>Vaste regel: {c.cash > 0 ? "+" : ""}{c.cash} EUR · {c.hours} uur inzet.</p><button className="button button-secondary" disabled={status === "loading" || status === "blocked"} onClick={() => {setPath([...path, c.id]);setMessage("");}}>Kies: {c.title}</button></div>)}</div></>}
    {result.complete && <form className="workspace-form" onSubmit={e => {e.preventDefault();try {
      const d = masterySchema.parse({ version: 1, mode: "arena", recordId: crypto.randomUUID(), ventureId: null, path, reflection });
      if (!store.dispatch({ ...eventBase(masteryId(d)), type: "reflection-saved", payload: { text: JSON.stringify(d) } })) throw Error();
      store.clearDraft("arena");
      setSavedInput(JSON.stringify({path, reflection}));
      setMessage(store.getSnapshot().status === "session" ? "Arena in dit tabblad bewaard; exporteer vóór sluiten." : "Arena en nabespreking bewaard, zonder XP.");
    } catch {setMessage("Bewaren lukte niet. Controleer reflectie en opslag; je invoer blijft staan.");}}}>
      <h2>Nabespreking</h2><p>Welke informatie ontbrak bij iedere keuze? Welke grens werd geraakt? Vergelijk je pad met observeren → beperkte proef → reserve: 1200 EUR en zestien uur over, maar ook dan geen bewezen herhaalbare vraag. Een andere keuze kan met andere doelen verdedigbaar zijn.</p>
      <label htmlFor="arena-reflection">Mijn afweging, beste alternatief en volgende onderzoeksvraag</label><textarea id="arena-reflection" required maxLength={1200} rows={5} value={reflection} onChange={e => {setReflection(e.target.value);setMessage("");}}/>
      <button className="button button-primary" disabled={status === "loading" || status === "blocked"}>Bewaar arena en nabespreking</button>
    </form>}
    {path.length > 0 && <button className="button button-secondary" onClick={() => {if (dirty && !window.confirm(UNSAVED_MESSAGE)) return; setSavedInput("");setPath([]);setReflection("");setMessage("Nieuwe oefenronde gestart; bewaarde rondes blijven behouden.");}}>Begin een nieuwe ronde</button>}
    {message && <p role="status">{message}</p>}</section>
    <section className="module-panel"><h2>Bewaarde arena’s ({saved.length})</h2>{saved.length === 0 && <p>Open keuzes worden als automatisch concept bewaard. Rond drie ronden af en dien bewust je nabespreking in om een arena vast te leggen.</p>}{saved.slice().reverse().map(n => n.data.mode === "arena" && <details key={n.id}><summary>{n.updatedAt.slice(0,10)} · {arenaResult(n.data.path).cash} EUR · fictief</summary><p>{n.data.path.map((c,i) => arenaRounds[i].choices.find(o => o.id === c)?.title).join(" → ")}</p><p style={{whiteSpace:"pre-wrap"}}>{n.data.reflection}</p></details>)}</section>
    <Link href="/cases/">Verder met een geïntegreerde case</Link>
  </>;
}
