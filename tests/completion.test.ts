import assert from "node:assert/strict";
import { test } from "node:test";
import { registry } from "../lib/content/registry";
import { appendEvent, academyProgress, totalXP } from "../lib/progress/model";
import { emptyProgress, createExport, parseImport } from "../lib/progress/schema";
import { nextAction } from "../lib/progress/next-action";
import { date, base, capstone, completedCurriculum } from "./fixtures/completion";
test("A finished curriculum leads to capstone, then to the portfolio of the selected venture",()=>{
 let p=completedCurriculum();assert.equal(nextAction(p,date).kind,"capstone");assert.equal(nextAction(p,date).academyId,"graduation");
 for(let s=1;s<=4;s++)p=capstone(p,s);
 assert.equal(nextAction(p,date).href,"/portfolio/");assert.equal(nextAction(p,date).kind,"portfolio");
 assert.equal(totalXP(p),6000);assert.deepEqual(parseImport(JSON.stringify(createExport(p))),p);
 const other=structuredClone(p);other.ventures.push({...other.ventures[0],id:"solrio",name:"Andere fictieve venture"});other.profile.activeVentureId="solrio";
 assert.equal(nextAction(other,date).href,"/capstone/");
 p=capstone(p,1);assert.equal(nextAction(p,date).kind,"capstone");assert.equal(nextAction(p,date).label,"Bevestig je verdediging opnieuw");
 p=capstone(p,4);assert.equal(nextAction(p,date).kind,"portfolio");
});
test("Action contexts remain accurate for non-Queen lessons, missions, exams and reviews",()=>{
 const p=completedCurriculum();
 p.events=p.events.filter(e=>!(e.type === "exam-submitted" && e.entityId === "king-final-exam"));
 assert.equal(nextAction(p,date).kind,"exam");assert.equal(nextAction(p,date).academyId,"king");
 const mission=registry.missions.find(m=>m.moduleId.startsWith("king-"))!;
 p.events=p.events.filter(e=>!(e.type === "evidence-submitted" && e.entityId === mission.id));
 assert.equal(nextAction(p,date).kind,"mission");assert.equal(nextAction(p,date).academyId,"king");
 assert.equal(nextAction(p,"2026-12-20").kind,"review");assert.equal(nextAction(p,"2026-12-20").academyId,null);
 const fresh=emptyProgress(), lesson=registry.lessons.find(l=>l.id === "capital-c01")!;
 const started=appendEvent(fresh,{...base(lesson.id),type:"lesson-read",payload:{}});
 assert.equal(nextAction(started,date).academyId,"capital");assert.equal(nextAction(started,date).kind,"lesson");
});
test("Global and academy-specific progress count only the corresponding practice evidence",()=>{
 const p=completedCurriculum();
 assert.equal(academyProgress(p).available,156);assert.equal(academyProgress(p).practiceEvidence,52);
 assert.equal(academyProgress(p,"king").practiceEvidence,4);assert.equal(academyProgress(p,"graduation").practiceEvidence,4);
 assert.equal(academyProgress(p,"unknown").available,0);
 assert.equal(academyProgress(p).availableScenarios,14);assert.equal(academyProgress(p,"graduation").availableScenarios,0);
});
