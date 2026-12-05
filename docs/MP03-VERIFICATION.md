# MP03 — Queen Sales: implementatie en verificatie

Oplevering: 6 december 2026. Uitvoering en broncontrole: 5–6 december 2026. Lokaal gebouwd; geen externe repository of deployment aangemaakt. Alle browsergegevens hieronder zijn synthetisch, in aparte browsercontexten; bestaande gebruikersvoortgang is niet overschreven.

## Gerealiseerd

- Twaalf volledige gepubliceerde lessen Q01–Q12; Q01 en bestaande IDs/quizversie behouden. Weken 1–4 zijn expliciet gekoppeld aan vier modules in de registry.
- 36 lesvragen, 14 concepten met samen 28 herhaalvarianten, vier uitgewerkte fictieve modulecases, vier weekmissies met bewijsrubric en vier scenario’s. Andere academies blijven gepland.
- Discovery-, kwalificatie-, aanbod- en gespreksreviewwerkbladen op `/worksheets/`, gelezen uit dezelfde repositorytemplates en downloadbaar als Markdown.
- Queen-examen: tien nieuwe kennisvragen en de nieuwe fictieve Veldatelier-case. Kennis en vijf onderbouwde praktijkzelfscores worden afzonderlijk getoond. Zwakke criteria linken naar een oefenles. Elke bewaarde versie blijft in de historiek; geen extra examen-XP.
- Registrygestuurde lesmetadata, navigatie, scenario’s, missies, voortgang en volgende actie. Vandaag blijft niet meer hangen aan de eerste afgeronde les. Les zonder scenario verwijst na quiz naar de eigen praktijkactie.
- Bestaande v1-opslagkey en exportversie behouden. `exam-submitted.payload.practical` is optioneel toegevoegd; oude exports blijven identiek inleesbaar. Details en beperkingen staan in DECISIONS.md.

## Uitgevoerde controles

| Controle | Resultaat |
|---|---|
| `npm run check` | Contentvalidatie, TypeScript, lint en 34 tests geslaagd |
| `npm run build` | Productiebuild met 35 statische pagina’s geslaagd |
| `python3 scripts/verify_packet.py` | Bestanden, lokale links, elf prompts, jaarplan en scenarioseeds gecontroleerd |
| `git diff --check` | Geen whitespacefouten |

Nieuwe domeintests controleren afzonderlijke kennis-/praktijkdrempels, geen examen-XP, vervalste scores en rubric-ID’s, lage score/retry, alle scenariopaden, export/import met praktijkexamen en de overgang van module naar missie en volgende les. Bestaande tests voor corrupte opslag, conflicterende tabbladen, oude backups en schrijflimiet blijven slagen.

## Browsercontrole van de productiebuild

Playwright, desktop 1440×1000 en mobiel 390×844, op `http://127.0.0.1:3017`:

1. Q01, Q04, Q08 en Q11: bewust gelezen markeren, quiz beantwoorden, feedback bekijken en herladen. Q01 eerst 0/3, daarna 3/3; beide pogingen bewaard. Alle vier lessen tonen hun eigen titel en metadata.
2. Sceptische koper, onbekende impact, prijsbezwaar en respectvolle afwijzing: twee beslissingen, feedback, reflectie en afronding. Vier aparte scenario-events; bij de laatste case wordt een contactstop gerespecteerd. Geen JavaScript-pageerrors.
3. Queen-examen: eerst 0/10, retry naar 10/10. Praktijkzelfreview eerst één criterium 1/4: gerichte oefening zichtbaar. Na bewaarde verbetering een volgende versie met alle criteria minstens 2/4. Originele tekst, verbetering en scores blijven na herladen beschikbaar. Vier bewaarde examenversies; geen XP toegekend.
4. Vanuit Instellingen de echte backupdownload opgeslagen; in een tweede lege browsercontext via bestandskeuze, preview en expliciete vervanging teruggezet. De volledige voortgang is JSON-identiek. Kennis 10/10 en de praktijktekst hersteld.
5. Weekmissie 4 selecteren: instructie en rubric wisselen mee. Synthetisch oefenbewijs indienen, correct gekoppeld aan `queen-w04-mission`, kind `practice`. Geselecteerde missie blijft na indienen juist. Geen echte gesprekken of omzet gesimuleerd als feit.
6. Vier werkbladdownloads gecontroleerd op naam en niet-lege Markdowninhoud. Leesweergave en modulecase opengeklapt. Q02 zonder scenario verwijst na een geslaagde quiz naar `#mission`.
7. Mobiele examenweergave gecontroleerd: documentbreedte gelijk aan viewportbreedte, geen horizontale paginaoverflow. Desktop Queen-overzicht en mobiele examenintro visueel bekeken. Dit is geen volledige WCAG-audit.

Tijdens de browsercontrole zijn expliciete labels voor examenvragen met vrije tekst/scores aangebracht zodat bewaarde invoer geen onderdeel van de veldnaam wordt. De werkbladweergave is aangepast voor aanloopwitruimte, tabellen en genummerde lijsten. Daarna zijn checks/build en de betrokken route opnieuw gecontroleerd. De remote Playwright-verbinding ondersteunt geen `download.path()`; de geslaagde download-/herstelcontrole gebruikt `saveAs()`.

Screenshots staan lokaal buiten de repo in `/Users/philippegodfroy/.playwright-mcp/`: `rsa-mp03-queen-desktop.png`, `rsa-mp03-case-desktop.png`, `rsa-mp03-exam-mobile.png`. Ze bevatten alleen synthetische gegevens.

## Inhoudelijke grenzen en volgende stap

Zie [inhoudsreview](MP03-CONTENT-REVIEW.md) en [bronnenregister](research/SOURCES.md). Dit is originele cursusinhoud met auteursreview; er is nog geen onafhankelijke salesexpert of leerlingenpilot. Zelfreview beoordeelt geen waarheid van tekst. Scenario’s zijn vast geschreven; opnieuw proberen is oefening. Alleen bewaarde invoer herstelt na herladen. Browseropslag is niet versleuteld en vereist regelmatige backup.

Gebruik de Academy eerst twee weken. Concrete weekactie: gebruik Q01–Q03 en het discoverywerkblad om één gesprek over een recente gebeurtenis voor te bereiden, uit te voeren en geanonimiseerd bij missie 1 vast te leggen. Zonder gesprekspartner: rollenspel, expliciet als oefening. Het streefaantal is aanpasbaar; voornemens zijn geen uitgevoerde gesprekken. MP04 is de volgende geplande bouwfase, hier niet gestart.
