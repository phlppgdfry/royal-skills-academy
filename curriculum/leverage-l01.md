# Een proces in stappen beschrijven

ID: `leverage-l01` · Week 20 · Originele les · Fictieve gegevens

## Wat je hierna kunt

- Een proces in stappen beschrijven binnen een concrete taakgrens
- Een keuze met eigenaar, controle en beperking onderbouwen

## Afgebakende oefencase

Fictieve oefencase Linde, december 2026. Noor behandelt vier publieke handleidingvragen per maand, geen contracten. Vraag K-17 noemt een fictief product en bevat geen persoonsgegevens. Een bruikbare uitvoer is één concept met passende publieke bron, klaar voor menselijke review; niets wordt automatisch verzonden. Baseline is een schatting van acht actieve minuten per taak, geen echte meting. Een automatiseringsvariant raamt twee minuten uitvoering, drie controle en één herstel per taak, twintig minuten maandonderhoud en twee uur eenmalige opzet. Bij dubbele trigger, onbekende bron of onzekere status beslist Noor. Geen live klantproces, model of integratie is aangesloten.

## Uitleg en redenering

Een proces begint bij een herkenbare gebeurtenis en eindigt bij een afgebakende uitvoer. “Klanten helpen” is te breed om te verbeteren. In de oefencase begint het proces wanneer een publieke handleidingvraag met vraag-ID binnenkomt. Het eindigt wanneer één gecontroleerd concept klaarstaat voor menselijke review. Verzending hoort niet bij deze proef.

Schrijf eerst op wat werkelijk gebeurt: wie ontvangt de vraag, waar wordt gezocht, wie beoordeelt het concept en waar blijft het resultaat? Maak invoer, uitvoer en overdrachten zichtbaar. Een stap die alleen in het hoofd van Noor bestaat, kan voor een collega een blokkade zijn. Een proceskaart is een onderzoekshulp, geen bewijs dat het werk consequent zo verloopt.

Vereenvoudigen kan betekenen dat je een onnodige overdracht weglaat of een publieke bron gemakkelijker vindbaar maakt. Je hoeft daarvoor geen AI te installeren. Vergelijk handwerk, een vaste keuzelijst, een script en modelondersteuning pas nadat de taak duidelijk is. De Google SRE-bron beschrijft herhaald operationeel werk als een mogelijke verbeterkans; deze Academy gebruikt een eigen kleine bedrijfscase.

Leg de grens vast met een tegenvoorbeeld. Een vraag over een contract valt buiten de publieke-handleidingtaak en gaat naar de eigenaar. Zonder die grens lijkt elk binnenkomend bericht hetzelfde proces. De inhoud vraagt dan toch ander oordeel, waardoor een ogenschijnlijk eenvoudige automatisering onbetrouwbaar wordt.

## Veelgemaakte fout

Een proces beginnen bij de gewenste tool laat de echte overdrachten buiten beeld. Teken eerst waar de vraag binnenkomt, welke bron nodig is en wie de conceptuitvoer mag beoordelen.

## Haal op zonder terug te lezen

Beantwoord de eerste quizvraag in je eigen woorden. Welke onzekerheid of uitzondering zou jouw keuze veranderen?

## Quiz

1. Waar eindigt de afgebakende proef?
- A: Bij één gecontroleerd concept voor review.
- B: Bij iedere mogelijke klantbeslissing.
- C: Na automatisch verzenden.

Antwoord A: De proef stopt bij één controleerbaar concept: review is een aparte stap. Alle klantbeslissingen vallen buiten de taakgrens; automatisch verzenden zou zonder bevoegd besluit een externe handeling uitvoeren.

2. Welke stap komt eerst?
- A: Een model kiezen.
- B: De feitelijke stappen en overdrachten observeren.
- C: Een dashboard bouwen zonder observaties.

Antwoord B: Eerst observeer je wie welke invoer ontvangt en waar het werk wordt overgedragen. Een model of dashboard kiezen vóór die reconstructie kan een onbegrepen proces sneller maken zonder het juiste probleem op te lossen.

3. Een contractvraag komt binnen. Wat past?
- A: De publieke handleiding willekeurig sturen.
- B: De vraag automatisch verwijderen.
- C: De afbakeningsgrens volgen en eigenaar inschakelen.

Antwoord C: Een contractvraag valt buiten het toegestane antwoordbereik. De bevoegde eigenaar moet de inhoud beoordelen. Willekeurig een handleiding sturen beantwoordt de vraag niet; verwijderen verbergt het openstaande risico.

## Oefening

Teken trigger → broncontrole → concept → review. Benoem bij iedere pijl eigenaar, invoer en uitvoer. Zelfreview: laat het resultaat door de bril van een andere uitvoerder lezen. Zijn invoer, uitkomst, grens en stopregel begrijpelijk? Noteer één ontbrekend gegeven; een onzekere aanname blijft onbekend. Verander niet achteraf de norm om een ongewenste uitkomst te laten slagen.

## Praktijkmissie

Gebruik het werkblad bij week 20 en één bestaande focusventure. Observeer of oefen met één afgebakend proces voordat je iets automatiseert. Bewaar observatie, interpretatie en volgende stap afzonderlijk. Zonder eigen gegevens gebruik je Linde en markeer je het bewijs als fictieve oefening. Geen echt bericht, accountwijziging, aankoop of providercall hoort bij deze opdracht.

## Reflectie en herhaling

- Waar eindigt de afgebakende proef?
- Welke stap komt eerst?
- Welke grens voorkomt dat jouw plan meer bevoegdheid suggereert dan is afgesproken?

## Bronnen en grenzen

[S23: gecontroleerde claim en beperking](../docs/research/SOURCES.md). De casus, cijfers, werkbladen en beslisregels zijn eigen onderwijsontwerp. De bron ondersteunt uitsluitend de beperkte claim uit het register; geen overgenomen cursus, externe certificering of gegarandeerde tijdwinst. Voor echte technische integraties zijn actuele documentatie en afzonderlijke verificatie nodig.
