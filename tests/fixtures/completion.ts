import { registry } from "../../lib/content/registry";
import { appendEvent, quizPayload } from "../../lib/progress/model";
import { emptyProgress, progressSchema, type Progress, type ProgressEvent } from "../../lib/progress/schema";
import { capstoneCriteria, masteryId, masterySchema } from "../../lib/mastery/records";
export const date="2026-12-19", timestamp=date+"T12:00:00.000Z";
export const base=(entityId:string)=>({id:crypto.randomUUID(),entityId,occurredAt:timestamp,localDate:date});
function save(p:Progress, event:ProgressEvent) {return appendEvent(p,event);}
export function capstone(p:Progress,stage:number) {
 const d=masterySchema.parse({version:1,mode:"capstone",recordId:crypto.randomUUID(),ventureId:"reviewell",stage,status:"ready",kind:"practice",fields:["Fictief probleem en afgebakende doelgroep.","Fictieve observatie met beperkte reikwijdte.","Onderbouwde stop, zonder echte bedrijfsclaim."],sources:"Eigen fictieve case 2026-12-19",assumptions:"Geen echte uitvoering of onafhankelijke beoordeling.",decision:stage===4?"stop":"pending",...(stage===4?{criteria:capstoneCriteria.map(c=>({id:c.id,score:3,evidence:"Concreet fictief bewijs bij "+c.title}))}:{})});
 return save(p,{...base(masteryId(d)),type:"reflection-saved",payload:{text:JSON.stringify(d)}});
}
export function completedCurriculum():Progress {
 let p=emptyProgress();p.ventures=[{id:"reviewell",name:"Fictieve leercyclus",model:"",customerHypothesis:"",currentProblem:"",baselineMetrics:{}}];p.profile.activeVentureId="reviewell";
 for(const l of registry.lessons.filter(l=>l.status === "published")) {
  p=save(p,{...base(l.id),type:"lesson-read",payload:{}});
  const quiz=registry.quizzes.find(q=>q.id===l.quizId)!;
  const answers=quiz.questionIds.map(id=>registry.questions.find(q=>q.id===id)!.correctOptionId);
  p=save(p,{...base(quiz.id),type:"quiz-submitted",payload:quizPayload(answers,quiz.id)});
 }
 for(const s of registry.scenarios) {
  let node=s.nodes.find(n=>n.id===s.initialNodeId)!;const path:{nodeId:string;choiceId:string}[]=[];
  while(!node.terminal){const choice=node.choices[0];path.push({nodeId:node.id,choiceId:choice.id});node=s.nodes.find(n=>n.id===choice.nextNodeId)!;}
  p=save(p,{...base(s.id),type:"scenario-completed",payload:{reflection:"Fictieve keuzeoefening; geen echte handeling.",path}});
 }
 for(const mission of registry.missions.filter(m=>m.status === "published")) {
  const e={id:crypto.randomUUID(),ventureId:"reviewell",missionId:mission.id,kind:"practice" as const,observation:"Fictieve observatie.",interpretation:"Voorwaardelijke interpretatie.",nextStep:"Begrensde volgende vraag.",reviewStatus:"self-reported" as const,createdAt:timestamp};p.evidence.push(e);
  p=save(p,{...base(mission.id),type:"evidence-submitted",payload:{evidenceId:e.id}});
 }
 for(const exam of registry.exams) {
  const answers=exam.questionIds.map(id=>registry.questions.find(q=>q.id===id)!.correctOptionId);
  p=save(p,{...base(exam.id),type:"exam-submitted",payload:{...quizPayload(answers,exam.id),practical:{caseId:exam.caseId,reviewMode:"self-review",response:"Fictieve caseredenering, geen werkelijk bedrijfsresultaat.",revision:"De beperking explicieter formuleren.",criteria:exam.rubric.map(c=>({id:c.id,score:2,evidence:"Fictieve onderbouwing van "+c.title}))}}});
 }
 return progressSchema.parse(p);
}
