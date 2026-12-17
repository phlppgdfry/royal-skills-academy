import Link from "next/link";
import { ContentSearch } from "@/components/content-search";
import { registry, publishedLessons } from "@/lib/content/registry";
import { getLesson } from "@/lib/content/lesson";
import type { SearchEntry } from "@/lib/mastery/search";
import vault from "@/curriculum/knowledge-vault.json";
import cases from "@/curriculum/integrated-cases.json";
export const metadata = { title: "Zoeken in je leerbibliotheek" };
export default function Page() {
  const entries: SearchEntry[] = [
    ...publishedLessons().map(l => ({id:l.id,type:"les" as const,domain:registry.modules.find(m => m.id === l.moduleId)!.academyId,title:l.title,text:[...getLesson(l.id).theory.map(s => s.markdown),...l.objectives].join(" "),href:`/learn/${l.id}/`})),
    ...cases.map(c => ({id:`case-${c.id}`,type:"case" as const,domain:"integration",title:c.name,text:`${c.data} ${c.dilemma} ${c.reasoning}`,href:`/cases/${c.id}/`})),
    ...vault.map(v => ({id:v.id,type:"begrip" as const,domain:v.domain,title:v.term,text:`${v.definition} ${v.use} ${v.limitation} ${v.example}`,href:`/knowledge/#${v.id}`})),
  ];
  return <div className="page-content"><Link className="breadcrumb" href="/mastery/">Mastery & naslag</Link><h1>Zoeken in je leerbibliotheek</h1><p>Alleen gepubliceerde lokale inhoud. Je privénotities en praktijkgegevens worden niet doorzocht of verzonden.</p><ContentSearch entries={entries}/></div>;
}
