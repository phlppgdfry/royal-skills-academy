# Royal Skills Academy

**MP01–MP11 lokaal gebouwd. Versie 0.11.5.** Een Nederlandstalige persoonlijke ondernemersopleiding met zeven academies, geïntegreerde bedrijfscases en een capstone. Beschikbaar: **156 lessen, 468 lesvragen, 52 weekmissies, zeven academy-examens en veertien scenario-oefeningen**. Dit is gepubliceerde inhoud, geen afgeronde opleiding of onafhankelijke beoordeling van jouw vaardigheden.

## Starten

Gebruik Node.js 24, Python 3 (standaardbibliotheek voor het pakket) en de vastgelegde lockfile:

```sh
npm ci
npm run build
npm start
```

Open [Vandaag](http://127.0.0.1:3017/). `npm start` serveert de statische productiebuild uit `out/`, inclusief 404. Voor ontwikkelen: `npm run dev`. Gebruik steeds **127.0.0.1:3017**; `localhost` en andere poorten hebben eigen browseropslag.

Nieuwe gebruiker: begin met **Eerst begrijpen, dan voorstellen**. Markeer bewust als gelezen, beantwoord drie vragen, oefen het gesprek en bewaar een reflectie. Vandaag kiest daarna een volgende leer-, herhaal-, examen- of bewijsactie in het juiste leerpad. Na de afgeronde capstonezelfreview verwijst Vandaag naar je portfolio-preview; verschuldigde herhaling blijft voorrang krijgen. Terugkerende gebruiker: maak eerst een backup via Instellingen; oude MP01–MP10-gegevens blijven bruikbaar in MP11.

## GitHub Pages

[Online app](https://phlppgdfry.github.io/royal-skills-academy/) (versie 0.11.5). Resultaten worden ook daar in je browser bijgehouden, zonder synchronisatie tussen apparaten. Download lokaal eerst een JSON-backup en zet die op het nieuwe adres terug via Instellingen. [Uitleg en publicatiecontrole](docs/GITHUB-PAGES.md).

## Wat beschikbaar is

| Onderdeel | Inhoud / route |
|---|---|
| Zeven academies, weken 1–41 | Queen 12, King 12, Emperor 15, Financial 18, Leverage 18, Leadership 24 en Capital 24 lessen; `/academies/` |
| Oefenbibliotheek | Veertien scenario’s met voorbereiding, vaste keuzes, feedback en zelfreview; `/practice/` |
| Integratie, weken 42–48 | 21 lessen, zeven geïntegreerde cases en weekmissies; `/academies/integration/` en `/cases/` |
| Business Arena | Drie beslisronden met beperkte informatie, zichtbare fictieve regels en nabespreking; `/arena/` |
| Knowledge Vault | 35 begrippen: definitie, toepassing, beperking, eigen voorbeeld en les-/bronlink; `/knowledge/` |
| Exam Center | Zeven bestaande examens, retries en zwakke onderdelen; kennis en praktijkzelfreview apart; `/exam/` |
| Capstone, weken 49–52 | Twaalf lessen en vier dossierfasen: baseline → proef → economie → verdediging; `/capstone/` |
| Portfolio | Leesbare Markdown met bronnen en expliciete privacykeuze; preview vóór export; `/portfolio/` |
| Lokale zoekfunctie | Gepubliceerde lesteksten, cases en naslag; geen privénotities of externe zoekdienst; `/search/` |
| Mastery & naslag | Overzicht van de integratie- en afrondingsroute; `/mastery/` |
| Zes labs | Marketing, product, finance, systemen, besluiten en allocatie; links in navigatie |
| Venturelogboek | Eén focusventure, hypotheses, baseline, weekmissies en reviews; `/ventures/` |
| Gekoppeld overzicht | Bewust gekoppelde werkbladen en bevestigde weekbrief; `/ventures/overview/` |

Alle casebedrijven, arena-uitkomsten en voorbeeldgetallen zijn fictief. Gebruik je eigen venture alleen met geanonimiseerde samenvattingen. Geen werkelijke acquisitie, modelrun, investering of bedrijfsverbetering wordt door een ingevuld werkblad uitgevoerd.

## Bewaren, backup en privacy

Voortgang staat alleen in dit browserprofiel op deze origin. Browseropslag is niet versleuteld en kan verloren gaan. Open invoer wordt bij iedere wijziging automatisch als concept bewaard, per les, venture, werkblad of fase. Alleen bewust indienen telt als resultaat; concepten geven geen XP. Concepten zitten in dezelfde JSON-backup en kunnen afzonderlijk worden gewist via Instellingen. Gebruik **Instellingen → Download mijn backup** voor een herstelbare JSON-export. Importeren toont een preview en vervangt na bevestiging de huidige voortgang; geen automatische samenvoeging. Ongeldige imports en corrupte opslag worden niet stil gewist.

Bij volle of geblokkeerde opslag blijft nieuw werk tijdelijk in het tabblad; download een backup vóór herladen of sluiten. Exporteer ook bij een conflict met een ander tabblad. De volledige website is niet als offline app gecachet; een reeds geladen oefening kan zonder netwerk doorgaan.

Portfolio-Markdown is een leesdocument, **geen herstelbackup**. Privéteksten, venturenamen en eigen besluitmemo’s blijven standaard buiten de export. Neem ze alleen bewust op en controleer de exacte preview. De app kan vrije tekst niet automatisch anonimiseren.

## Beoordeling en grenzen

Lezen, kennis, scenario-oefening, praktijkbewijs en zakelijke resultaten zijn afzonderlijke signalen. Een drie-vragenquiz vereist 3/3 om de vaste 80%-regel te halen. Examens houden tien kennisvragen en onderbouwde praktijkzelfreview apart. Retries blijven zichtbaar. XP wordt per leerhandeling eenmaal toegekend; arena, capstone en portfolio geven geen extra XP.

De capstone gebruikt zes criteria van 0–4; de eigen ontwerpdrempel is minstens 18/24 zonder nulcriterium, na vier volledige fasen. Een onderbouwde stop kan slagen. Zelfreview is geen onafhankelijke certificering; er is geen omzetvereiste of accreditatieclaim.

AI blijft optioneel en **niet aangesloten**. Begeleide reflectie gebruikt vaste regels. Geen account, analytics, cloud-database, betalingen of betaalde API nodig. De app is gepubliceerd op GitHub Pages; de livecontrole staat in het verificatieverslag.

## Ontwikkelen en controleren

```sh
npm run check
npm run review:content
npm run build
npm run verify:export
python3 scripts/verify_packet.py
python3 scripts/build_packet.py
```

`check` valideert content, TypeScript, lint en 134 tests plus de eindredactiecontrole van alle 156 lessen en 468 vragen. De gecontroleerde productiebuild bevat 221 statische HTML-pagina’s. De lokale downloadlinks staan onderaan `/mastery/` en worden bij elke productiebuild vernieuwd. De pakketbouwer genereert `DOSSIER.html`, `MASTERPROMPTS-01-11.md` en `../royal-skills-academy-mp11.zip`; Git-historiek, dependencies, buildoutput, privémap en omgevingsbestanden blijven buiten het archief. [MP11-verificatie](docs/MP11-VERIFICATION.md) beschrijft de werkelijke browserflows en beperkingen; eerdere MP-verslagen blijven historische evidence.

Zie ook [conceptopslag](docs/DRAFTS-0.11.4.md), [eindredactie en dekking](docs/CONTENT-REVIEW-0.11.4.md) en [releasecontrole 0.11.4](docs/RELEASE-0.11.4.md).

Gepinde stack: Next.js 16.5.0, React 19.3.1, Tailwind 4.3.5, Zod 4.6.7 en TypeScript 5.9.3. Geen nieuwe dependency voor MP11. Lees [AGENTS.md](AGENTS.md), [PROGRESS.md](PROGRESS.md), [QA](docs/QA.md), [gegevenscontract](docs/DATA-CONTRACTS.md) en de [masterprompts](master-prompts/README.md) vóór wijzigingen.

## Bronnen, rechten en publicatie

Alle lessen, vragen en fictieve cases zijn eigen onderwijsteksten; externe bronnen ondersteunen alleen de beperkte claims in het [bronnenregister](docs/research/SOURCES.md). Queen/sales, King/marketing en Emperor/product zijn teruggevonden in een secundair transcript van Tai Lopez bij Russell Brunson; de vier aanvullende domeinen en de uitwerking zijn eigen curriculumontwerp. De metafoor is geen bewezen rangorde van ondernemerschap. Zie [onderzoeksbeperkingen](docs/KNOWN-ISSUES.md).

Er is nog **geen definitieve open-sourcelicentie gekozen** voor eigen code en teksten. Externe bronnen en dependencies behouden hun eigen rechten. Een lokale ZIP is geen licentietoekenning. Publicatie op GitHub Pages is door de gebruiker opgedragen onder `phlppgdfry/royal-skills-academy`. Zie [hosting, bewaren en verhuizen](docs/GITHUB-PAGES.md) en de [releasechecklist](docs/LAUNCH-CHECKLIST.md). Een statische host moet directory-indexen en de eigen 404 ondersteunen. Maak vóór een originwijziging een backup en importeer daarna expliciet op de nieuwe origin.

Gebruik de komende leerdag één les en één begrensde praktijkactie. Wie de academies al heeft doorlopen kan beginnen met [week 42](http://127.0.0.1:3017/learn/integration-i01/): beoordeel eerst het koperbewijs van fictief Baken.
