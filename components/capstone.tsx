"use client";
import { useDraftState } from "@/lib/progress/use-draft-state";
import { useState, type FormEvent } from "react";
import Link from "next/link";
import { useProgress } from "./progress-provider";
import { capstoneStages, capstoneCriteria, capstoneResult, masteryHistory, masterySchema, masteryId, type CapstoneRecord } from "@/lib/mastery/records";
import { useUnsavedChanges, UNSAVED_MESSAGE } from "@/lib/progress/use-unsaved-changes";
import { eventBase } from "@/lib/progress/model";
function StageForm({ stage, ventureId, previous, onSaved, onStageChange }: { stage: number; ventureId: string; previous?: CapstoneRecord; onSaved: (text: string) => void; onStageChange: (stage: number) => void }) {
  const { store, status, progress } = useProgress();
  const [fields, setFields] = useDraftState<string[]>(`capstone:${ventureId}:${stage}`, "fields", previous?.fields ?? ["", "", ""]), [sources, setSources] = useDraftState(`capstone:${ventureId}:${stage}`, "sources", previous?.sources ?? ""), [assumptions, setAssumptions] = useDraftState(`capstone:${ventureId}:${stage}`, "assumptions", previous?.assumptions ?? "");
  const [kind, setKind] = useDraftState(`capstone:${ventureId}:${stage}`, "kind", previous?.kind ?? "practice"), [decision, setDecision] = useDraftState(`capstone:${ventureId}:${stage}`, "decision", previous?.decision ?? "pending");
  const [criteria, setCriteria] = useDraftState(`capstone:${ventureId}:${stage}`, "criteria", capstoneCriteria.map(c => previous?.criteria?.find(r => r.id === c.id) ?? ({ id: c.id, score: 0, evidence: "" })));
  const [error, setError] = useState("");
  const [initial] = useState(() => JSON.stringify({ fields: previous?.fields ?? ["", "", ""], sources: previous?.sources ?? "", assumptions: previous?.assumptions ?? "", kind: previous?.kind ?? "practice", decision: previous?.decision ?? "pending", criteria: capstoneCriteria.map(c => previous?.criteria?.find(r => r.id === c.id) ?? { id: c.id, score: 0, evidence: "" }) }));
  const dirty = JSON.stringify({ fields, sources, assumptions, kind, decision, criteria }) !== initial;
  useUnsavedChanges(dirty, true);
  const draftValues = progress.drafts?.find(d => d.scope === `capstone:${ventureId}:${stage}`)?.values;
  const recoverable = status === "ready" && Object.entries({ fields, sources, assumptions, kind, decision, criteria }).every(([key, value]) => JSON.stringify(value) === draftValues?.[key] || JSON.stringify(value) === JSON.stringify(JSON.parse(initial)[key]));
  const spec = capstoneStages[stage - 1];
  function save(e: FormEvent, ready: boolean) {
    e.preventDefault();
    try {
      const d = masterySchema.parse({ version:1, mode:"capstone", recordId:crypto.randomUUID(), ventureId, stage, status:ready ? "ready" : "draft", kind, fields, sources, assumptions, decision, ...(stage === 4 ? {criteria} : {}) });
      if (!store.dispatch({ ...eventBase(masteryId(d)), type:"reflection-saved", payload:{text:JSON.stringify(d)} })) throw Error();
      store.clearDraft(`capstone:${ventureId}:${stage}`);
      onSaved(store.getSnapshot().status === "session" ? "Fase alleen in dit tabblad bewaard; exporteer vóór sluiten." : `Fase ${stage} als nieuwe ${ready ? "volledige zelfreview" : "conceptversie"} bewaard, zonder XP.`);
    } catch {setError("Bewaren lukte niet. Volledig vraagt alle velden, bronnen en aannames; fase vier ook besluit en zes onderbouwde scores. Houd de volledige fase onder 4000 tekens en controleer opslag. Invoer blijft staan.");}
  }
  return <form className="workspace-form module-panel" onSubmit={e => save(e, false)}>
    <div className="button-row">{capstoneStages.map(s => <button type="button" className="button button-secondary" key={s.id} aria-pressed={stage === s.id} onClick={() => { if (s.id !== stage && (!dirty || recoverable || window.confirm(UNSAVED_MESSAGE))) onStageChange(s.id); }}>Fase {s.id}: {s.title}</button>)}</div>
    <fieldset disabled={status === "loading" || status === "blocked"}>
    <h2>Week {spec.week} · {spec.title}</h2><p>Maximaal 600 tekens per kernveld, 4000 tekens per volledige fase. Nieuwe versies behouden eerdere vastleggingen. Open invoer wordt automatisch per fase en venture bewaard. Gebruik de knoppen om bewust een faseversie vast te leggen.</p>
    <label htmlFor="cap-kind">Soort bewijs in deze fase</label><select id="cap-kind" value={kind} onChange={e => setKind(e.target.value as typeof kind)}><option value="practice">Fictieve oefening</option><option value="real">Werkelijk, zelfgerapporteerd</option><option value="mixed">Gemengd, licht per claim toe</option></select>
    {spec.fields.map((label,i) => <div key={label}><label htmlFor={`cap-field-${i}`}>{label}</label><textarea id={`cap-field-${i}`} rows={4} maxLength={600} value={fields[i]} onChange={e => setFields(fields.map((v,j) => i === j ? e.target.value : v))}/></div>)}
    <label htmlFor="cap-sources">Bronnen en bewijsverwijzingen met datum (geanonimiseerd)</label><textarea id="cap-sources" rows={3} maxLength={400} value={sources} onChange={e => setSources(e.target.value)}/>
    <label htmlFor="cap-assumptions">Aannames, ontbrekende gegevens en beperkingen</label><textarea id="cap-assumptions" rows={3} maxLength={400} value={assumptions} onChange={e => setAssumptions(e.target.value)}/>
    {stage === 4 && <><label htmlFor="cap-decision">Vervolgbesluit</label><select id="cap-decision" value={decision} onChange={e => setDecision(e.target.value as typeof decision)}><option value="pending">Nog geen besluit</option><option value="continue">Doorgaan</option><option value="adapt">Aanpassen</option><option value="stop">Onderbouwd stoppen</option></select>
      <h3>Zes onderbouwde zelfscores</h3><p>0 ontbreekt · 1 gedeeltelijk · 2 bruikbaar met tekortkomingen · 3 goed onderbouwd · 4 sterk onderbouwd met beperkingen. Eigen ontwerpdrempel: 18/24 en geen nul. Geen AI-beoordeling, accreditatie of omzetvereiste.</p>
      {capstoneCriteria.map((c,i) => <div className="note-box" key={c.id}><label htmlFor={`cap-score-${c.id}`}>{c.title}</label><p>{c.anchor}</p><select id={`cap-score-${c.id}`} value={criteria[i].score} onChange={e => setCriteria(criteria.map((r,j) => j === i ? {...r, score:Number(e.target.value)} : r))}>{[0,1,2,3,4].map(n => <option value={n} key={n}>{n}/4</option>)}</select><label htmlFor={`cap-proof-${c.id}`}>Concrete onderbouwing: {c.title}</label><textarea id={`cap-proof-${c.id}`} rows={2} maxLength={160} value={criteria[i].evidence} onChange={e => setCriteria(criteria.map((r,j) => j === i ? {...r,evidence:e.target.value} : r))}/></div>)}
    </>}
    <div className="button-row"><button className="button button-secondary">Bewaar conceptversie</button><button type="button" className="button button-primary" onClick={e => save(e, true)}>Bewaar volledige fase</button></div>
  </fieldset>{error && <p role="alert" className="error-text">{error}</p>}</form>;
}
export function Capstone() {
  const { progress } = useProgress();
  const [stage, setStage] = useDraftState(`capstone:selection:${progress.profile.activeVentureId ?? "general"}`, "stage", 1, value => typeof value === "number" && Number.isInteger(value) && value >= 1 && value <= 4), [message, setMessage] = useState("");
  const ventureId = progress.profile.activeVentureId;
  const records = masteryHistory(progress.events).filter((n): n is typeof n & {data:CapstoneRecord} => n.data.mode === "capstone" && n.data.ventureId === ventureId);
  const result = capstoneResult(records.map(n => n.data));
  const previous = records.filter(n => n.data.stage === stage).at(-1);
  return <>
    <p className="note-box">Vier fasen bij één bestaande focusventure. Een onderbouwde stop kan een sterke uitkomst zijn. Volledige velden en scores bewijzen geen externe goedkeuring. Bewaar geen gevoelige gegevens.</p>
    {!ventureId ? <p><Link className="button button-primary" href="/ventures/">Kies eerst je focusventure</Link></p> : <>
      <p>Context: {progress.ventures.find(v => v.id === ventureId)?.name}. <Link href="/ventures/">Venture wijzigen</Link></p>
      <section className="module-panel"><h2>{result.completed}/4 fasen met volledige zelfreview</h2><p>{result.score === null ? "Nog geen eindscore." : `${result.score}/24 · ${result.passed ? "Zelfreviewdrempel gehaald" : "Zelfreviewdrempel nog niet gehaald"}`} · {result.kind}</p>{result.needsDefenseReview && <p className="note-box" role="status">Een eerdere fase is na je verdediging gewijzigd. Controleer fase 4 en bewaar die opnieuw; je eerdere score en alle versies blijven behouden.</p>}
</section>
      {message && <p role="status">{message}</p>}
      <StageForm key={`${ventureId}:${stage}:${previous?.id ?? "new"}`} stage={stage} ventureId={ventureId} previous={previous?.data} onSaved={setMessage} onStageChange={s => {setStage(s);setMessage("");}}/>
      <section className="module-panel"><h2>Bewaarde faseversies ({records.length})</h2>{records.slice().reverse().map(n => <details key={n.id}><summary>Fase {n.data.stage} · {n.data.status === "ready" ? "Volledige zelfreview" : "Concept"} · {n.updatedAt.slice(0,10)}</summary>{n.data.fields.map((v,i) => <p key={i} style={{whiteSpace:"pre-wrap"}}>{capstoneStages[n.data.stage-1].fields[i]}: {v || "Niet ingevuld"}</p>)}<p>Bronnen: {n.data.sources || "Niet ingevuld"}</p><p>Aannames: {n.data.assumptions || "Niet ingevuld"}</p></details>)}</section>
    </>}
    <p className="button-row"><Link href="/academies/graduation/">Twaalf capstonelessen</Link><Link href="/ventures/">Weekmissies en praktijkbewijs</Link><Link className="button button-primary" href="/portfolio/">Bekijk portfolio-export</Link></p>
  </>;
}
