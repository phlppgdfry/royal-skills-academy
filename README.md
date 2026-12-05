# Royal Skills Academy

**Status: MP01–MP03 gebouwd en gecontroleerd.** Queen bevat twaalf volledige saleslessen, vier modulecases, vier weekmissies, vier scenario’s, werkbladen en een kennis-/praktijkexamen. Herhaling, skill tree, venturelogboek en lokale backup/herstel blijven dezelfde engine gebruiken. De overige academies zijn zichtbaar als plan. Taal: Nederlands (België).

## De leerwebsite starten

In deze map, na installatie met `npm ci`:

```sh
npm run build
npm start
```

Open `http://127.0.0.1:3017`. Voor ontwikkelen met live herladen: `npm run dev`. `npm start` serveert de statische productiebuild uit `out/`, inclusief een eigen 404-pagina. Geen account, sleutels of cloudconfiguratie nodig. Node.js 24 is gebruikt voor de controles.

Begin vanaf Vandaag met **Eerst begrijpen, dan voorstellen**. Markeer de les bewust als gelezen, beantwoord drie quizvragen, oefen het gesprek en bewaar een reflectie. De eerste leercyclus kan maximaal 40 unieke XP opleveren. Een eerste volledige weekmissie voegt eenmaal 50 XP toe; een weekreview maximaal eenmaal 10 XP per ISO-week. Herhalen levert geen extra XP op. Dit meet leeracties, geen bewezen ondernemerschapsniveau.

Voortgang blijft alleen in het huidige browserprofiel en op hetzelfde adres. Gebruik Instellingen om een backup te downloaden. Gebruik steeds hetzelfde adres (`127.0.0.1:3017`); `localhost` is een andere opslagorigin. Beschadigde data worden niet automatisch gewist. De volledige site is niet als offline app gecachet.

## Voortgang en praktijk

- `/progress/`: afzonderlijke kennis-, oefen- en praktijkstatus, skill tree en lijstalternatief.
- `/review/`: herhaalkaarten met feedback en kalenderplanning.
- `/ventures/`: focusventure, hypotheses, onbekende baselinegegevens, praktijkbewijs en weekreview.
- `/academies/queen/`: twaalf lessen verdeeld over vier weken; modulecases en missies.
- `/worksheets/`: discovery, kwalificatie, aanbod en gespreksreview als download.
- `/exam/queen/`: tien nieuwe kennisvragen en een nieuwe fictieve case met vijf onderbouwde zelfscores; beide resultaten apart en alle bewaarde versies zichtbaar.
- Oude MP01-backups blijven bruikbaar. De opslagkey en versie zijn behouden; zie [opslagcontract](docs/MP02-STORAGE.md).

## Controles

`npm run check` voert contentvalidatie, TypeScript, lint en 34 domein-/opslagtests uit. `npm run build` valideert en bouwt zonder secrets. Zie [MP03-verslag](docs/MP03-VERIFICATION.md), [MP02-verslag](docs/MP02-VERIFICATION.md) en [MP01-verslag](docs/MP01-VERIFICATION.md) voor de uitgevoerde browserflows en beperkingen.

Gepinde stack: Next.js 16.5.0, React 19.3.1, Tailwind 4.3.5, Zod 4.6.7 en TypeScript 5.9.3; de lockfile bevat de volledige reproduceerbare dependencyset. Vertrouwde Markdown blijft in de repo; interactieve quiz- en scenarioonderdelen gebruiken expliciete componenten.

Een persoonlijke ondernemersopleiding waarin je leert verkopen, vraag creëren, producten valideren en zakelijke beslissingen onderbouwen. Je eigen onderneming dient als praktijkomgeving. De eerste gebruiker ben jij; een publieke SaaS-versie is een latere mogelijkheid die nog gevalideerd moet worden.

## Begin hier

Lees alles in het zelfstandige [DOSSIER.html](DOSSIER.html), ook zonder internet. Dit is een leesdocument met navigatie, geen werkende leerapp. De prompts zijn daarnaast gebundeld in [MASTERPROMPTS-01-11.md](MASTERPROMPTS-01-11.md).

1. Lees [START-HERE.md](START-HERE.md).
2. Bekijk [ROADMAP.md](ROADMAP.md) en [CURRICULUM.md](CURRICULUM.md).
3. Open [master-prompts/README.md](master-prompts/README.md).
4. Gebruik eerst de werkende leercyclus. Neem nu een gebruiksperiode van twee weken: tien leersessies en drie praktijkverslagen als voorgestelde evaluatie. MP04 is de volgende geplande uitbreiding.

## Het pakket

