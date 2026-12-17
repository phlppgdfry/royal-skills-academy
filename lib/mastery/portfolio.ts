import { registry } from "../content/registry";
import { masteryHistory, capstoneStages, capstoneResult, type CapstoneRecord } from "./records";
import { parseLeadership, leadershipSummary } from "../leadership/journal";
import { parseCapital, capitalSummary } from "../capital/drafts";
import type { Progress } from "../progress/schema";
// User text stays quoted and inert even when the Markdown is later rendered.
export function quoteUser(value: string) {
  return value.replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/[\\`*_{}[\]()#+.!|]/g,"\\$&").split("\n").map(line => `> ${line}`).join("\n");
}
export function portfolioMarkdown(progress: Progress, includePrivate = false) {
  const read = new Set(progress.events.filter(e => e.type === "lesson-read").map(e => e.entityId));
  const records = masteryHistory(progress.events).map(n => n.data);
  const usedLessons = registry.lessons.filter(l => read.has(l.id));
  const sourceIds = new Set(usedLessons.flatMap(l => l.sourceIds));
  const lines = ["# Royal Skills Academy — persoonlijk portfolio", "", "Leeracties en zelfgerapporteerd bewijs. Geen onafhankelijke beoordeling, accreditatie of garantie op zakelijke resultaten.", "", "## Leerstatus", "", `${usedLessons.length} gepubliceerde lessen als gelezen vastgelegd; ${progress.events.filter(e => e.type === "quiz-submitted").length} quizpogingen. Dit is geen bewijs van beheersing of uitvoering.`, `${progress.evidence.filter(e => e.kind === "practice").length} praktijkverslagen als oefening; ${progress.evidence.filter(e => e.kind === "real").length} als werkelijk, zelfgerapporteerd.`, "", "## Bronnen bij gelezen lessen", "", ...registry.sources.filter(s => sourceIds.has(s.id)).map(s => `- ${s.id}: [${s.title}](${s.url}). ${s.supportedClaim} Beperking: ${s.limitation}`)];
  if (!sourceIds.size) lines.push("Nog geen gelezen lessen met bronverwijzingen.");
  lines.push("", "## Aannames en bewijsgrenzen", "", "Cases en arena gebruiken fictieve gegevens. Een gekozen optie is geen echte transactie. Kennis, oefening, praktijkbewijs en zakelijke resultaten blijven aparte categorieën. Vrije tekst en rubric zijn zelfreview.");
  if (!includePrivate) {
    lines.push("", "## Privacykeuze", "", "Privéteksten, venturenamen, bronnen uit eigen dossiers, observaties, besluitmemo’s en capstoneteksten zijn weggelaten. Alleen bovenstaande aantallen en openbare lesbronnen zijn opgenomen. Schakel privéteksten alleen bewust in en controleer de preview vóór delen.");
    return lines.join("\n\n");
  }
  lines.push("", "## Bewust opgenomen privéteksten", "", "Deze inhoud is door de gebruiker aangeleverd. Herkomst en waarheid zijn niet onafhankelijk gecontroleerd.");
  for (const venture of progress.ventures) {
    lines.push("", "### Venture", quoteUser(venture.name));
    const cap = records.filter((d): d is CapstoneRecord => d.mode === "capstone" && d.ventureId === venture.id);
    const result = capstoneResult(cap);
    lines.push(`${result.completed}/4 capstonefasen met volledige zelfreview. ${result.score === null ? "Nog geen rubricscore." : `${result.score}/24; ${result.passed ? "zelfreviewdrempel gehaald" : "zelfreviewdrempel niet gehaald"}.`} ${result.kind}.`);
    if (result.needsDefenseReview) lines.push("Een eerdere fase is na de verdediging gewijzigd. De score is historisch; de verdediging moet opnieuw worden bevestigd.");
    for (const d of result.latest) if (d) {
      lines.push(`#### Fase ${d.stage} · ${capstoneStages[d.stage-1].title} · ${d.status} · ${d.kind}`, ...d.fields.map((v,i) => `${capstoneStages[d.stage-1].fields[i]}\n\n${quoteUser(v || "Niet ingevuld")}`), "Bronnen en bewijsverwijzingen", quoteUser(d.sources || "Niet ingevuld"), "Aannames en beperkingen", quoteUser(d.assumptions || "Niet ingevuld"), `Vervolgbesluit: ${d.decision}`);
      if (d.criteria) for (const c of d.criteria) lines.push(`${c.id}: ${c.score}/4 · zelfreview`, quoteUser(c.evidence));
    }
    lines.push("#### Praktijkbewijs", ...progress.evidence.filter(e => e.ventureId === venture.id).map(e => `Missie ${e.missionId} · ${e.kind === "real" ? "werkelijk, zelfgerapporteerd" : "oefening"}\n\n${quoteUser(`Observatie: ${e.observation}\nInterpretatie: ${e.interpretation}\nVolgende stap: ${e.nextStep}`)}`));
    lines.push("#### Besluitmemo’s en afzonderlijke reviews");
    for (const n of progress.notes) {
      if (n.entityId.startsWith("leadership-lab:")) { const d = parseLeadership(n.text); if (d.ventureId === venture.id) lines.push(quoteUser(leadershipSummary(d))); }
      if (n.entityId.startsWith("capital-lab:")) { const d = parseCapital(n.text); if (d.ventureId === venture.id) lines.push(quoteUser(capitalSummary(d))); }
    }
  }
  return lines.join("\n\n");
}
