# Een trigger en toestand definiëren

ID: `leverage-l10` · Week 23 · Originele les · Fictieve gegevens

## Wat je hierna kunt

- Een trigger en toestand definiëren binnen een concrete taakgrens
- Een keuze met eigenaar, controle en beperking onderbouwen

## Afgebakende oefencase

Fictieve oefencase Linde, december 2026. Noor behandelt vier publieke handleidingvragen per maand, geen contracten. Vraag K-17 noemt een fictief product en bevat geen persoonsgegevens. Een bruikbare uitvoer is één concept met passende publieke bron, klaar voor menselijke review; niets wordt automatisch verzonden. Baseline is een schatting van acht actieve minuten per taak, geen echte meting. Een automatiseringsvariant raamt twee minuten uitvoering, drie controle en één herstel per taak, twintig minuten maandonderhoud en twee uur eenmalige opzet. Bij dubbele trigger, onbekende bron of onzekere status beslist Noor. Geen live klantproces, model of integratie is aangesloten.

## Uitleg en redenering

Een trigger vertelt waarom een proces start; een toestand vertelt hoe ver een specifiek verzoek is. Voor K-17 onderscheiden we ontvangen, concept aanwezig en review open. Een nieuw signaal betekent niet dat al het werk opnieuw moet gebeuren. Controleer eerst de bestaande toestand.

Gebruik een herkenbare verzoekidentiteit om herhaling van dezelfde intentie te bespreken. Alleen dezelfde tekst vergelijken is onvoldoende: twee verschillende klanten kunnen bewust dezelfde vraag stellen. Omgekeerd kan dezelfde ID met gewijzigde invoer een conflict zijn. De AWS-bron bespreekt expliciete verzoekidentificatie als bouwsteen voor veilige herhaling; onze oefening vertaalt dat naar een lokaal conceptplan.

Schrijf per overgang welke controle nodig is en wie beslist. Van concept naar review-open is iets anders dan van review naar externe verzending. Die laatste actie zit niet in onze droge proef. De werkplaats toont vaste oefenpaden en voert jouw vrije tekst niet uit.

Een statuslabel alleen garandeert geen betrouwbare opslag. In echte software moeten registratie en relevante wijzigingen passend samenhangen. Deze les is geen database- of transactiebouwinstructie. Zij leert welke vraag je vóór een implementatie moet beantwoorden: hoe voorkom je dat status en werkelijk resultaat uit elkaar lopen, en wat doet de eigenaar als dat toch gebeurt?

## Veelgemaakte fout

Een volledig formulier, snelle deelstap of gunstige oefenuitkomst als bewezen bedrijfsverbetering presenteren. De verleiding is dat een zichtbaar systeem professioneel aanvoelt. Controleer juist de taakgrens, eigenaar, kwaliteitsnorm en onbekenden. Een opgeslagen plan is nog niet uitgevoerd en vrije tekst krijgt hier alleen zelfreview.

## Haal op zonder terug te lezen

Beantwoord de eerste quizvraag in je eigen woorden. Welke onzekerheid of uitzondering zou jouw keuze veranderen?

## Quiz

1. Een herhaalde trigger betekent?
- A: Altijd opnieuw beginnen.
- B: Altijd negeren zonder kijken.
- C: Eerst verzoek en bestaande toestand controleren.

Antwoord C: C past: Eerst verzoek en bestaande toestand controleren. De andere keuzes (Altijd opnieuw beginnen.; Altijd negeren zonder kijken.) missen de taakgrens, gegeven berekening of vereiste controle.

2. Waarom is tekstgelijkheid alleen onvoldoende?
- A: Gelijke tekst kan verschillende bedoelde verzoeken zijn.
- B: Iedere tekst is wereldwijd uniek.
- C: ID’s voorkomen iedere fout.

Antwoord A: A past: Gelijke tekst kan verschillende bedoelde verzoeken zijn. De andere keuzes (Iedere tekst is wereldwijd uniek.; ID’s voorkomen iedere fout.) missen de taakgrens, gegeven berekening of vereiste controle.

3. Wat voert de werkplaats uit?
- A: Echte klantenberichten.
- B: Alleen vaste lokale oefenpaden.
- C: Een live workflow uit vrije tekst.

Antwoord B: B past: Alleen vaste lokale oefenpaden. De andere keuzes (Echte klantenberichten.; Een live workflow uit vrije tekst.) missen de taakgrens, gegeven berekening of vereiste controle.

## Oefening

Teken drie toestanden en benoem per overgang bewijs, eigenaar en uitgesloten actie. Zelfreview: laat het resultaat door de bril van een andere uitvoerder lezen. Zijn invoer, uitkomst, grens en stopregel begrijpelijk? Noteer één ontbrekend gegeven; een onzekere aanname blijft onbekend. Verander niet achteraf de norm om een ongewenste uitkomst te laten slagen.

## Praktijkmissie

Gebruik het werkblad bij week 23 en één bestaande focusventure. Observeer of oefen met één afgebakend proces voordat je iets automatiseert. Bewaar observatie, interpretatie en volgende stap afzonderlijk. Zonder eigen gegevens gebruik je Linde en markeer je het bewijs als fictieve oefening. Geen echt bericht, accountwijziging, aankoop of providercall hoort bij deze opdracht.

## Reflectie en herhaling

- Een herhaalde trigger betekent?
- Waarom is tekstgelijkheid alleen onvoldoende?
- Welke grens voorkomt dat jouw plan meer bevoegdheid suggereert dan is afgesproken?

## Bronnen en grenzen

[S25: gecontroleerde claim en beperking](../docs/research/SOURCES.md). De casus, cijfers, werkbladen en beslisregels zijn eigen onderwijsontwerp. De bron ondersteunt uitsluitend de beperkte claim uit het register; geen overgenomen cursus, externe certificering of gegarandeerde tijdwinst. Voor echte technische integraties zijn actuele documentatie en afzonderlijke verificatie nodig.
