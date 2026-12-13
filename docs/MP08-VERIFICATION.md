# MP08 — Strategic Leadership: implementatie en verificatie

Datum: 13 december 2026. Uitsluitend fictieve voorbeelden en synthetische voortgang in aparte browsercontexten. Geen bestaande gebruikersvoortgang overschreven. MP09 is niet gestart.

## Resultaat en omgeving

24 complete lessen, 72 lesvragen, acht modulecases/missies, 48 herhaalvragen en één examen met tien nieuwe kennisvragen plus Kadezicht. Vijf werkbladen: beslislogboek, aparte review, kwartaaldoel, rollen/overdracht en premortem met vijf kwalitatieve risico's. Vier tijdelijke keuzeoefeningen: feedback, prioritering, belangen en capaciteit. Geen AI-score, teambericht of automatische zakelijke uitvoering.

Geteste route: oude voortgang importeren → besluit vóór uitkomst vastleggen → gekoppelde financeversie → ongunstige review met gewijzigde aannames → origineel teruglezen → finance later wijzigen → oorspronkelijke gekoppelde versie terugzien → doel/solo-rol/premortem → feedbackcase → venturewisseling → bewijs-overdracht → export/import → identieke volledige voortgang.

Productiepreview `http://127.0.0.1:3017`. Desktop 1440×1000, mobiel 390×844; extra breedtechecks 360 en 768px. Browser plugin not available; beschikbare gedeelde Playwright MCP gebruikt. Geen nieuwe browserdependency. De frontend-testing-debugging-skill en React-richtlijnen zijn toegepast.

## Checks

| Controle | Resultaat |
|---|---|
| Pagina-identiteit | Titel Besliswerkplaats, Leadership-breadcrumbs, 24 leslinks en afzonderlijk examen correct |
| Niet leeg | Vijf werkbladen, bewaarde geschiedenis, bewijsversies en vier keuzeoefeningen beschikbaar |
| Framework-overlay | Geen foutoverlay in gecontroleerde productiepagina's |
| Consolegezondheid | Geen relevante app-pageerrors of console errors/warnings |
| Screenshots | Desktopwerkplaats, geschiedenis, academie en mobiele premortem buiten repo vastgelegd; desktop/mobiel visueel bekeken |
| Interactie | Fout/herstel, onveranderlijk origineel, latere review, bewijsversie, vijf snapshots, export/import, acht quizzen en examen geslaagd |

## Uitgevoerde commando's

- `npm run check`: contentvalidatie, TypeScript, lint en **86 tests geslaagd**.
- `npm run build`: geslaagd, 132 statische pagina's met 99 lessen, zes examens en vijf labs.
- `python3 scripts/verify_packet.py`: dossier, lokale links, elf prompts, jaarplan en voorbeelddata gecontroleerd.
- `git diff --check`: geen whitespacefouten.

Nieuwe domeintests behandelen originele vastlegging plus review, latere financewijziging naast oorspronkelijke bewijsversie, verbod op overschrijven, eerder volledig besluit versus concept, venture/bewijssoort, onbekende en toekomstige referenties, reviewdatum, kwalitatieve risico's zonder schijnscore, solo-rollen, strikte importversie/notitie/eventrelaties en de gedeelde examenlogica. Bestaande cursus-, finance-, product-, backup-, conflict- en XP-tests blijven slagen.

## Browserlus

1. Leeg besluit als ready bewaren geeft verplichte-veldenmelding. Fictief voorbeeld, financekoppeling en reviewdatum bewust vastgelegd. De oorspronkelijke invoer is daarna vergrendeld. Ready is tekstuele zelfreview, geen onafhankelijke goedkeuring.
2. Via “Review dit besluit” een aparte fictieve review toegevoegd: geen passende toegang, ongunstige uitkomst en gewijzigde aannames. Na reload blijven oorspronkelijke aannames en latere veranderingen apart leesbaar. Proceskwaliteit wordt niet uit de ongunstige uitkomst afgeleid.
3. Financeprijs na het besluit gewijzigd van 100 naar 105. De gekoppelde oorspronkelijke financeversie bij het besluit blijft leesbaar met prijs 100. Link verwijst naar de bewaarde eventversie, niet naar de nieuwste notitie.
4. Kwartaaldoel, solo-rollenblad en vijf kwalitatieve risico's volledig ingevuld en als afzonderlijke snapshots bewaard. Geen numerieke risicoscore. In feedbackcase zowel concreet gedrag bespreken als eerst rustig context onderzoeken gekozen; beide krijgen voorwaardelijke onderbouwing.
5. SOLRIO heeft lege eigen geschiedenis; terug naar Reviewell herstelt alle vastleggingen. Een bewaard besluit bewust naar de open observatietekst overgenomen zonder bewijs automatisch in te dienen. Bestaande lees-/quiz-/examenvoortgang blijft behouden; labwerk levert geen extra XP.
6. Export via Instellingen met saveAs buiten repo; import in lege context via bestandskeuze, preview, checkbox en vervangingsknop. De volledige voortgang is JSON-identiek. Aanvullende backup met Leadership-lessen en examen gedownload.
7. S01/S04/S07/S10/S13/S16/S19/S22 gelezen, quiz en reload gecontroleerd. S01 eerst 0/3 en daarna 3/3; eerdere poging blijft. S24 verwijst naar Leadership-examen en toont leiderschapsgerichte zelfreview.
8. Kadezicht: 10/10 kennis en vijf onderbouwde 2/4-zelfscores plus verbeterde reactie bewaard. Tekst behandelt doel/activiteit, vier uur capaciteit, alternatieven inclusief niet groeien, bevoegdheid, feedback, kwalitatief risico en aparte latere review. Reload herstelt praktijktekst; Queen toont deze uitslag niet.
9. Mobiele premortem zonder horizontale paginaoverflow op 390, 360 en 768px. Tab verplaatst focus van foutscenario naar impact. Alle DOM-IDs op de gecontroleerde premortempagina zijn uniek. De zijbalk kan op lage desktophoogtes scrollen zodat Instellingen bereikbaar blijft.

De eerste browsercontrole vond een echte dubbele veld-ID: vrije bewijsbeschrijving en bewijsselectie deelden dezelfde ID. De selectie kreeg een eigen ID met bijpassend label; build en volledige besluitcyclus zijn daarna opnieuw gecontroleerd. Geen resterende fout in die route.

## Evidence en grenzen

Buiten repo in `/Users/philippegodfroy/.playwright-mcp/`: `rsa-mp08-leadership-desktop.png`, `rsa-mp08-decision-history.png`, `rsa-mp08-academy.png`, `rsa-mp08-premortem-mobile.png`. Backups in `/private/tmp/` bevatten alleen synthetische data.

Geen echte samenwerkingsproef, onafhankelijke managementexpertreview, volledige WCAG/toetsenbordaudit of cross-browseronderzoek. Luisteren, vertrouwen, machtsverschillen, conflicthantering en gedragen afspraken moeten in echte samenwerking worden onderzocht. Zelfreview controleert de waarheid niet; lokale snapshots zijn geen onafhankelijk auditlog. Een gunstig resultaat of lezen bewijst geen leiderschapsniveau. Zie [inhoudsreview](MP08-CONTENT-REVIEW.md), [opslagcontract](MP08-STORAGE.md) en [besluitcyclus](../examples/leadership-decision-cycle.md).
