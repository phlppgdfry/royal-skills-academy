import { notFound } from "next/navigation";
import Link from "next/link";
import cases from "@/curriculum/integrated-cases.json";
import { registry } from "@/lib/content/registry";
import { Reflection } from "@/components/lesson-interactions";
export const dynamicParams=false;
export const generateStaticParams=() => cases.map(c => ({caseId:c.id}));
export async function generateMetadata({params}:{params:Promise<{caseId:string}>}) { const {caseId}=await params; return { title: cases.find(c => c.id === caseId)?.name ?? "Bedrijfscase" }; }
export default async function Page({params}:{params:Promise<{caseId:string}>}) {
  const {caseId}=await params, c=cases.find(c => c.id === caseId);
  if (!c) notFound();
  const learningModule=registry.modules.find(m => m.weekNumber === c.week)!;
  return <div className="page-content lesson-page"><Link className="breadcrumb" href="/cases/">Alle geïntegreerde cases</Link><p className="section-label">Week {c.week} · {c.domains.join(" · ")} · Fictieve case</p><h1>{c.name}</h1><section className="module-panel"><h2>Data en context</h2><p>{c.data}</p><h2>Het dilemma</h2><p>{c.dilemma}</p><h3>Expliciete aannames</h3><ul>{c.assumptions.map(a => <li key={a}>{a}</li>)}</ul></section><section className="module-panel"><h2>Schrijf eerst je eigen afweging</h2><ol>{c.questions.map(q => <li key={q}>{q}</li>)}</ol><p>Gebruik bron, noemer, periode, beste alternatief en één gegeven dat je voorkeur kan veranderen. Bewaar hieronder een oefenmemo; dit geeft geen XP.</p><Reflection lessonId={`case-${c.id}`}/></section><details className="module-panel"><summary>Modelredenering en alternatieven bekijken</summary><p>{c.reasoning}</p><ul>{c.alternatives.map(a => <li key={a}>{a}</li>)}</ul></details><section className="module-panel"><h2>Zelfreview</h2><p>Per criterium: 0 ontbreekt · 1 gedeeltelijk · 2 bruikbaar. Benoem de passage die je score ondersteunt en verbeter één zwak punt. Geen onafhankelijke beoordeling.</p><ul>{c.rubric.map(r => <li key={r}>{r}</li>)}</ul><p><Link href="/sources/">Bronclaims en beperkingen: {c.sourceIds.join(", ")}</Link></p><h3>Lessen bij deze case</h3><ul>{learningModule.lessonIds.map(id => <li key={id}><Link href={`/learn/${id}/`}>{registry.lessons.find(l => l.id === id)!.title}</Link></li>)}</ul><Link className="button button-primary" href="/ventures/">Werk aan de weekmissie</Link></section></div>;
}
