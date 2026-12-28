# NPV in eenvoudige situaties berekenen

ID: `capital-c06` · Week 35 · Originele les · Fictieve dilemma's

## Wat je hierna kunt

- NPV in eenvoudige situaties berekenen binnen een concrete ondernemingssituatie
- Een beperkte keuze met bewijs, onzekerheid en gevolgen onderbouwen

## Dilemma en context

Fictieve proef: 1000 EUR op t=0, daarna netto kasstromen 600 en 600 op einde van jaar 1 en 2. Discontovoet 10% per jaar is uitsluitend een oefenaanname, geen actuele marktrente of aanbevolen rendement. Upside gebruikt 800 en 800; downside 300 en 300. Belastingen en restwaarde zijn buiten dit expliciete model. Geld ontvangen is niet hetzelfde als boekhoudwinst. Er is geen echte investering uitgevoerd.

## Uitleg en afweging

De handberekening is −1000 + 600/1,1 + 600/1,1² = 41,32231404958668. Weergave is 41,32 EUR; tussentijds wordt niet op centen afgerond. Bij nul rente is de uitkomst 200. Een negatieve kasstroom wordt niet in een ontvangst veranderd. Bij een rente van −100% of lager is deze formule niet geldig. Onbekende invoer en onveilig grote uitkomsten geven geen getal.

## Een onderbouwde toepassing

NPV trekt de initiële inzet af van de contante waarde van latere kasstromen. De tijdstippen en rente moeten dezelfde periodebetekenis hebben. Het lab rekent nooit automatisch een maandrente om naar een jaarrente. Ontbrekende stromen blijven onbekend. Een positieve NPV binnen deze aannames bewijst geen vraag, beschikbare kas of professionele goedkeuring. Alle scenario’s zijn ingevoerde mogelijkheden, geen voorspelde uitkomsten.


## Werk de afweging uit

Reken eerst de contante ontvangsten: 545,4545 plus 495,8678. Trek vervolgens éénmaal 1000 af: 41,3223 EUR. Rond pas bij weergave af naar 41,32. Bij nulrente vervallen de delingen en resteert 200. Bij een negatieve kasstroom blijft het minteken staan. Maak van een ontbrekende tweede ontvangst geen nul: dan weet je de NPV nog niet. Een rekenkundig positief resultaat bewijst niet dat de ontvangsten plaatsvinden.

## Veelgemaakte fout

Ontvangsten optellen en de investering vergeten noemt een bruto som ten onrechte projectwaarde. Reken eerst de afzonderlijke tijdstippen na en trek de initiële inzet op t=0 één keer af.

## Haal op zonder terug te lezen

Wat zou je in dit dilemma eerst willen weten? Welke observatie zou jouw voorkeur kunnen veranderen?

## Quiz

1. Een inzet van 1000 EUR op t=0 geeft twee ontvangsten van 600 EUR op jaareinden. Wat is de NPV bij 10% per jaar?
- A: 41,32 EUR.
- B: 2000 EUR.
- C: Een zekere winst van 1200.

Antwoord A: De berekening is −1000 + 600/1,10 + 600/1,10² ≈ 41,32 EUR. De initiële uitgave wordt dus afgetrokken en beide ontvangsten worden verdisconteerd. Dat modelbedrag is geen gegarandeerde winst of betaling.

2. Bij nul rente geeft −1000+600+600?
- A: −1000 EUR.
- B: 200 EUR.
- C: 0 EUR.

Antwoord B: Bij 0% verandert de waarde door discontering niet: −1000+600+600 = 200 EUR. Alleen de initiële uitgave rapporteren mist beide ontvangsten; nul als antwoord laat de positieve netto som weg.

3. Wat bij rente ≤−100%?
- A: Infinity als rendement tonen.
- B: Een onbekende rente stil nul maken.
- C: Geen geldige formule-uitkomst tonen.

Antwoord C: Bij −100% wordt de noemer nul; voor een lagere voet ondersteunt dit lab de financiële interpretatie niet. Toon daarom geen geldige modeluitkomst. Infinity of een stil vervangen rente doet alsof de invoer bruikbaar is.

## Oefening

Controleer de referentie met handberekening en daarna nulrente. Gebruik de passende werkplaats. Zelfreview: benoem de concrete observatie, het belang of doel, de gekozen grens en de volgende vraag. Maak duidelijk waar een andere keuze onder andere aannames verdedigbaar blijft. Vrije tekst wordt niet door AI of een onafhankelijke beoordelaar nagekeken.

## Praktijkmissie

Gebruik week 35 en één bestaande focusventure. Bewaar observatie, interpretatie en volgende stap afzonderlijk. Ontbreken echte gegevens, gebruik dan de fictieve case en label die als oefening. Een ingevuld plan is nog geen uitgevoerde investering of gecontroleerd resultaat. Beschrijf welke gegevens ontbreken en welke begrensde observatie je eerst wilt doen.

## Reflectie en herhaling

- Een inzet van 1000 EUR op t=0 geeft twee ontvangsten van 600 EUR op jaareinden. Wat is de NPV bij 10% per jaar?
- Bij nul rente geeft −1000+600+600?
- Welke bron, aanname of beperking bleef in jouw afweging open?

## Bronnen en grenzen

[S29: gecontroleerde claim en beperking](../docs/research/SOURCES.md). De concrete cases, allocatiebladen, aannames en reviewvragen zijn eigen onderwijsontwerp. De bron ondersteunt uitsluitend de beperkte claim uit het register; de les is geen volledige externe methode, accreditatie of universeel allocatierecept. Controleer context en gevolgen bij werkelijke toepassing.
