# Betrouwbaarheid en snelheid afwegen

ID: `leverage-l17` · Week 25 · Originele les · Fictieve gegevens

## Wat je hierna kunt

- Betrouwbaarheid en snelheid afwegen binnen een concrete taakgrens
- Een keuze met eigenaar, controle en beperking onderbouwen

## Afgebakende oefencase

Fictieve oefencase Linde, december 2026. Noor behandelt vier publieke handleidingvragen per maand, geen contracten. Vraag K-17 noemt een fictief product en bevat geen persoonsgegevens. Een bruikbare uitvoer is één concept met passende publieke bron, klaar voor menselijke review; niets wordt automatisch verzonden. Baseline is een schatting van acht actieve minuten per taak, geen echte meting. Een automatiseringsvariant raamt twee minuten uitvoering, drie controle en één herstel per taak, twintig minuten maandonderhoud en twee uur eenmalige opzet. Bij dubbele trigger, onbekende bron of onzekere status beslist Noor. Geen live klantproces, model of integratie is aangesloten.

## Uitleg en redenering

Snelheid heeft betekenis binnen een kwaliteits- en foutgrens. Een concept in één minuut is weinig waard als Noor er vijf minuten ongegronde beweringen uit moet halen. Meet de hele taak tot bruikbare uitvoer, inclusief controle en herstel. Anders vergelijk je een snel deelproduct met een afgewerkt resultaat.

Beschrijf welke fouten het proces niet zelfstandig mag laten doorgaan. Een contractbelofte in onze publieke-handleidingtaak vraagt een stop, ook als negen andere voorbeelden goed zijn. Een timeout of gedeeltelijk succes vraagt eerst statuscontrole. Die acties kunnen trager lijken, maar voorkomen ondoordachte herhaling binnen het gekozen ontwerp.

Maak de afweging zichtbaar in een beperkte proef: vaste taak, vergelijkbare vragen, dezelfde bronlijst en een eigenaar die de foutpaden beoordeelt. Registreer fouten afzonderlijk van gemiddelden. Een hoge snelheid met onbekende kwaliteit blijft onbekende kwaliteit, geen bewezen verbetering.

De AWS-bron ondersteunt de gedachte dat herhalen een expliciet contract over bedoelde effecten nodig heeft. De Academy-droge-proef is geen implementatie van dat contract. Voor echt gebruik zijn controle van de gekozen integratie, toestemming voor acties en passende hersteltests nodig. Hier oefen je de beslisvragen zonder een bedrijfsproces te activeren.

## Veelgemaakte fout

Een volledig formulier, snelle deelstap of gunstige oefenuitkomst als bewezen bedrijfsverbetering presenteren. De verleiding is dat een zichtbaar systeem professioneel aanvoelt. Controleer juist de taakgrens, eigenaar, kwaliteitsnorm en onbekenden. Een opgeslagen plan is nog niet uitgevoerd en vrije tekst krijgt hier alleen zelfreview.

## Haal op zonder terug te lezen

Beantwoord de eerste quizvraag in je eigen woorden. Welke onzekerheid of uitzondering zou jouw keuze veranderen?

## Quiz

1. Welke tijd vergelijk je?
- A: Alleen generatietijd.
- B: Tijd tot bruikbare uitvoer inclusief controle en herstel.
- C: Alleen wachttijd zonder kwaliteit.

Antwoord B: B past: Tijd tot bruikbare uitvoer inclusief controle en herstel. De andere keuzes (Alleen generatietijd.; Alleen wachttijd zonder kwaliteit.) missen de taakgrens, gegeven berekening of vereiste controle.

2. Ernstige fout bij verder snelle uitvoer vraagt?
- A: Een hoger snelheidsgemiddelde.
- B: Automatisch doorgaan.
- C: Afzonderlijke stop- en onderzoekbeslissing.

Antwoord C: C past: Afzonderlijke stop- en onderzoekbeslissing. De andere keuzes (Een hoger snelheidsgemiddelde.; Automatisch doorgaan.) missen de taakgrens, gegeven berekening of vereiste controle.

3. Een vaste droge proef bewijst?
- A: Alleen het getoonde oefengedrag, geen integratiegarantie.
- B: Dat elke API veilig is.
- C: Dat productie zonder review kan.

Antwoord A: A past: Alleen het getoonde oefengedrag, geen integratiegarantie. De andere keuzes (Dat elke API veilig is.; Dat productie zonder review kan.) missen de taakgrens, gegeven berekening of vereiste controle.

## Oefening

Vergelijk twee fictieve varianten op totale tijd én ernstige fouten. Zelfreview: laat het resultaat door de bril van een andere uitvoerder lezen. Zijn invoer, uitkomst, grens en stopregel begrijpelijk? Noteer één ontbrekend gegeven; een onzekere aanname blijft onbekend. Verander niet achteraf de norm om een ongewenste uitkomst te laten slagen.

## Praktijkmissie

Gebruik het werkblad bij week 25 en één bestaande focusventure. Observeer of oefen met één afgebakend proces voordat je iets automatiseert. Bewaar observatie, interpretatie en volgende stap afzonderlijk. Zonder eigen gegevens gebruik je Linde en markeer je het bewijs als fictieve oefening. Geen echt bericht, accountwijziging, aankoop of providercall hoort bij deze opdracht.

## Reflectie en herhaling

- Welke tijd vergelijk je?
- Ernstige fout bij verder snelle uitvoer vraagt?
- Welke grens voorkomt dat jouw plan meer bevoegdheid suggereert dan is afgesproken?

## Bronnen en grenzen

[S25: gecontroleerde claim en beperking](../docs/research/SOURCES.md). De casus, cijfers, werkbladen en beslisregels zijn eigen onderwijsontwerp. De bron ondersteunt uitsluitend de beperkte claim uit het register; geen overgenomen cursus, externe certificering of gegarandeerde tijdwinst. Voor echte technische integraties zijn actuele documentatie en afzonderlijke verificatie nodig.
