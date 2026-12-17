"use client";
import Link from "next/link";
import { useState } from "react";
import { searchContent, type SearchEntry } from "@/lib/mastery/search";
export function ContentSearch({ entries }: { entries: SearchEntry[] }) {
  const [query, setQuery] = useState(""), [type, setType] = useState(""), [domain, setDomain] = useState("");
  const shown = searchContent(entries, query, type, domain);
  return <><div className="workspace-form module-panel"><label htmlFor="content-query">Zoek in gepubliceerde lessen, cases en naslag</label><input id="content-query" type="search" maxLength={200} value={query} onChange={e => setQuery(e.target.value)}/><label htmlFor="content-type">Soort inhoud</label><select id="content-type" value={type} onChange={e => setType(e.target.value)}><option value="">Alle soorten</option>{["les","case","begrip"].map(t => <option key={t} value={t}>{t}</option>)}</select><label htmlFor="content-domain">Leerpad</label><select id="content-domain" value={domain} onChange={e => setDomain(e.target.value)}><option value="">Alle domeinen en paden</option>{[...new Set(entries.map(e => e.domain))].map(d => <option key={d} value={d}>{d}</option>)}</select></div><p role="status">{shown.length} resultaten{shown.length > 30 ? " · eerste dertig getoond; verfijn je zoekopdracht" : ""}.</p>{shown.length === 0 && <p>Geen gepubliceerde inhoud gevonden. Probeer minder woorden of verwijder een filter.</p>}<div className="finance-two">{shown.slice(0,30).map(e => <article className="module-panel" key={e.id}><p className="section-label">{e.type} · {e.domain}</p><h2><Link href={e.href}>{e.title}</Link></h2><p>{e.text.slice(0,180)}…</p></article>)}</div></>;
}
