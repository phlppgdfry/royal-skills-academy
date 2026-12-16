import { registry } from "@/lib/content/registry";
export const metadata = { title: "Bronnen en herkomst" };
export default function SourcesPage() {
  return (
    <div className="page-content">
      <div className="page-intro">
        <h1>
          Goede inzichten
          <br />
          verdienen een bron.
        </h1>
        <p>
          Wat we hebben onderzocht, wat we zelf hebben uitgewerkt en waar de
          grenzen liggen.
        </p>
      </div>
      <section className="source-intro prose">
        <h2>Het Royal Skills-model</h2>
        <p>
          In het onderzochte transcript van Tai Lopez bij Russell Brunson staat
          Queen voor sales, King voor marketing en Emperor voor producten maken
          die mensen willen. De oorspronkelijke afleveringpagina is gevonden; de
          audio is hier niet onafhankelijk gecontroleerd.
        </p>
        <p>
          Financial, Leverage, Leadership en Capital zijn een eigen
          curriculumuitbreiding. De koninklijke rangorde is een
          ondernemersmetafoor, geen wetenschappelijk bewezen hiërarchie.
        </p>
        <h2>Originele lessen, open over beperkingen</h2>
        <p>
          De beschikbare saleslessen, quizzen en scenariofeedback zijn voor deze
          Academy geschreven. Externe opleidingen dienen als verdieping; er is
          geen samenwerking, accreditatie of externe certificering. XP geeft je
          leeracties weer en meet geen bewezen ondernemersniveau.
        </p>
      </section>
      <div className="source-list">
        {registry.sources.map((source) => (
          <section key={source.id} id={source.id}>
            <span className="source-id">{source.id}</span>
            <div>
              <h2>
                <a href={source.url} target="_blank" rel="noreferrer">
                  {source.title}
                </a>
              </h2>
              <p>{source.supportedClaim}</p>
              <span className="small muted">
                Broncontrole: {source.checkedAt}. {source.limitation}
              </span>
            </div>
          </section>
        ))}
      </div>
      <div className="note-box">
        <p>
          Voorbeeldbedragen en gesprekssituaties zijn fictief. Eigen
          bedrijfsgegevens zijn niet onderzocht of ingeladen. De opleiding
          belooft geen omzet, baan, rijkdom of gegarandeerde zakelijke uitkomst.
        </p>
      </div>
    </div>
  );
}
