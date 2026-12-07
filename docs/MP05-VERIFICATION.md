# MP05 — Emperor Product: implementatie en verificatie

Datum: 7 december 2026. Lokaal uitgevoerd met uitsluitend synthetische gegevens in afzonderlijke browsercontexten. Bestaande gebruikersvoortgang is niet overschreven. Er is geen nieuw ventureproduct of externe publicatie gebouwd.

## Resultaat en omgeving

Vijftien volledige productlessen, 45 lesvragen, vijf modulecases, vijf missies, één examen met tien nieuwe kennisvragen en een nieuwe validatiecase. Product Lab bevat probleemkaart, assumptiemap, proefplan, prijsopties, retentie en validatiebesluit. Queen en King gebruiken dezelfde bestaande engine en opslag.

Geteste route: probleem → aanname → vooraf bewaard proefplan → alternatieve gunstige/ontkrachtende fictieve uitkomst → besluit → criteriumwijziging met reden → herladen → export/import → gekoppelde oorspronkelijke planversie.

Productiebuild: `http://127.0.0.1:3017`. Desktop 1440×1000, mobiel 390×844. Browser plugin not available; beschikbare gedeelde Playwright MCP gebruikt. Geen nieuwe browserdependency geïnstalleerd. Frontend-testing-debugging en de bestaande React-richtlijnen zijn toegepast.

## Checks

| Controle | Resultaat |
|---|---|
| Pagina-identiteit | Product Lab-titel, Emperor-breadcrumbs en vijf lesmetadata correct |
| Niet leeg | Zes werkbladen, venturekeuze, velden en versielog beschikbaar |
| Framework-overlay | Geen foutoverlay in gecontroleerde productiepagina's |
| Consolegezondheid | Geen relevante pageerrors of console errors/warnings |
| Screenshots | Desktoplab, mobiel lab en Emperor-overzicht buiten repo vastgelegd; labbeelden visueel bekeken |
| Interactie | Bewaren, criteriumfout/herstel, versiekoppeling, reload, export/import, retentie en examen geslaagd |

## Uitgevoerde commando's

- `npm run check`: contentvalidatie, TypeScript, lint en **50 tests geslaagd**.
- `npm run build`: geslaagd, 66 statische pagina's met 39 lessen, drie examens en twee labs.
- `python3 scripts/verify_packet.py`: lokale links, dossier, elf masterprompts, jaarplan en voorbeelddata gecontroleerd.
- `git diff --check`: geen whitespacefouten.

Nieuwe tests behandelen oorspronkelijke criteria, wijzigingen zonder reden, eerdere/ontbrekende/toekomstige planreferenties, actuele notities versus events, niet-uitgevoerd als plan, volledige vooraf bewaarde criteria, vaste cohortnoemers, onbekenden, onvoltooide/ongelijke/overlappende vensters, heractivatie, prijsmodellen, export/import naast oude voortgang en de gedeelde examenlogica. Bestaande tests voor Queen/King, corruptie, tabconflicten, unieke XP en oude backups blijven slagen.

## Browserlus en bewijs

1. Probleemkaart, assumptiemap en proefplan met expliciet fictieve voorbeelden gevuld en bewust bewaard. Geen XP voor labwerk.
2. Tegen hetzelfde oefenplan een gunstige alternatieve uitkomst en een ontkrachtende variant bewaard. Het log toont respectievelijk doorgaan en stoppen, beide als fictieve oefening. Dit zijn alternatieve scenario's, geen echte proeven.
3. Minimum bewijs gewijzigd zonder reden: duidelijke foutmelding, geen nieuwe versie opgeslagen. Na reden invullen: proefversie 2 met datum en reden zichtbaar. De oorspronkelijke 2/3-regel blijft in versie 1 en beide eerder bewaarde besluiten verwijzen nog naar die versie.
4. Zes actuele notities en acht historische events bewaard. Exportdownload via Instellingen opgeslagen met `saveAs()`, vervolgens in een lege context via bestandskeuze, preview en expliciete bevestiging teruggezet. De volledige voortgang is JSON-identiek. Nieuwe criteria en beide planversies blijven na herladen beschikbaar.
5. Retentievoorbeeld: 3/5 en 2/5 geven 60% en 40%. Een lege teller of een nog niet volledig waargenomen venster blijft niet-berekenbaar. De toetsenbordfocus gaat van cohort naar waardeactiedefinitie. Op mobiel is documentbreedte gelijk aan 390px viewport, zonder horizontale paginaoverflow.
6. E01, E04, E07, E10 en E13 doorlopen met lezen, quiz en reload. E01 eerst 0/3, daarna 3/3; vorige poging blijft zichtbaar. E15 eindigt bij het Emperor-examen. Alle breadcrumbs noemen Emperor Product.
7. Emperor-examen: 10/10 kennis, Buitenpost-reactie, vijf onderbouwde 2/4-zelfscores en verbeterd fragment bewaard. Na reload blijven kennis en praktijk beschikbaar. King-examen toont deze score niet.
8. Een hersteld validatiebesluit expliciet naar venturebewijs overgenomen. Observatietekst gebruikt leesbare proefversie/datum en besluit; de handeling dient geen bewijs in. Voor een andere venture zonder plan blijft het voorbeeldbesluit niet-uitgevoerd en nog geen besluit. Terugwisselen herstelt de oorspronkelijke zes werkbladen en het stopmemo.

Een eerste browsertest gebruikte een te brede tekstlocator voor “Proefversie 2”, die zowel een selectoptie als de logkop vond. De test is naar de summary in het versielog gescopeerd; de volledige route slaagde daarna. Dit was geen product- of opslagfout.

Na de eerste controle zijn planlabels in overgenomen bewijs leesbaar gemaakt en kregen de afzonderlijke planversies een expliciet fictief/zelfgerapporteerd label. Checks/build en de betrokken overdrachts-/planroute zijn daarna opnieuw gecontroleerd.

## Evidencebestanden

Buiten de repo in `/Users/philippegodfroy/.playwright-mcp/`:

- `rsa-mp05-product-desktop.png`: venturecontext, zes werkbladen en bewaard proefplan.
- `rsa-mp05-product-mobile.png`: mobiele introductie en context.
- `rsa-mp05-emperor-desktop.png`: vijf modules en vijftien lessen.

Alle beelden en tijdelijke backups bevatten alleen synthetische data.

## Grenzen en echte onderzoeksvraag

Zie [inhoudsreview](MP05-CONTENT-REVIEW.md) en [opslagcontract](MP05-STORAGE.md). Geen onafhankelijke productexpert, echte gebruikspilot of volledige WCAG/cross-browseraudit. Zelfreview controleert niet de waarheid van vrije tekst. Het lokale log is geen onafhankelijk auditbewijs. De eenvoudige prijs-, prioriteit- en cohortmodellen zijn geen winst-, succes- of fitvoorspeller.

Voor werkelijk vertrouwen ontbreken nog concrete recente klantgebeurtenissen, bereikbare passende deelnemers, veranderbereidheid, een uitvoerbare betalingscontext en herhaald nut. Begin met één probleemkaart, één aanname en een begrensde proef, zonder een nieuw ventureproduct te bouwen. MP06 is nog niet gestart.
