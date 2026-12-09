# Een terugvalprocedure ontwerpen

ID: `leverage-l12` · Week 23 · Originele les · Fictieve gegevens

## Wat je hierna kunt

- Een terugvalprocedure ontwerpen binnen een concrete taakgrens
- Een keuze met eigenaar, controle en beperking onderbouwen

## Afgebakende oefencase

Fictieve oefencase Linde, december 2026. Noor behandelt vier publieke handleidingvragen per maand, geen contracten. Vraag K-17 noemt een fictief product en bevat geen persoonsgegevens. Een bruikbare uitvoer is één concept met passende publieke bron, klaar voor menselijke review; niets wordt automatisch verzonden. Baseline is een schatting van acht actieve minuten per taak, geen echte meting. Een automatiseringsvariant raamt twee minuten uitvoering, drie controle en één herstel per taak, twintig minuten maandonderhoud en twee uur eenmalige opzet. Bij dubbele trigger, onbekende bron of onzekere status beslist Noor. Geen live klantproces, model of integratie is aangesloten.

## Uitleg en redenering

Terugval beschrijft hoe je gecontroleerd verdergaat wanneer het normale pad niet bruikbaar is. “Doe het handmatig” is onvoldoende als niet duidelijk is wat al gebeurd is. Stel dat het concept bestaat maar de reviewregistratie ontbreekt. Controleer het concept en herstel alleen de ontbrekende stap; start niet de hele keten opnieuw.

Een handmatige stop moet verdere stappen verhinderen totdat de eigenaar een hervatbesluit neemt. Noteer wie stopt, welke toestand wordt behouden en welke controle nodig is voor hervatten. Een stopknop zonder afgesproken betekenis kan alleen een geruststellend icoon worden.

Beschrijf wat een uitvoerder bij uitval krijgt: minimale invoer, verzoek-ID, bekende toestand, reeds bestaand resultaat en onzekerheden. Daarmee kan Noor de vraag handmatig afhandelen zonder dubbele actie. Bewaar geen onnodige persoonsgegevens alleen omdat het een log heet.

Voer een droge proef uit met gedeeltelijk succes en actieve stop. De eigenaar moet de normale vervolgstap kunnen weigeren. Pas nadat de oorzaak en oorspronkelijke uitvoer zijn gecontroleerd, is een begrensde herhaling te overwegen. Niet iedere fout kan worden teruggedraaid; een reeds verzonden bericht is niet met een lokale statuswijziging ongedaan gemaakt. Onze oefening verstuurt daarom niets en claimt geen productieherstelgarantie.

## Veelgemaakte fout

Een volledig formulier, snelle deelstap of gunstige oefenuitkomst als bewezen bedrijfsverbetering presenteren. De verleiding is dat een zichtbaar systeem professioneel aanvoelt. Controleer juist de taakgrens, eigenaar, kwaliteitsnorm en onbekenden. Een opgeslagen plan is nog niet uitgevoerd en vrije tekst krijgt hier alleen zelfreview.

## Haal op zonder terug te lezen

Beantwoord de eerste quizvraag in je eigen woorden. Welke onzekerheid of uitzondering zou jouw keuze veranderen?

## Quiz

1. Concept bestaat, reviewregistratie ontbreekt. Wat past?
- A: Hele keten opnieuw uitvoeren.
- B: Alleen ontbrekende stap gecontroleerd herstellen.
- C: Bestaand concept verwijderen zonder controle.

Antwoord B: B past: Alleen ontbrekende stap gecontroleerd herstellen. De andere keuzes (Hele keten opnieuw uitvoeren.; Bestaand concept verwijderen zonder controle.) missen de taakgrens, gegeven berekening of vereiste controle.

2. Wat vraagt hervatten na stop?
- A: Alleen een groene knop.
- B: Een willekeurige timeout.
- C: Controle en expliciet besluit van de eigenaar.

Antwoord C: C past: Controle en expliciet besluit van de eigenaar. De andere keuzes (Alleen een groene knop.; Een willekeurige timeout.) missen de taakgrens, gegeven berekening of vereiste controle.

3. Een verzonden bericht terugdraaien kan door?
- A: Niet simpelweg een lokaal statuslabel te wijzigen.
- B: Altijd de status te wissen.
- C: Dezelfde actie nogmaals uit te voeren.

Antwoord A: A past: Niet simpelweg een lokaal statuslabel te wijzigen. De andere keuzes (Altijd de status te wissen.; Dezelfde actie nogmaals uit te voeren.) missen de taakgrens, gegeven berekening of vereiste controle.

## Oefening

Doorloop gedeeltelijk succes en stop in de droge proef; noteer welke informatie Noor nodig heeft. Zelfreview: laat het resultaat door de bril van een andere uitvoerder lezen. Zijn invoer, uitkomst, grens en stopregel begrijpelijk? Noteer één ontbrekend gegeven; een onzekere aanname blijft onbekend. Verander niet achteraf de norm om een ongewenste uitkomst te laten slagen.

## Praktijkmissie

Gebruik het werkblad bij week 23 en één bestaande focusventure. Observeer of oefen met één afgebakend proces voordat je iets automatiseert. Bewaar observatie, interpretatie en volgende stap afzonderlijk. Zonder eigen gegevens gebruik je Linde en markeer je het bewijs als fictieve oefening. Geen echt bericht, accountwijziging, aankoop of providercall hoort bij deze opdracht.

## Reflectie en herhaling

- Concept bestaat, reviewregistratie ontbreekt. Wat past?
- Wat vraagt hervatten na stop?
- Welke grens voorkomt dat jouw plan meer bevoegdheid suggereert dan is afgesproken?

## Bronnen en grenzen

[S25: gecontroleerde claim en beperking](../docs/research/SOURCES.md). De casus, cijfers, werkbladen en beslisregels zijn eigen onderwijsontwerp. De bron ondersteunt uitsluitend de beperkte claim uit het register; geen overgenomen cursus, externe certificering of gegarandeerde tijdwinst. Voor echte technische integraties zijn actuele documentatie en afzonderlijke verificatie nodig.
