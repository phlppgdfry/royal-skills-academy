import assert from "node:assert/strict";
import { test } from "node:test";
import { arenaResult, arenaRounds } from "../lib/mastery/arena";
import { masterySchema, masteryId, capstoneResult, masteryHistory, type CapstoneRecord } from "../lib/mastery/records";
import { emptyProgress, progressSchema, createExport, parseImport, eventSchema, orphanedIds } from "../lib/progress/schema";
import { appendEvent, eventBase, totalXP, quizPayload } from "../lib/progress/model";
import { ProgressStore, type StoragePort } from "../lib/progress/store";
import { portfolioMarkdown } from "../lib/mastery/portfolio";
import { searchContent } from "../lib/mastery/search";
import { registry, publishedLessons } from "../lib/content/registry";
import { nextAction } from "../lib/progress/next-action";
const venture = {id:"reviewell",name:"PRIVE VENTURENAAM",model:"",customerHypothesis:"",currentProblem:"",baselineMetrics:{revenue:null}};
function cap(stage=1, score=3): CapstoneRecord {
 return masterySchema.parse({ version:1, mode:"capstone",recordId:crypto.randomUUID(),ventureId:venture.id,stage,status:"ready",kind:"practice",fields:["PRIVE CLAIM <script>alert(1)</script>","Onderbouwde observatie","Een begrensd besluit"],sources:"PRIVE BRON 2026-12-17",assumptions:"Selectie en kleine steekproef",decision:stage === 4 ? "stop" : "pending",...(stage === 4 ? {criteria:["evidence","coherence","execution","uncertainty","economics","reflection"].map(id => ({id,score,evidence:"Concreet bewijs bij deze afweging"}))} : {}) }) as CapstoneRecord;
}
function capProgress() {
 let p=emptyProgress();p.ventures=[venture];p.profile.activeVentureId=venture.id;
 for(let s=1;s<=4;s++){const d=cap(s);p=appendEvent(p,{...eventBase(masteryId(d)),type:"reflection-saved",payload:{text:JSON.stringify(d)}});}
 return progressSchema.parse(p);
}
test("Arena reference path conserves explicit cash and hours",()=>{
 const r=arenaResult(["observe","limited","reserve"]);assert.equal(r.cash,1200);assert.equal(r.hours,16);assert.equal(r.boundary,false);assert.equal(r.complete,true);
});
test("All eight arena paths obey per-round arithmetic and disclose boundary breaches",()=>{
 for(const a of arenaRounds[0].choices)for(const b of arenaRounds[1].choices)for(const c of arenaRounds[2].choices){ const r=arenaResult([a.id,b.id,c.id]);assert.equal(r.cash,1500+a.cash+b.cash+c.cash);assert.equal(r.hours,24-a.hours-b.hours-c.hours);assert.equal(r.history.length,3); }
 assert.equal(arenaResult(["build","wide","expand"]).boundary,true);
 assert.throws(()=>arenaResult(["limited"]));assert.throws(()=>arenaResult(["observe","limited","reserve","expand"]));
});
test("Forged arena path cannot enter storage; replay awards no XP",()=>{
 const d={version:1,mode:"arena",recordId:crypto.randomUUID(),ventureId:null,path:["observe","limited","reserve"],reflection:"Ik begrens levering en behoud middelen."};
 let p=emptyProgress();for(let i=0;i<2;i++){d.recordId=crypto.randomUUID();p=appendEvent(p,{...eventBase(masteryId(d)),type:"reflection-saved",payload:{text:JSON.stringify(d)}});}
 assert.equal(progressSchema.safeParse(p).success,true);assert.equal(totalXP(p),0);
 const ev={...eventBase(masteryId(d)),type:"reflection-saved",payload:{text:JSON.stringify({...d,path:["forged","limited","reserve"]})}};assert.equal(eventSchema.safeParse(ev).success,false);
});
test("Capstone requires four complete stages; a documented stop can pass",()=>{
 const records=[1,2,3,4].map(s=>cap(s));assert.equal(capstoneResult(records).passed,true);assert.equal(capstoneResult(records).score,18);assert.equal(capstoneResult(records.slice(1)).passed,false);
 assert.equal(capstoneResult([...records,{...cap(1),status:"draft"}]).passed,false);
});
test("Capstone cannot bypass a zero criterion or duplicate rubric IDs",()=>{
 const d=cap(4,4);d.criteria![0].score=0;assert.equal(capstoneResult([cap(1),cap(2),cap(3),d]).passed,false);
 d.criteria![0].id=d.criteria![1].id;assert.equal(masterySchema.safeParse(d).success,false);
 assert.equal(masterySchema.safeParse({...cap(4),sources:" "}).success,false);
 assert.equal(masterySchema.safeParse({...cap(1),stage:5}).success,false);
});
test("Old progress and capstone/arena notes roundtrip with exact meaning and XP",()=>{
 const p=capProgress(), raw=JSON.stringify(createExport(p));assert.deepEqual(parseImport(raw),p);assert.equal(totalXP(parseImport(raw)),0);assert.deepEqual(orphanedIds(p),[]);
 assert.deepEqual(parseImport(JSON.stringify(createExport(emptyProgress()))),emptyProgress());
});
test("Mastery import rejects unknown ventures, tampered notes and entity mismatch",()=>{
 const p=capProgress();const unknown=structuredClone(p);unknown.ventures=[];assert.equal(progressSchema.safeParse(unknown).success,false);
 const wrong=structuredClone(p);wrong.notes[0].text=JSON.stringify({...cap(1),sources:"tampered"});assert.equal(progressSchema.safeParse(wrong).success,false);
 const mismatch=structuredClone(p);mismatch.notes[0].entityId="mastery:wrong";assert.equal(progressSchema.safeParse(mismatch).success,false);
});
test("Portfolio omits all private text by default and safely quotes opted-in text",()=>{
 const p=capProgress();const safe=portfolioMarkdown(p);assert.ok(!safe.includes("PRIVE"));assert.ok(!safe.includes("script"));
 const full=portfolioMarkdown(p,true);assert.ok(full.includes("PRIVE BRON"));assert.ok(full.includes("PRIVE VENTURENAAM"));assert.ok(!full.includes("<script>"));assert.ok(full.includes("&lt;script&gt;"));assert.ok(full.includes("stop"));assert.ok(full.includes("18/24"));
});
test("Storage failures and cross-tab conflicts retain prior capstone data",()=>{
 const p=capProgress();let raw=JSON.stringify(p),fail=false;const storage:StoragePort={getItem:()=>raw,setItem:(_k,value)=>{if(fail)throw Error("quota");raw=value;}};
 const store=new ProgressStore();store.initialize(()=>storage);const before=raw;fail=true;const d=cap(1);const ev={...eventBase(masteryId(d)),type:"reflection-saved" as const,payload:{text:JSON.stringify(d)}};assert.equal(store.dispatch(ev),true);assert.equal(raw,before);assert.equal(store.getSnapshot().status,"session");assert.equal(store.getSnapshot().progress.notes.length,5);
 const other=new ProgressStore();fail=false;other.initialize(()=>storage);raw=JSON.stringify(emptyProgress());assert.equal(other.dispatch(ev),true);assert.equal(other.getSnapshot().status,"session");assert.equal(raw,JSON.stringify(emptyProgress()));
});
test("Integration quiz retry and read duplicate preserve one-time XP",()=>{
 const l=publishedLessons().find(l=>l.id === "integration-i01")!;const quiz=registry.quizzes.find(q=>q.id === l.quizId)!;const answers=quiz.questionIds.map(id=>registry.questions.find(q=>q.id === id)!.correctOptionId);
 let p=emptyProgress();for(let i=0;i<2;i++){p=appendEvent(p,{...eventBase(l.id),type:"lesson-read",payload:{}});p=appendEvent(p,{...eventBase(l.quizId!),type:"quiz-submitted",payload:quizPayload(answers,l.quizId!)});}
 assert.equal(totalXP(p),20);assert.deepEqual(parseImport(JSON.stringify(createExport(p))),p);
});
test("Search handles accents, combined filters and zero results locally",()=>{
 const entries=[{id:"a",type:"les" as const,domain:"integration",title:"Geïntegreerde kasdruk",text:"Voorraad en ontvangsten",href:"/learn/a/"},{id:"b",type:"case" as const,domain:"integration",title:"Kasdruk",text:"Voorraad",href:"/cases/b/"}];
 assert.equal(searchContent(entries,"geintegreerde voorraad").length,1);assert.equal(searchContent(entries,"voorraad","case","integration")[0].id,"b");assert.equal(searchContent(entries,"onbekend").length,0);
});
test("Returning learner with an integration lesson gets a valid next route",()=>{
 const l=publishedLessons().find(l=>l.id === "integration-i01")!;const p=appendEvent(emptyProgress(),{...eventBase(l.id),type:"lesson-read",payload:{}});assert.equal(nextAction(p).href,`/learn/${l.id}/#quiz`);
});

