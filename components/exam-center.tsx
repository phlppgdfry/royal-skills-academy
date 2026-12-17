"use client";
import Link from "next/link";
import { useProgress } from "./progress-provider";
import { registry, getQuestion } from "@/lib/content/registry";
import { examResult, type ExamEvent } from "@/lib/progress/exam";
export function ExamCenter() {
  const { progress } = useProgress();
  return <div className="finance-two">{registry.exams.filter(e => e.status === "published").map(exam => {
    const attempts=progress.events.filter((e): e is ExamEvent => e.type === "exam-submitted" && e.entityId === exam.id);
    const latest=attempts.at(-1), result=latest && examResult(latest);
    const weak=latest ? latest.payload.questionIds.filter((id,i) => getQuestion(id)?.correctOptionId !== latest.payload.chosenOptionIds[i]).map(id => registry.concepts.find(c => c.id === getQuestion(id)?.conceptId)).filter(c => c !== undefined) : [];
    return <article className="module-panel" key={exam.id}><h2>{exam.title}</h2><p>{attempts.length} bewaarde pogingen · herhalen blijft mogelijk, geen examen-XP.</p><p>Kennis, laatste poging: {latest ? `${latest.payload.correctCount}/${latest.payload.totalCount} · ${result?.knowledgePassed ? "drempel gehaald" : "drempel niet gehaald"}` : "nog niet getoetst"}.</p><p>Praktijk, laatste poging: {latest?.payload.practical ? result?.practicalPassed ? "zelfreviewdrempel gehaald" : "zelfreviewdrempel niet gehaald" : "nog geen zelfreview"}.</p><p>Historiek: {attempts.some(e => examResult(e).knowledgePassed) ? "kennisdrempel eerder gehaald" : "kennisdrempel nog niet gehaald"}; {attempts.some(e => examResult(e).practicalPassed) ? "praktijkzelfreview eerder gehaald" : "praktijkzelfreview nog niet gehaald"}.</p><Link className="button button-primary" href={`/exam/${exam.academyId}/`}>{attempts.length ? "Herhaal of bekijk je examen" : "Open examen"}</Link>
    {(weak.length > 0 || (result?.lowCriteria.length ?? 0) > 0) && <><h3>Gericht verder oefenen</h3><ul>{[...new Map(weak.map(c => [c.id,c])).values()].map(c => <li key={c.id}><Link href={`/learn/${c.lessonId}/`}>{c.title}</Link></li>)}{result?.lowCriteria.map(c => <li key={c.id}><Link href={`/learn/${c.practiceLessonId}/`}>{c.title}: praktijk verbeteren</Link></li>)}</ul></>}
    <details><summary>Pogingen afzonderlijk bekijken</summary>{attempts.length === 0 ? <p>Nog geen poging bewaard.</p> : attempts.slice().reverse().map(e => <p key={e.id}>{e.localDate} · kennis {e.payload.correctCount}/{e.payload.totalCount} · praktijk {e.payload.practical ? examResult(e).practicalPassed ? "zelfreviewdrempel gehaald" : "zelfreview aanvullen" : "niet ingevuld"}</p>)}</details></article>;
  })}</div>;
}
