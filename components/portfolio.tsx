"use client";
import { useState } from "react";
import { useProgress } from "./progress-provider";
import { portfolioMarkdown } from "@/lib/mastery/portfolio";
import type { Progress } from "@/lib/progress/schema";
export function Portfolio() {
  const { progress, status } = useProgress();
  const [includePrivate, setIncludePrivate] = useState(false), [preview, setPreview] = useState<{text:string;progress:Progress}|null>(null);
  const valid = preview?.progress === progress;
  return <section className="module-panel workspace-form">
    <p>Standaard bevat je portfolio alleen aantallen en openbare lesbronnen. Eigen tekst, venturenamen en besluitmemo’s zijn privé en worden weggelaten. De Markdown is een leesdocument; gebruik Instellingen voor een volledige herstelbackup.</p>
    <label className="portfolio-choice"><input type="checkbox" checked={includePrivate} onChange={e => {setIncludePrivate(e.target.checked);setPreview(null);}}/> Eigen capstoneteksten, bronnen, praktijkbewijs en besluitmemo’s bewust opnemen</label>
    <p>Controleer bij opname ook gegevens van anderen. De app kan vrije tekst niet automatisch anonimiseren.</p>
    <button className="button button-primary" disabled={status === "loading" || status === "blocked"} onClick={() => setPreview({text:portfolioMarkdown(progress,includePrivate), progress})}>Maak portfolio-preview</button>
    {preview && !valid && <p role="status">Voortgang is veranderd. Maak opnieuw een preview vóór export.</p>}
    {preview && valid && <><h2>Preview van de exacte download</h2><pre className="portfolio-preview" tabIndex={0}>{preview.text}</pre><button className="button button-primary" onClick={() => {
      const url = URL.createObjectURL(new Blob([preview.text],{type:"text/markdown;charset=utf-8"}));
      const a = document.createElement("a");a.href=url;a.download="royal-skills-portfolio.md";a.click();setTimeout(() => URL.revokeObjectURL(url),1000);
    }}>Download dit portfolio (.md)</button></>}
  </section>;
}