test("A changed earlier capstone phase invalidates defense status without erasing its score", () => {
 const records=[cap(1),cap(2),cap(3),cap(4)];
 assert.equal(capstoneResult(records).passed,true);
 records.push(cap(2));
 const stale=capstoneResult(records);
 assert.equal(stale.score,18);assert.equal(stale.completed,4);assert.equal(stale.needsDefenseReview,true);assert.equal(stale.passed,false);
 records.push(cap(4));assert.equal(capstoneResult(records).passed,true);
});
test("Snapshot chronology follows events after a backup reorders presentation notes", () => {
 const p=capProgress(), changed=cap(1);
 const next=appendEvent(p,{...eventBase(masteryId(changed)),type:"reflection-saved",payload:{text:JSON.stringify(changed)}});
 next.notes.reverse();
 const restored=parseImport(JSON.stringify(createExport(next)));
 const records=masteryHistory(restored.events).map(n=>n.data).filter((d):d is CapstoneRecord=>d.mode === "capstone");
 assert.equal(capstoneResult(records).needsDefenseReview,true);
 assert.ok(portfolioMarkdown(restored,true).includes("De score is historisch"));
});
test("Snapshots cannot be rewritten or silently detached from their restore notes", () => {
 const p=capProgress(), d=JSON.parse(p.notes[0].text);
 const changed={...d,fields:["Gewijzigd verleden",...d.fields.slice(1)]};
 const rewritten=appendEvent(p,{...eventBase(masteryId(d)),type:"reflection-saved",payload:{text:JSON.stringify(changed)}});
 assert.equal(progressSchema.safeParse(rewritten).success,false);
 const missing=structuredClone(p);missing.notes.shift();assert.equal(progressSchema.safeParse(missing).success,false);
 const replay=appendEvent(p,{...eventBase(masteryId(d)),type:"reflection-saved",payload:{text:JSON.stringify(d)}});
 assert.equal(progressSchema.safeParse(replay).success,false);
});
test("Capstone never combines phases from unrelated ventures", () => {
 assert.throws(()=>capstoneResult([cap(1),{...cap(2),ventureId:"solrio"}]));
 assert.equal(capstoneResult([]).kind,"Nog geen bewijs vastgelegd");
});