| Onderdeel | Bestand |
|---|---|
| Productdoel, MVP, gebruikersverhalen | [PRODUCT.md](docs/PRODUCT.md) |
| Brononderzoek, alternatieven en kritische toets | [Onderzoeksrapport](docs/research/RESEARCH.md) |
| Gecontroleerde bronnen en onzekerheden | [Bronnenregister](docs/research/SOURCES.md) |
| Techniek en afwegingen | [ARCHITECTURE.md](docs/ARCHITECTURE.md) |
| Pagina's, schermen, stijl en interacties | [DESIGN.md](docs/DESIGN.md) |
| Content- en voortgangscontract | [DATA-CONTRACTS.md](docs/DATA-CONTRACTS.md) |
| Leskwaliteit en bronbeleid | [CONTENT-GUIDE.md](docs/CONTENT-GUIDE.md) |
| Voortgang, examens, XP | [ASSESSMENT.md](docs/ASSESSMENT.md) |
| Rollenspellen, mentor en AI-grenzen | [SIMULATIONS.md](docs/SIMULATIONS.md) |
| Koppeling met ondernemingen | [VENTURES.md](docs/VENTURES.md) |
| Testscenario's en releasecriteria | [QA.md](docs/QA.md) |
| Data, privacy en kosten | [PRIVACY-COSTS.md](docs/PRIVACY-COSTS.md) |
| Risico's, besluiten en open vragen | [DECISIONS.md](docs/DECISIONS.md) |
| Uitvoerbare bouwopdrachten | [MP01–MP11](master-prompts/README.md) |
| Eerste salesles + oefening + toets | [Queen Q01](curriculum/queen-q01.md) |
| Volledige jaarindeling | [52 weken](curriculum/weeks.json) |
| Simulaties en financiële controlevoorbeelden | [Voorbeelden](examples/README.md) |
| Herbruikbare werkbladen | [Templates](templates/README.md) |
| Huidige implementatiestatus | [PROGRESS.md](PROGRESS.md) |
| Eerste 90 dagen in concrete weekacties | [90-dagenplan](docs/90-DAY-ACTION-PLAN.md) |
| Issueklare werkpakketten | [Backlog](docs/BACKLOG.md) |
| Feitelijk uitgevoerde eindcontrole | [Verificatieverslag](docs/VERIFICATION-REPORT.md) |

## Inhoudelijke herkomst

Queen/sales, King/marketing en Emperor/product zijn teruggevonden in een transcript van Tai Lopez bij Russell Brunson, rond 28:51–30:25. Zie [bronnen en beperkingen](docs/research/SOURCES.md). Financial, Leverage, Leadership en Capital zijn **een eigen curriculumuitbreiding**. De rangorde is een ondernemersmetafoor, geen bewezen theorie of officiële accreditatie. Royal Skills Academy is een werktitel; beschikbaarheid en merkrechten zijn nog niet onderzocht.

## Wat al bestaat

De MP03-app en het voorbereidingsdossier: elf volledige masterprompts, een jaarcurriculum als plan, twaalf originele saleslessen, scenario's, rekenvoorbeelden, werkbladen en een controleprogramma voor het pakket. Gebruik `python3 scripts/verify_packet.py` voor de controle van bestanden, verwijzingen en curriculumgegevens.

Met `python3 scripts/build_packet.py` bouw je het leesdossier, de promptbundel en een ZIP in de bovenliggende map opnieuw. De ZIP bevat geen Git-historiek, privésleutels of ruwe researchcache. De standaard Pythonbibliotheek volstaat; er is geen installatie nodig voor deze twee scripts.

## Wat nog gebouwd of geschreven moet worden

De lessen voor andere academies, labs en uitgebreide simulaties. MP04–MP11 beschrijven die uitvoering. Er is geen AI-provider aangesloten, geen externe repository aangemaakt en geen website gepubliceerd. De eerste versie heeft geen betaalde API nodig.

## Werkritme

Voorstel: vijf leerdagen per week, circa 60 minuten per dag. Platformwerk wordt apart geboekt en krijgt maximaal 20% van je totale Academy-tijd. Een experiment dat een idee ontkracht kan een uitstekend leerresultaat zijn. Omzet is een zakelijke indicator, geen garantie of cijfer voor je waarde als ondernemer.

## Deze week toepassen

Gebruik Q01–Q03 en het discoverywerkblad. Bereid één gesprek over een recente gebeurtenis voor en vat het geanonimiseerd samen bij weekmissie 1. Geen gesprekspartner beschikbaar? Doe een rollenspel en markeer het als oefening. Een voornemen telt niet als uitgevoerd gesprek. Pas het richtaantal aan je tijd en toegang aan.

Praktijkexamenscores zijn zelfbeoordelingen; de website beoordeelt de inhoud niet onafhankelijk. Alleen bewaarde versies worden na herladen hersteld. Maak een export via Instellingen. Nieuwe praktijkexamenpayloads vereisen de MP03-app; oude MP01/MP02-backups blijven in deze app bruikbaar.
