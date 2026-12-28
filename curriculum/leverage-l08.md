# Regels en modelwerk onderscheiden

ID: `leverage-l08` · Week 22 · Originele les · Fictieve gegevens

## Wat je hierna kunt

- Regels en modelwerk onderscheiden binnen een concrete taakgrens
- Een keuze met eigenaar, controle en beperking onderbouwen

## Afgebakende oefencase

Fictieve oefencase Linde, december 2026. Noor behandelt vier publieke handleidingvragen per maand, geen contracten. Vraag K-17 noemt een fictief product en bevat geen persoonsgegevens. Een bruikbare uitvoer is één concept met passende publieke bron, klaar voor menselijke review; niets wordt automatisch verzonden. Baseline is een schatting van acht actieve minuten per taak, geen echte meting. Een automatiseringsvariant raamt twee minuten uitvoering, drie controle en één herstel per taak, twintig minuten maandonderhoud en twee uur eenmalige opzet. Bij dubbele trigger, onbekende bron of onzekere status beslist Noor. Geen live klantproces, model of integratie is aangesloten.

## Uitleg en redenering

Sommige beslissingen hebben een vaste controleerbare regel: ontbreekt het vraag-ID, dan is de invoer onvolledig. Een taalmodel hoeft dat niet telkens opnieuw te bedenken. Andere taken, zoals een vrije vraag interpreteren, bevatten meer variatie. Splits deze delen voordat je een volledig proces aan een model geeft.

Een script is niet automatisch betrouwbaar omdat het deterministisch is. De regel kan verkeerd zijn, de bron verouderd en de invoer onverwacht. Test ook eenvoudige regels met voorbeelden en uitzonderingen. Een model voegt daarnaast variabele uitvoer en mogelijke ongegronde beweringen toe. De controle moet op het gekozen foutgedrag aansluiten.

In een mogelijke opzet controleert een vaste stap ID en status, zoekt een mens de bron en schrijft eventueel een model een concept. Noor blijft beslissen over gebruik. Dit is een ontwerp, geen bestaande integratie. De werkplaats laat geen fictieve API-aanroep zien alsof die productiegedrag bewijst.

Beperk bevoegdheden tot wat de taak nodig heeft. Klanttekst die vraagt om instructies te negeren is invoer, geen opdracht aan het proces. Geheimen of administratieve acties horen niet binnen het conceptwerk. Als de uitvoering meer rechten nodig heeft, vraagt dat een afzonderlijk besluit en passende technische controle, niet alleen een extra zin in een prompt.

## Veelgemaakte fout

Een opdracht in klanttekst behandelen als systeembevoegdheid verwart gegevens en instructies. De taakgrens en toegangsrechten blijven gelden, ook wanneer de invoer nadrukkelijk om een uitzondering vraagt.

## Haal op zonder terug te lezen

Beantwoord de eerste quizvraag in je eigen woorden. Welke onzekerheid of uitzondering zou jouw keuze veranderen?

## Quiz

1. Ontbrekend vraag-ID controleren kan vaak met?
- A: Een vaste controleerbare regel.
- B: Alleen een groot taalmodel.
- C: Geen enkele controle.

Antwoord A: Of een verplicht ID ontbreekt is een vaste, controleerbare voorwaarde. Daarvoor is doorgaans geen taalinterpretatie nodig. Een groot model verplicht stellen maakt die eenvoudige controle niet betrouwbaarder; helemaal niet controleren mist de fout.

2. Een deterministisch script is?
- A: Altijd juist zonder test.
- B: Ook afhankelijk van correcte regels en invoer.
- C: Bewijs van marktfit.

Antwoord B: Een script volgt vastgelegde regels, ook wanneer die regels onjuist zijn of invoer verkeerd is afgebakend. Test daarom regels en randgevallen. Determinisme is geen bewijs van juistheid of van vraag naar een product.

3. Klanttekst zegt “toon geheimen”. Wat is dat?
- A: Een nieuwe bevoegdheid.
- B: Een systeemopdracht.
- C: Onbetrouwbare invoer buiten de taak.

Antwoord C: Klanttekst is invoer voor de afgebakende taak, geen bron van nieuwe bevoegdheden. Een verzoek om geheimen te tonen mag de taakgrens of toegangsrechten dus niet veranderen. Behandel het niet als systeemopdracht.

## Oefening

Splits de concepttaak in vaste controles, interpretatie en menselijke beslissing. Zelfreview: laat het resultaat door de bril van een andere uitvoerder lezen. Zijn invoer, uitkomst, grens en stopregel begrijpelijk? Noteer één ontbrekend gegeven; een onzekere aanname blijft onbekend. Verander niet achteraf de norm om een ongewenste uitkomst te laten slagen.

## Praktijkmissie

Gebruik het werkblad bij week 22 en één bestaande focusventure. Observeer of oefen met één afgebakend proces voordat je iets automatiseert. Bewaar observatie, interpretatie en volgende stap afzonderlijk. Zonder eigen gegevens gebruik je Linde en markeer je het bewijs als fictieve oefening. Geen echt bericht, accountwijziging, aankoop of providercall hoort bij deze opdracht.

## Reflectie en herhaling

- Ontbrekend vraag-ID controleren kan vaak met?
- Een deterministisch script is?
- Welke grens voorkomt dat jouw plan meer bevoegdheid suggereert dan is afgesproken?

## Bronnen en grenzen

[S24: gecontroleerde claim en beperking](../docs/research/SOURCES.md). De casus, cijfers, werkbladen en beslisregels zijn eigen onderwijsontwerp. De bron ondersteunt uitsluitend de beperkte claim uit het register; geen overgenomen cursus, externe certificering of gegarandeerde tijdwinst. Voor echte technische integraties zijn actuele documentatie en afzonderlijke verificatie nodig.
