import Link from "next/link";
import { publicFile } from "@/lib/site-path";
import { registry, publishedLessons, publishedMissions } from "@/lib/content/registry";
import vault from "@/curriculum/knowledge-vault.json";
import cases from "@/curriculum/integrated-cases.json";
export const metadata = { title: "Mastery & naslag" };
const routes = [
  ["/academies/integration/", "Integratielessen", "Weken 42–48 · 21 lessen en zeven weekmissies."],
  ["/cases/", "Case Study Library", "Zeven complete fictieve bedrijfscases met data, alternatieven en rubric."],
  ["/arena/", "Business Arena", "Drie begeleide beslisronden met zichtbare fictieve regels."],
  ["/knowledge/", "Knowledge Vault", "35 begrippen: definitie, toepassing, beperking en eigen voorbeeld."],
  ["/exam/", "Exam Center", "Zeven examens; kennis en praktijkzelfreview afzonderlijk."],
  ["/capstone/", "Capstone", "Weken 49–52: voorstel, proef, economie en verdediging."],
  ["/portfolio/", "Portfolio-export", "Leesbare Markdown met privacykeuze en preview vóór download."],
  ["/search/", "Zoeken", "Doorzoek gepubliceerde lessen, cases en naslag op je eigen computer."],
];
export default function Page() {
  const lessons=publishedLessons();
  return <div className="page-content"><p className="section-label">Het geheel verbinden</p><h1>Mastery & naslag</h1><p className="lead">Gebruik de zeven domeinen samen en verdedig een volgende stap met bewijs.</p><p className="note-box">Beschikbaar: {lessons.length} lessen · {registry.quizzes.reduce((sum,q) => sum + q.questionIds.length,0)} lesvragen · {publishedMissions().length} weekmissies · {registry.exams.length} academy-examens · {registry.scenarios.length} scenario’s · {cases.length} geïntegreerde cases · {vault.length} naslagbegrippen. Dit is inhoudsdekking, geen afgeronde opleiding of bewezen ondernemersniveau.</p><p><Link className="button button-primary" href="/academies/integration/">Begin met week 42</Link></p><div className="finance-two">{routes.map(([href,title,text]) => <article className="module-panel" key={href}><h2><Link href={href}>{title}</Link></h2><p>{text}</p></article>)}</div><section className="module-panel"><h2>Volledig lokaal pakket</h2><p>Broncode, lessen, dossier en alle elf masterprompts. Zonder Git-historiek, dependencies of privégegevens.</p><p className="button-row"><a className="button button-secondary" href={publicFile("/downloads/royal-skills-academy-mp11.zip")} download>Download MP01–MP11 (.zip)</a><a href={publicFile("/downloads/DOSSIER.html")}>Lees het volledige dossier</a><a href={publicFile("/downloads/verification-mp11.md")} download>Download het verificatieverslag</a></p></section></div>;
}
