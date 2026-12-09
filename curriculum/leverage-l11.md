# Dubbele acties en fouten afhandelen

ID: `leverage-l11` · Week 23 · Originele les · Fictieve gegevens

## Wat je hierna kunt

- Dubbele acties en fouten afhandelen binnen een concrete taakgrens
- Een keuze met eigenaar, controle en beperking onderbouwen

## Afgebakende oefencase

Fictieve oefencase Linde, december 2026. Noor behandelt vier publieke handleidingvragen per maand, geen contracten. Vraag K-17 noemt een fictief product en bevat geen persoonsgegevens. Een bruikbare uitvoer is één concept met passende publieke bron, klaar voor menselijke review; niets wordt automatisch verzonden. Baseline is een schatting van acht actieve minuten per taak, geen echte meting. Een automatiseringsvariant raamt twee minuten uitvoering, drie controle en één herstel per taak, twintig minuten maandonderhoud en twee uur eenmalige opzet. Bij dubbele trigger, onbekende bron of onzekere status beslist Noor. Geen live klantproces, model of integratie is aangesloten.

## Uitleg en redenering

Idempotent omgaan met een herhaald verzoek betekent hier dat dezelfde bedoelde actie niet nog een extra effect veroorzaakt. Bij dezelfde vraag-ID en ongewijzigde invoer gebruik je het bestaande concept. Je maakt niet opnieuw een concept omdat de ontvangstmelding herhaald binnenkwam.

Leg ook vast hoe gewijzigde invoer wordt behandeld. K-17 met een andere productnaam mag niet ongemerkt het oude antwoord terugkrijgen. De oefenafspraak is een conflict naar Noor. In echte systemen hoort de betekenis van identiteit, bewaartermijn en parametercontrole expliciet bij het ontwerp; een los label “idempotent” is geen implementatiebewijs.

Een timeout is een ander probleem. Je weet mogelijk alleen dat het antwoord niet op tijd terugkwam, niet dat de actie mislukte. Als een concept al bestaat, kan blind opnieuw uitvoeren dubbel werk geven. Controleer status en resultaat vóór een begrensde herhaling. Registreer wat onzeker is en wie de vervolgstap beslist.

Test beide situaties apart: hetzelfde verzoek tweemaal en een onzekere uitkomst na een time-out. De vaste droge proef laat de bedoelde redenering zien, maar bewijst geen netwerk- of databasegarantie. Voor een werkelijke integratie zijn aanvullende tests met de gekozen dienst en haar actuele contract nodig. Er worden in deze opleiding geen API-calls uitgevoerd.

## Veelgemaakte fout

Een volledig formulier, snelle deelstap of gunstige oefenuitkomst als bewezen bedrijfsverbetering presenteren. De verleiding is dat een zichtbaar systeem professioneel aanvoelt. Controleer juist de taakgrens, eigenaar, kwaliteitsnorm en onbekenden. Een opgeslagen plan is nog niet uitgevoerd en vrije tekst krijgt hier alleen zelfreview.

## Haal op zonder terug te lezen

Beantwoord de eerste quizvraag in je eigen woorden. Welke onzekerheid of uitzondering zou jouw keuze veranderen?

## Quiz

1. Zelfde ID, zelfde invoer en bestaand concept: wat past?
- A: Bestaand concept respecteren.
- B: Een tweede concept maken.
- C: Blind een betaling starten.

Antwoord A: A past: Bestaand concept respecteren. De andere keuzes (Een tweede concept maken.; Blind een betaling starten.) missen de taakgrens, gegeven berekening of vereiste controle.

2. Een timeout bewijst?
- A: Dat er niets is gebeurd.
- B: Alleen dat tijdig antwoord ontbrak; uitkomst kan onzeker zijn.
- C: Dat onbeperkt herhalen veilig is.

Antwoord B: B past: Alleen dat tijdig antwoord ontbrak; uitkomst kan onzeker zijn. De andere keuzes (Dat er niets is gebeurd.; Dat onbeperkt herhalen veilig is.) missen de taakgrens, gegeven berekening of vereiste controle.

3. Zelfde ID met gewijzigde productnaam vraagt?
- A: Stil oude uitvoer gebruiken.
- B: Een willekeurige tweede actie.
- C: Conflictbehandeling volgens het plan.

Antwoord C: C past: Conflictbehandeling volgens het plan. De andere keuzes (Stil oude uitvoer gebruiken.; Een willekeurige tweede actie.) missen de taakgrens, gegeven berekening of vereiste controle.

## Oefening

Werk dubbele trigger, gewijzigde invoer en onbekende timeoutuitkomst elk afzonderlijk uit. Zelfreview: laat het resultaat door de bril van een andere uitvoerder lezen. Zijn invoer, uitkomst, grens en stopregel begrijpelijk? Noteer één ontbrekend gegeven; een onzekere aanname blijft onbekend. Verander niet achteraf de norm om een ongewenste uitkomst te laten slagen.

## Praktijkmissie

Gebruik het werkblad bij week 23 en één bestaande focusventure. Observeer of oefen met één afgebakend proces voordat je iets automatiseert. Bewaar observatie, interpretatie en volgende stap afzonderlijk. Zonder eigen gegevens gebruik je Linde en markeer je het bewijs als fictieve oefening. Geen echt bericht, accountwijziging, aankoop of providercall hoort bij deze opdracht.

## Reflectie en herhaling

- Zelfde ID, zelfde invoer en bestaand concept: wat past?
- Een timeout bewijst?
- Welke grens voorkomt dat jouw plan meer bevoegdheid suggereert dan is afgesproken?

## Bronnen en grenzen

[S25: gecontroleerde claim en beperking](../docs/research/SOURCES.md). De casus, cijfers, werkbladen en beslisregels zijn eigen onderwijsontwerp. De bron ondersteunt uitsluitend de beperkte claim uit het register; geen overgenomen cursus, externe certificering of gegarandeerde tijdwinst. Voor echte technische integraties zijn actuele documentatie en afzonderlijke verificatie nodig.
