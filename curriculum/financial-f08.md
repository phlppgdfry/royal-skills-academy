# Netto burn en runway berekenen

ID: `financial-f08` · Week 16 · Originele les · Fictieve cijfers · EUR exclusief belastingen

## Wat je hierna kunt

- Netto geldverbruik per periode berekenen
- Een constante-burnscenario begrenzen

## Fictieve mini-administratie

Fictief Atelier Kader, oktober 2026, EUR exclusief belastingen. Omzet 5000; toegerekende productkosten 1500, overige variabele kosten 500 en vaste kosten 2000. Kasontvangsten van klanten 3000 en betalingen voor die kosten 4000. Begin kas 5000; einde kas 4000; resterende klantvordering 2000. Geen leningsmutatie, investering, belastingbetaling of privé-opname in deze maand. Een volgend kasplan vraagt afzonderlijke ontvang- en betaalmomenten.

## Een saldo delen vraagt een passende stroom

Netto burn is hier uitgaande kas min inkomende kas in dezelfde periode. Met 4000 betalingen en 3000 ontvangsten is de maandburn 1000. Bij 5000 beschikbaar geld aan de start geeft 5000/1000 vijf maanden volgens een constante-burnaanname. Gebruik je het eindsaldo van 4000 als start voor een volgend scenario, dan is dat vier maanden; het peilmoment is dus belangrijk.

Runway is geen vaste voorspelling. Ontvangsten, kosten, investeringen en termijnen kunnen veranderen. Een grote betaling volgende week wordt door een gemiddeld maandgetal misschien onvoldoende zichtbaar. Gebruik een concreet kasplan voor zulke timingvragen.

## Geen positieve burn

Bij nul netto burn levert deze formule geen eindige runway. Bij negatieve burn groeit de kas volgens de gebruikte stroomaannames. Dat betekent niet dat het bedrijf onbeperkt veilig is: andere risico's en toekomstige uitgaven blijven bestaan. De calculator toont daarom geen Infinity en noemt de formulebeperking.

Onbekende stroomgegevens worden niet stil nul. Ook maand- en weekbedragen mogen niet zonder expliciete omzettingsaanname worden gedeeld. Een maand bestaat niet in iedere planning uit precies vier weken. Het lab gebruikt daarom dezelfde gekozen periode voor de inkomende en uitgaande bedragen.

## Veelgemaakte fout

Alleen de uitgaven burn noemen terwijl ontvangsten zijn gegeven overschat in dit model het netto verbruik. Andersom een lening als structurele bedrijfsontvangst projecteren kan het scenario te gunstig maken. Definieer welke stromen je opneemt en welke slechts eenmalig zijn voordat je een tijdsduur bespreekt.

## Haal op zonder terug te lezen

Waarom geeft begin kas vijf en einde kas vier modelmaanden? Welke tekst past bij nul of negatieve netto burn?

## Quiz

1. 5000 begin kas en 1000 positieve maandburn geven wat?
- A: Vijf maanden onder constante aannames.
- B: Vijf euro winst.
- C: Een zekere einddatum zonder risico.

Antwoord A: 5000 EUR gedeeld door 1000 EUR maandburn geeft vijf modelmaanden bij gelijkblijvende aannames. De eenheid is tijd, geen winstbedrag. Wisselende ontvangst, betalingen en verplichtingen maken dit geen zekere einddatum.

2. Wat is netto burn bij 4000 betaling en 3000 ontvangst?
- A: 7000.
- B: 1000 per gelijke periode.
- C: −3000 omzet.

Antwoord B: Netto burn is hier 4000 uitgaand minus 3000 inkomend = 1000 EUR per gelijke periode. Optellen tot 7000 meet niet het netto verbruik. Een negatief omzetlabel beschrijft deze kasberekening evenmin.

3. Wat doe je met ontbrekende ontvangsten?
- A: Automatisch nul nemen.
- B: Een gunstige schatting als feit invullen.
- C: Onbekend laten en het scenario niet berekenen alsof het gegeven is.

Antwoord C: Ontbrekende ontvangsten zijn onbekend, geen gemeten nul. Laat een afhankelijke uitkomst daarom open tot een aanname bewust is gekozen. Een gunstig getal als feit invullen kan de runway ten onrechte verlengen.

## Oefening

Vul beschikbare kas en gelijke-periodestromen in. Zet ontvangsten daarna gelijk aan betalingen en beschrijf de nieuwe melding. Zelfreview: geen oneindigheid, onbekend blijft onbekend en het saldopeilmoment is expliciet.

## Praktijkmissie

Gebruik het werkblad bij week 16 en één focusventure. Bewaar periode, valuta, kostendefinities, bron en onbekenden voordat je een conclusie trekt. Zonder eigen gegevens gebruik je de fictieve mini-administratie en label je die als oefening. Een berekend scenario is geen geobserveerd resultaat. Koppel een beperkte beslissing met reden aan je bewijs.

## Reflectie en herhaling

- Netto burn is nul. Wat toont de formule?
- Mag je weekuitgaven met maandontvangsten mengen?
- Welke ontbrekende post of andere betaaltermijn zou je besluit veranderen?

## Bronnen en grenzen

[S20: claim en beperkingen](../docs/research/SOURCES.md). De mini-administraties en vragen zijn origineel. Bedragen zijn fictief; belasting, juridische regels en persoonlijke beleggingen zijn hier geen adviesonderwerp. Vereenvoudigingen staan bij het model. Rond alleen de weergave af en verwissel omzet, bijdrage, winst en geld niet.
