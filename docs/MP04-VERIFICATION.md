# MP04 — King Academy en Marketing Lab: verificatie

Datum: 6 december 2026. Lokaal uitgevoerd, zonder publicatie of externe campagne. Gebruikte data zijn synthetisch en fictief; afzonderlijke browsercontexten houden bestaande gebruikersgegevens buiten de tests.

## Samenvatting en omgeving

King bevat twaalf complete lessen, 36 lesvragen, vier modules met cases en weekmissies, een kennis-/praktijkexamen en een Marketing Lab met vier bewaarbare werkbladen plus funnelcalculator. Queen gebruikt dezelfde engine en bestaande opslag.

Omgeving: productiebuild op `http://127.0.0.1:3017`, desktop 1440×1000 en mobiel 390×844. Browser plugin not available; de beschikbare gedeelde Playwright MCP is gebruikt. Geen nieuwe browserdependency geïnstalleerd. De frontend-testing-debugging- en React-best-practices-workflows zijn toegepast.

Geteste kernroute: King-les → lezen/quiz → Marketing Lab → venture kiezen → werkblad invullen en bewaren → herladen → export → importpreview en bevestiging in lege context → werkblad herstellen → overnemen naar praktijkbewijs. Het examen gebruikt dezelfde scorelogica als Queen met eigen case en rubric.

## Checks

| Controle | Resultaat en bewijs |
|---|---|
| Pagina-identiteit | Marketing Lab-titel en King-lesmetadata kloppen; breadcrumbs noemen King Marketing |
| Niet leeg | Titel, vier werkbladknoppen, venturekeuze, velden en calculator zichtbaar en bedienbaar |
| Framework-overlay | Geen foutoverlay in DOM/beeld; productiebuild en interacties slagen |
| Consolegezondheid | Geen relevante pageerrors of console errors/warnings in gecontroleerde routes |
| Screenshots | Desktoplab, mobiel lab, funnel en King-overzicht vastgelegd buiten de repo en visueel bekeken |
| Interactie | Bewaren, herladen, venturewisseling, herhaalde save, calculator, examencase en identieke backup/herstel geslaagd |

## Uitgevoerde commando's

- `npm run check`: contentvalidatie, TypeScript, lint en **41 tests geslaagd**.
- `npm run build`: geslaagd, 49 statische pagina's, inclusief 24 lessen, twee examens en Marketing Lab.
- `python3 scripts/verify_packet.py`: dossierbestanden, lokale links, elf prompts, jaarplan en voorbeelddata gecontroleerd.
- `git diff --check`: geen whitespacefouten.

De nieuwe tests behandelen noemers, ontbrekende waarden, nul, onmogelijke cohorten, ongelijke perioden, ongeldige aantallen/datums, labversie/recordkoppeling, lange venture-ID's, budget null versus nul, King-examen en export/import naast Queen-events. De bestaande tests voor oude backups, corrupte opslag, unieke XP, kalenderdagen en conflicterende tabbladen blijven slagen.

Zod 4.6.7 is via Context7 eerst geresolveerd en daarna gecontroleerd op discriminated unions, strict objects, safeParse en superRefine. Geen dependency toegevoegd of bijgewerkt.

## Interactielus en waargenomen uitkomsten

