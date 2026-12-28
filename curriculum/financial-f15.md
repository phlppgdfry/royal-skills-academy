# Een tegenvallerscenario modelleren

ID: `financial-f15` · Week 18 · Originele les · Fictieve cijfers · EUR exclusief belastingen

## Wat je hierna kunt

- Winstscenario en kasscenario apart vergelijken
- Tegenvallende timing niet uit een gemiddelde verbergen

## Fictieve mini-administratie

Fictieve maandscenario’s, EUR exclusief belastingen, geen investeringen, financiering of aparte belastingen. Base: prijs 100, totale variabele kosten 40 per geleverd product, vaste kosten 3000, 50 eenheden. Upside: 110, 35, 3000 en 60. Downside: 90, 50, 3300 en 40. Ontvangst- en betaalmomenten moeten daarnaast worden ingevuld; winstcijfers zijn niet automatisch kasstromen. Alle scenario’s zijn aannames, geen voorspellingen.

## Een stressvol pakket doorrekenen

Downside heeft prijs 90, variabele kosten 50 en 40 eenheden. Omzet is 3600, variabele kosten 2000 en bijdrage 1600. Na 3300 vaste kosten blijft −1700. Upside heeft omzet 6600, variabele kosten 2100 en bijdrage 4500; na 3000 vast blijft 1500. Base staat op nul.

Deze uitkomsten gebruiken dezelfde maand- en kostendefinities. Zij zijn geen kansenverdeling: de namen geven geen waarschijnlijkheid en base is niet automatisch de verwachte waarde. Je hebt aannames ingevoerd, geen toekomstige uitkomsten geobserveerd.

## Kas vraagt extra invoer

Het verlies van 1700 is niet automatisch de netto kasafname. Ontvangsten kunnen later komen, voorraad kan eerder betaald worden en investeringen kunnen extra geld vragen. Het lab gebruikt daarom aparte kasontvangsten en betalingen naast de resultaatvelden. Lege kasvelden blijven onbekend.

Maak ook een timingtegenvaller: dezelfde factuur wordt later geïnd. Een dertienwekenplan kan dan een lager tussensaldo tonen zonder dat de perioderesultaatberekening verandert. Geef aan of je een werkelijke vertraging of een fictieve stressaanname gebruikt.

## Een begrensde keuze

Een modeltekort kan aanleiding zijn om uitgaven, leveringsscope of timing te onderzoeken. Het betekent niet dat de app automatisch een krediet, investering of prijswijziging moet starten. Benoem welke informatie eerst nodig is en welke grens heroverweging vraagt. Een onderbouwd uitstel kan net zo bruikbaar zijn als doorgaan.

## Veelgemaakte fout

De drie eindresultaten middelen en daarmee een ongunstige betaalweek wegpoetsen laat een liquiditeitsrisico onbesproken. Lees het tijdpad en de modeldefinities apart. De kwaliteit van de beslissing hangt af van transparante aannames en wat je ermee doet, niet van hoe positief de grafiek eruitziet.

## Haal op zonder terug te lezen

Reken −1700 en +1500 opnieuw uit. Waarom kan het kasverschil iets anders zijn?

## Quiz

1. Downside: 40 eenheden à 90 EUR, 50 EUR variabele kosten per eenheid en 3300 EUR vast. Welk resultaat klopt?
- A: 1600 winst.
- B: −1700 resultaat na de genoemde vaste kosten.
- C: 3600 vrije kas.

Antwoord B: Downside heeft 3600 omzet minus 2000 variabele kosten = 1600 bijdrage; min 3300 vast is −1700 EUR resultaat. De bijdrage als winst tonen vergeet vaste kosten. Omzet is bovendien geen vrije kas.

2. Upside: 60 eenheden à 110 EUR, 35 EUR variabele kosten per eenheid en 3000 EUR vast. Welk resultaat klopt?
- A: 1500 resultaat vóór weggelaten posten.
- B: 6600 nettowinst.
- C: Een gegarandeerde toekomstige marktuitkomst.

Antwoord A: Upside geeft 6600 omzet minus 2100 variabele kosten en 3000 vast = 1500 EUR vóór weggelaten posten. De volledige omzet als nettowinst noemen vergeet kosten. Een scenario voorspelt niet dat de markt dit zal leveren.

3. Welke extra vraag past bij een kasscenario?
- A: Welke naam het gunstigst klinkt.
- B: Hoeveel likes de voorspelling krijgt.
- C: Wanneer ontvangsten en betalingen werkelijk of verondersteld plaatsvinden.

Antwoord C: Een kasscenario vraagt wanneer geld wordt ontvangen en betaald. Een gunstige naam of veel likes verandert die timing niet en vervangt geen gegevens. Onderscheid aannames over betaalmomenten van werkelijk geregistreerde mutaties.

## Oefening

Bewaar base/upside/downside en noteer welke invoer het grootste effect op je besluit heeft. Laat de kasstroom expliciet onbekend als je betaalmomenten niet kent. Zelfreview: namen zijn geen kansen, geen automatisch advies en geen echte bedrijfsresultaten.

## Praktijkmissie

Gebruik het werkblad bij week 18 en één focusventure. Bewaar periode, valuta, kostendefinities, bron en onbekenden voordat je een conclusie trekt. Zonder eigen gegevens gebruik je de fictieve mini-administratie en label je die als oefening. Een berekend scenario is geen geobserveerd resultaat. Koppel een beperkte beslissing met reden aan je bewijs.

## Reflectie en herhaling

- Is base een gemeten kans of verwacht resultaat?
- Is verlies −1700 automatisch kasmutatie −1700?
- Welke ontbrekende post of andere betaaltermijn zou je besluit veranderen?

## Bronnen en grenzen

[S21: claim en beperkingen](../docs/research/SOURCES.md). De mini-administraties en vragen zijn origineel. Bedragen zijn fictief; belasting, juridische regels en persoonlijke beleggingen zijn hier geen adviesonderwerp. Vereenvoudigingen staan bij het model. Rond alleen de weergave af en verwissel omzet, bijdrage, winst en geld niet.
