# MP07 — Leverage Academy: implementatie en verificatie

Datum: 9 december 2026. Uitsluitend fictieve voorbeelden en synthetische voortgang in aparte browsercontexten. Geen echte gebruikersvoortgang overschreven. MP08 is niet gestart.

## Resultaat en omgeving

Achttien volledige lessen, 54 lesvragen, zes cases/missies, 36 herhaalvragen en één examen met tien nieuwe kennisvragen plus Veldpost. Zeven lokale werkbladen: procescanvas, SOP, AI-taakbeoordeling, evaluatieset, automationplan, delegatiebrief en verbeterwaarde. Vijf vaste droge-proefpaden behandelen normaal, duplicaat, timeout, gedeeltelijk succes en handmatige stop. Er draait geen AI, workflow of integratie.

Geteste route: bestaande finance-/salesvoortgang importeren → werkbladvereisten → fictieve voorbeelden → zeven werkbladen bewust bewaren → resultaten zelf beoordelen → foutpaden → reload → venturewisseling → bewijs-overdracht → exportdownload → vervangingsimport in lege context → identieke volledige voortgang.

Productiepreview `http://127.0.0.1:3017`. Desktop 1440×1000, mobiel 390×844; extra breedtechecks 360 en 768px. Browser plugin not available; beschikbare gedeelde Playwright MCP gebruikt. Geen nieuwe browserdependency. De frontend-testing-debugging-skill en React-richtlijnen zijn toegepast.

## Checks

| Controle | Resultaat |
|---|---|
| Pagina-identiteit | Titel Systemenwerkplaats, Leverage-breadcrumbs, 18 leslinks en afzonderlijk examen correct |
| Niet leeg | Zeven werkbladen met invoer, zelfreview, bewaren en echte lokale state |
| Framework-overlay | Geen foutoverlay in gecontroleerde productiepagina's |
| Consolegezondheid | Geen relevante app-pageerrors of console errors/warnings |
| Screenshots | Desktopintro, waardeoefening, droge proef, academie en mobiel evaluatieblad buiten repo vastgelegd; intro/waarde/mobiel visueel bekeken |
| Interactie | Fouten/herstel, zeven saves, reload, venture-isolatie, overdracht, backup/herstel, zes lesquizzen en examen geslaagd |

## Uitgevoerde commando's

- `npm run check`: contentvalidatie, TypeScript, lint en **78 tests geslaagd**.
- `npm run build`: geslaagd, 106 statische pagina's met 75 lessen, vijf examens en vier labs.
- `python3 scripts/verify_packet.py`: dossier, lokale links, elf prompts, jaarplan en voorbeelddata gecontroleerd.
- `git diff --check`: geen whitespacefouten.

Nieuwe tests behandelen zeven werkbladen naast finance/sales, strikte structuur en versies, concept tegenover volledige zelfreview, tien beschreven evaluatiegevallen, resultaatplicht bij oordeel, afzonderlijke ernstige fouten, netto tijd/waarde/opzet, onbekende invoer, ongeldige notatie en fractievolume, vijf foutpaden en de gedeelde examenlogica. Bestaande opslag-/export-, corruptie-, conflict-, XP- en financiële tests blijven slagen.

Handcontrole: vier maandtaken geven 4×(8−2−3−1)−20=−12 minuten. Met uurwaarde 30 en andere kosten 5 is de waarde −11 EUR per maand; opzet 120/60×30=60 EUR. Geen eindige terugverdientijd bij niet-positieve netto waarde. De onbekende examencase geeft 10×(9−3−2−1)−15=15 minuten, 15/60×30−4=3,50 EUR per maand en 60/3,5≈17,14 modelmaanden. Beide zijn scenario's, geen gemeten kasopbrengst of volledige ROI.

## Browserlus

