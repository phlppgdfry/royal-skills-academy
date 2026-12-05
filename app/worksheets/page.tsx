import fs from "node:fs";
import Link from "next/link";
import { Markdown } from "@/components/markdown";
const worksheets = [
  ["Discovery", "customer-interview"],
  ["Kwalificatie", "qualification"],
  ["Aanbod", "offer-canvas"],
  ["Gespreksreview", "conversation-review"],
];
export const metadata = { title: "Saleswerkbladen" };
export default function Worksheets() {
  return (
    <div className="page-content">
      <Link className="breadcrumb" href="/academies/queen/">
        Queen Academy
      </Link>
      <div className="page-intro">
        <h1>Vier werkbladen voor je praktijk.</h1>
        <p>
          Dezelfde templates als in de repository. Download en vul ze in je
          eigen editor in; leg een geanonimiseerde samenvatting vast bij je
          weekmissie.
        </p>
      </div>
      {worksheets.map(([title, file]) => {
        const raw = fs.readFileSync(`templates/${file}.md`, "utf8");
        const sections = raw.replace(/^# .+\n/, "").split(/^## /m);
        return (
          <section className="module-panel" key={file}>
            <h2>{title}</h2>
            <a
              className="button button-secondary"
              download={`${file}.md`}
              href={`data:text/markdown;charset=utf-8,${encodeURIComponent(raw)}`}
            >
              Download {title.toLowerCase()}
            </a>
            <details className="lesson-reference">
              <summary>Lees het werkblad</summary>
              {sections.map((s, i) =>
                i === 0 ? (
                  <Markdown key={i} text={s} />
                ) : (
                  <div key={i}>
                    <h3>{s.split("\n")[0]}</h3>
                    <Markdown text={s.slice(s.indexOf("\n") + 1)} />
                  </div>
                ),
              )}
            </details>
          </section>
        );
      })}
      <Link href="/ventures/" className="button button-primary">
        Naar weekmissies en bewijs
      </Link>
    </div>
  );
}