1. K01, K04, K07 en K10: bewust gelezen markeren, drie vragen beantwoorden en herladen. K01 eerst 0/3, daarna 3/3; vorige pogingen en score blijven zichtbaar. De vier moduleonderwerpen zijn bereikbaar en hebben de juiste King-titels. Q12 eindigt nog steeds bij `/exam/queen/`; K12 bij `/exam/king/`.
2. King-examen: tien antwoorden indienen, 10/10 zichtbaar. Nieuwe Routekaart-case uitwerken, vijf onderbouwde 2/4-zelfscores en een verbeterd fragment bewaren. Na reload blijven kennis en praktijktekst beschikbaar. De Queen-examenroute toont geen King-score; resultaten zijn gescheiden.
3. Vier labwerkbladen: per tab het fictieve voorbeeld laden en bewust bewaren. Vier notities en vier reflection-events; geen XP. Positionering en experimenthypothese na reload identiek beschikbaar.
4. Vanuit Instellingen de echte backupdownload met `saveAs()` opgeslagen. In een tweede lege browsercontext via bestandskeuze, preview en expliciete vervanging teruggezet. De volledige voortgang is JSON-identiek. De herstelde labpagina toont dezelfde positionering.
5. Bij dezelfde venture een bewaard werkblad als observatie overnemen in het bewijsformulier. Het fictieve label blijft in de tekst; passende missie, type, interpretatie en vervolgstap zijn aparte gebruikerskeuzes. Overnemen zelf maakt geen praktijkbewijsevent.
6. Positionering opnieuw bewerken en bewaren: één actuele notitie, twee historische events. Wisselen naar SOLRIO geeft lege eigen werkbladen; terug naar QDocs herstelt het QDocs-concept. Geen vermenging van venture-inhoud. Het voorbeeld blijft fictief, ongeacht gekozen context.
7. Fictieve funnel 100/10/4/2 geeft 10%, 40%, 50% en 2%, telkens met teller/noemer. Gesprekken leeg: tussenratios niet-berekenbaar, totale 2% blijft bij het bekende geldige cohort berekenbaar. Nul leads/gesprekken/klanten bij 100 bezoekers: totale 0%, delen door nul niet-berekenbaar. Een afwijkende eindperiode geeft een expliciete melding en geen gezamenlijke ratios.
8. Keyboard: focus in doelgroepveld, Tab gaat naar hypothese. Mobiele documentbreedte is gelijk aan 390px viewport, zonder horizontale paginaoverflow. Desktop en mobiele lay-out zijn visueel gecontroleerd. De werkbladen blijven behouden bij tabwisseling zolang de pagina/venture niet wordt verlaten.

Na de eerste browsercontrole zijn technische missie-ID's in zichtbare labtekst vervangen door leesbare titels en kregen overgenomen observaties menselijke veldnamen. De volledige checks/build en de betrokken bewaar-, venture- en overnameroute zijn daarna opnieuw gecontroleerd.

## Bewijsbestanden

Screenshots staan lokaal buiten de repo in `/Users/philippegodfroy/.playwright-mcp/`:

- `rsa-mp04-lab-desktop.png`: venturekeuze, vier werkbladen, bewaard fictief experiment.
- `rsa-mp04-lab-mobile.png`: mobiele titel, navigatie en venturecontext.
- `rsa-mp04-funnel.png`: fictieve ratios met noemers en periodes.
- `rsa-mp04-king-desktop.png`: vier modules en twaalf beschikbare lessen.

Er zijn geen echte klantgegevens, tokens of gebruikersresultaten in deze screenshots of het ZIP-pakket opgenomen.

## Resterende beperkingen

Geen onafhankelijke marketingexpert, leerlingenpilot of echte gebruiksreview; zie [inhoudsreview](MP04-CONTENT-REVIEW.md). Geen volledige WCAG-audit of cross-browsermatrix uitgevoerd. De browsercontrole dekt niet iedere quizkeuze of iedere oude backupvariant; domeintests dekken de kerncontracten. Zelfreview beoordeelt niet de waarheid of kwaliteit van vrije tekst. De funnel is een eenvoudig genest cohortmodel zonder attributie, voorspelling of statistische toets. Rekeninvoer wordt niet automatisch bewaard.

Alleen bewaarde werkbladen overleven navigatie/reload. Browseropslag is niet versleuteld; maak backups. Ingevulde concepten zijn niet uitgevoerd. Niets extern gepubliceerd, verzonden, gescrapet of betaald.

Volgende actie: volg K01–K03 en bewaar één positioneringshypothese voor je focusventure. Gebruik daarna het [fictieve experiment](../examples/marketing-experiment.md) om teller, noemer en een vooraf beslisbare regel te oefenen. Laat echte observaties en oefening gescheiden. MP05 is nog niet gestart.