1. Een lege proceskaart als “zelfreview ingevuld” bewaren geeft verplichte-veldenmelding. Concept mag onvolledig zijn. Voorbeelden laden zegt expliciet nog niet opgeslagen.
2. Alle zeven fictieve werkbladen gevuld en bewust bewaard. Evaluatieset begint 0/10 beoordeeld. Een oordeel zonder resultaat wordt geweigerd; het telt ook in de open samenvatting niet mee. Na twee beschreven resultaten, waarvan één kritiek, toont het overzicht 2/10 en één ernstige fout. Die blijft na reload behouden.
3. Vijf vaste droge-proefpaden tonen apart bestaand concept bij duplicaat, onzekere uitkomst/statuscontrole bij timeout, alleen ontbrekende stap bij gedeeltelijk succes en geen vervolgstap bij stop. Iedere trace zegt dat geen bericht, betaling of externe actie is uitgevoerd. Vrije tekst wordt niet uitgevoerd; trace is tijdelijk.
4. Het waardeblad toont −12 minuten, −11 EUR, 60 EUR opzet en geen eindige terugverdientijd. `1,000` geeft een invoerfout; leeg volume geeft onbekende netto tijd. Na herstel kan het werkblad worden bewaard.
5. SOLRIO heeft een eigen leeg SOP-veld; terug naar Reviewell herstelt het oorspronkelijke werk. Een bewaarde SOP is bewust naar de open observatietekst overgenomen zonder bewijs automatisch in te dienen.
6. Bestaande finance-notitie, salesleesactie en eerdere cursus-/examen-events behouden. Download via Instellingen met saveAs buiten repo; import in lege context via bestandskeuze, preview, checkbox en vervangingsknop. De volledige voortgang is JSON-identiek. Ook een aanvullende volledige backup met Leverage-lessen en examen is gedownload.
7. L01/L04/L07/L10/L13/L16 gelezen, quiz en reload gecontroleerd. L01 eerst 0/3 en daarna 3/3, eerdere poging behouden. L18 verwijst naar Leverage-examen en toont procesgerichte zelfreview.
8. Veldpost-examen 10/10 kennis plus vijf onderbouwde 2/4-zelfscores en verbeterde reactie bewaard. Reactie bevat proces, eigenaar Mira, duplicaat, timeout, herstel, stop, tien nog niet uitgevoerde gevallen en totale kosten. Reload herstelt tekst; Queen toont deze examenuitslag niet.
9. Mobiele evaluatieroute heeft geen horizontale paginaoverflow op 390, 360 en 768px. Tab verplaatst focus van invoer naar verwacht gedrag. Screenshots zijn buiten de repo bewaard.

Eén langere browseraanroep eindigde met een toolingmelding “Target crashed”. Na opnieuw navigeren zijn de les-, examen- en mobiele flows in kleinere afzonderlijke contexten succesvol voltooid. Geen reproduceerbare appfout of relevante app-consolefout geconstateerd. De afsluitende controles gebruiken de definitieve evaluatietelling; alleen een oordeel met beschreven resultaat telt mee.

## Evidence en grenzen

Buiten repo in `/Users/philippegodfroy/.playwright-mcp/`: `rsa-mp07-systems-desktop.png`, `rsa-mp07-dry-run.png`, `rsa-mp07-value.png`, `rsa-mp07-leverage-desktop.png`, `rsa-mp07-evaluation-mobile.png`. Backups in `/private/tmp/` bevatten alleen synthetische data.

Geen echte gebruikspilot, onafhankelijke operations-/AI-expertreview, volledige WCAG/toetsenbordaudit of cross-browseronderzoek. De vaste paden bewijzen geen externe idempotentie, atomische mutatie of providerkwaliteit. De werkplaats beoordeelt vrije tekst niet inhoudelijk. De tiengevallen-set is klein en vast; gerapporteerde resultaten kunnen onjuist zijn. Zie [inhoudsreview](MP07-CONTENT-REVIEW.md), [opslagcontract](MP07-STORAGE.md), [voorbeeld-SOP](../examples/systems-sop.md).
