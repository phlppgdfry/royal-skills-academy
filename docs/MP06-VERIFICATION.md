# MP06 — Financial Academy: implementatie en verificatie

Datum: 7 december 2026. Uitsluitend fictieve gegevens in afzonderlijke browsercontexten. Bestaande gebruikersvoortgang is niet overschreven. MP07 is niet gestart.

## Resultaat en omgeving

Achttien volledige lessen, 54 lesvragen, zes modulecases/missies, 36 herhaalvarianten, tien nieuwe examenvragen en de nieuwe Studio Maan-case. Finance Lab bewaart bijdrage/marges/break-even, burn/runway, CAC/payback, drie scenario's, dertien kasweken, een extra NPV-oefening en besluitmemo. Leverage, Leadership en Capital blijven gepland.

Geteste route: focusventure → fictief voorbeeld → berekeningen/randgevallen → memo → bewust bewaren → reload → venturewisseling → overdracht naar bewijs → exportdownload → vervangingsimport in lege context → identieke voortgang.

Productiebuild op `http://127.0.0.1:3017`. Desktop 1440×1000, mobiel 390×844; extra breedtechecks 360 en 768px. Browser plugin not available; beschikbare gedeelde Playwright MCP gebruikt. Geen nieuwe browserdependency. De frontend-testing-debugging-skill en bestaande React-richtlijnen zijn toegepast.

## Checks

| Controle | Resultaat |
|---|---|
| Pagina-identiteit | Finance Lab-titel, Financial-breadcrumbs, 18 leslinks en afzonderlijk examen correct |
| Niet leeg | Zeven werkbladen met echte invoer, uitkomsten en bewaaractie |
| Framework-overlay | Geen foutoverlay in gecontroleerde productiepagina's |
| Consolegezondheid | Geen relevante pageerrors of console errors/warnings |
| Screenshots | Desktopintro, rekenblad, academie en mobiel kasplan buiten repo vastgelegd; lab-/mobielbeelden visueel bekeken |
| Interactie | Berekenen, fout/herstel, opslaan, reload, venture-isolatie, bewijs-overdracht, backup/herstel, zes quizzen en examen geslaagd |

## Uitgevoerde commando's

- `npm run check`: contentvalidatie, TypeScript, lint en **70 tests geslaagd**.
- `npm run build`: geslaagd, 86 statische pagina's met 57 lessen, vier examens en drie labs.
- `python3 scripts/verify_packet.py`: lokale links, dossier, elf masterprompts, jaarplan en voorbeelddata gecontroleerd.
- `git diff --check`: geen whitespacefouten.

De echte TypeScript-domeinfuncties reproduceren alle twaalf vastgelegde fixtures met absolute tolerantie 1e-8. Extra tests behandelen centenafronding, bruto tegenover bijdrage, ontbrekende waarden, nul/negatieve noemers, ongeldige notatie, gemengde perioden, veilige bedragen, nulrente, kasplanpropagatie, negatieve kas, de bestaande examenlogica en strikt v1-backup/herstel naast Queen-, Marketing- en Product-data. Bestaande checks voor oude backups, tabconflicten, corruptie en unieke XP blijven slagen.

Onafhankelijke handcontrole: 50×60=3000 dekt vast 3001 niet; 51×60=3060 wel. De calculator geeft 51. Met prijs 0,07 en variabel 0,04 is de bijdrage 0,03; vast 0,09 geeft precies drie producten. De complete [mini-administraties en berekeningen](../examples/finance-administration.md) tonen afzonderlijk resultaat, kas en balans.

## Browserlus

1. Fictief laadvoorbeeld: eenheidsbijdrage 60 EUR, bruto 70%, contributiemarge 60%, break-even 50. `1,000` geeft een invoerfout; bewaren mislukt zonder mutatie. Lege prijs blijft onbekend; prijs 30 met variabel 40 geeft geen eindig break-evenpunt.
2. Netto burn 5000 en startkas 30000 geven zes maanden. Ontvangst gelijk aan betaling geeft geen eindige runway. CAC 200 en bijdrage 50 geven vier maanden payback; nul nieuwe klanten is niet-berekenbaar. Scenarioresultaten 0/+1500/−1700. NPV 41,32 EUR.
3. Week 1 eindigt 4500, week 2 op 3000. Lege ontvangst week 2 maakt de latere doorlopende saldi onbekend; na herstel komen de saldi terug. Datums en afzonderlijke weekstromen blijven zichtbaar.
4. Memo met aanpassen/uitstellen bewust bewaard. Na reload blijft het besluit behouden. SOLRIO heeft lege eigen invoer; terug naar Reviewell herstelt het oorspronkelijke rekenblad. Bewaard werk expliciet naar de open observatietekst overgenomen, zonder automatische indiening of XP.
5. Export via de downloadknop met `saveAs()` buiten de repo opgeslagen; teruggezet via bestandskeuze, preview, checkbox en vervangingsknop in lege context. De volledige voortgang is JSON-identiek. De aanvullende complete backup bevat ook lesquizzen en het examen.
6. F01/F04/F07/F10/F13/F16 gelezen, quiz beantwoord en na reload gecontroleerd. F01 eerst 0/3, daarna 3/3; vorige poging blijft beschikbaar. F18 verwijst naar Financial-examen. Academie toont achttien leslinks.
7. Examen 10/10 kennis plus Studio Maan-reactie met resultaat 1200, kasmutatie −2300, eindkas 1700, vordering 3500 en break-even 27. Vijf onderbouwde 2/4-zelfscores en verbeterde reactie bewaard en na reload hersteld. King toont deze score niet.
8. Mobiel kasplan zonder horizontale paginaoverflow op 390, 360 en 768px. Tab verplaatst focus van week-1-ontvangst naar week-1-betaling. Desktop en mobiele beelden zijn visueel gecontroleerd.

Een browsercontrole ontdekte dat de laadvoorbeeldmelding ten onrechte “opgeslagen” toevoegde. De toevoeging verschijnt nu alleen na werkelijk bewaren. Ook de financiële leszelfreview vraagt nu formule, eenheid, kosten, periode en onzekerheid. Na deze correcties zijn de betrokken routes opnieuw gecontroleerd.

Twee eerste browserpogingen gebruikten te brede locators: een Next.js route-announcer deelt de alertrol en twee ventureformulieren hebben een observatieveld. De test is naar de relevante main-alert en het expliciet benoemde bewijsveld gescopeerd. De volledige route slaagde daarna. Dit waren testselectorfouten.

## Evidence en grenzen

Buiten de repository in `/Users/philippegodfroy/.playwright-mcp/`: `rsa-mp06-finance-desktop.png`, `rsa-mp06-finance-results.png`, `rsa-mp06-financial-desktop.png`, `rsa-mp06-finance-mobile-plan.png`. Tijdelijke backups in `/private/tmp/` bevatten uitsluitend synthetische gegevens.

Geen onafhankelijke accountantreview, echte leerlingenpilot, volledige toetsenbord-/WCAG-audit of cross-browseronderzoek. De controles bewijzen implementatiegedrag binnen de gekozen leermodellen, geen juistheid voor iedere werkelijke administratie. Kosten, afschrijving, rente, belastingen, wisselkoersen, capaciteit en financieringsvoorwaarden kunnen andere modellen vragen. Praktijktekst blijft zelfreview. Zie [inhoudsreview](MP06-CONTENT-REVIEW.md) en [reken-/opslagcontract](MP06-STORAGE.md).
