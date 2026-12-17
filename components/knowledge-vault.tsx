"use client";
import { useState } from "react";
import Link from "next/link";
import vault from "@/curriculum/knowledge-vault.json";
import { registry } from "@/lib/content/registry";
export function KnowledgeVault() {
  const [query,setQuery] = useState(""),[domain,setDomain] = useState("");
  const shown=vault.filter(v => (!domain || v.domain === domain) && `${v.term} ${v.definition} ${v.use} ${v.example}`.toLocaleLowerCase("nl").includes(query.trim().toLocaleLowerCase("nl")));
  return <><div className="workspace-form module-panel"><label htmlFor="vault-search">Zoek een begrip of toepassing</label><input id="vault-search" type="search" value={query} onChange={e => setQuery(e.target.value)}/><label htmlFor="vault-domain">Academy</label><select id="vault-domain" value={domain} onChange={e => setDomain(e.target.value)}><option value="">Alle zeven academies</option>{registry.academies.filter(a => !["integration","graduation"].includes(a.id)).map(a => <option key={a.id} value={a.id}>{a.title}</option>)}</select></div><p role="status">{shown.length} van {vault.length} begrippen.</p><div className="finance-two">{shown.map(v => <article className="module-panel" id={v.id} key={v.id}><p className="section-label">{v.domain}</p><h2>{v.term}</h2><p>{v.definition}</p><h3>Wanneer gebruiken?</h3><p>{v.use}</p><h3>Beperking</h3><p>{v.limitation}</p><h3>Eigen fictief voorbeeld</h3><p>{v.example}</p><p><Link href={`/learn/${v.lessonId}/`}>Verdiepen in de les</Link> · <Link href="/sources/">Bronnen: {registry.lessons.find(l => l.id === v.lessonId)?.sourceIds.join(", ")}</Link></p></article>)}</div></>;
}
