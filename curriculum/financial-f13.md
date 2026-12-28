# Break-even onder voorwaarden bepalen

ID: `financial-f13` · Week 18 · Originele les · Fictieve cijfers · EUR exclusief belastingen

## Wat je hierna kunt

- Positieve bijdrage als voorwaarde herkennen
- Ondeelbare eenheden naar boven afronden

## Fictieve mini-administratie

Fictieve maandscenario’s, EUR exclusief belastingen, geen investeringen, financiering of aparte belastingen. Base: prijs 100, totale variabele kosten 40 per geleverd product, vaste kosten 3000, 50 eenheden. Upside: 110, 35, 3000 en 60. Downside: 90, 50, 3300 en 40. Ontvangst- en betaalmomenten moeten daarnaast worden ingevuld; winstcijfers zijn niet automatisch kasstromen. Alle scenario’s zijn aannames, geen voorspellingen.

## Hoeveel bijdrage is nodig voor de vaste kosten?

De SBA geeft de basisrelatie vaste kosten gedeeld door prijs minus variabele kosten per eenheid. In het fictieve baseschema is die bijdrage 100 − 40 = 60. De vaste kosten 3000 vragen 3000/60 = vijftig eenheden om binnen dit model op nul uit te komen.

Bij 3001 vaste kosten geeft delen iets meer dan vijftig. Als producten ondeelbaar zijn, zijn 51 eenheden nodig. Naar beneden afronden zou nog een tekort laten bestaan. De calculator bewaart centen en gebruikt de opwaartse afronding specifiek voor deze eenheidsuitkomst; een margepercentage wordt niet eerst afgerond.

## Voorwaarden blijven belangrijk

Prijs, variabele kosten, vaste kosten en productmix worden constant verondersteld binnen het gekozen bereik. Capaciteit, vraag, kortingen of investeringen kunnen het model veranderen. Een berekend aantal is geen bewijs dat er genoeg klanten of productiecapaciteit is.

Bij bijdrage nul of negatief levert meer volume onder dezelfde aannames geen eindig break-evenpunt voor dit model. De app toont geen Infinity. Ook bij nul vaste kosten blijft de expliciete modelregel hier dat een niet-positieve bijdrage geen eindig break-evenpunt uit deze formule oplevert; interpreteer randgevallen met de definities erbij.

## Veelgemaakte fout

Brutomarge zonder overige variabele kosten gebruiken maakt de benodigde afzet te laag. Gebruik totale bijdrage per eenheid met dezelfde periode als de vaste kosten. Een jaarkost delen door een maandbijdrage zonder herleiding geeft een getal met een onduidelijke tijdsbasis. Eerst afbakenen, dan delen.

## Haal op zonder terug te lezen

Reken 50 en 51 opnieuw uit. Welke aannames maken de uitkomst nog geen verkoopprognose?

## Quiz

1. In het basisscenario zijn de prijs 100 EUR en de variabele kosten 40 EUR per eenheid. Wat is de bijdrage per eenheid?
- A: 140.
- B: 60 per eenheid.
- C: 3000 per eenheid.

Antwoord B: Bij 100 EUR prijs en 40 EUR variabele kosten is de bijdrage 60 EUR per eenheid. Optellen tot 140 is geen bijdrage. De 3000 betreft vaste kosten per periode en mag niet als eenheidsbijdrage worden gebruikt.

2. Waarom is bij 3001 vaste kosten 51 nodig?
- A: Vijftig bijdragen leveren slechts 3000 en de producten zijn ondeelbaar.
- B: Omdat ieder model 51 voorschrijft.
- C: Omdat omzet altijd winst is.

Antwoord A: Vijftig maal 60 levert slechts 3000 EUR bijdrage en dekt 3001 EUR vaste kosten niet volledig. Bij ondeelbare producten rond je daarom op naar 51. Dat volgt uit deze grens, niet uit een universeel aantal.

3. Wat bewijst een break-evenberekening niet?
- A: Welke formule is gebruikt.
- B: Een rekenkundige modelgrens.
- C: Dat de markt en capaciteit de benodigde afzet werkelijk leveren.

Antwoord C: Break-even geeft de afzet waarbij het model de gekozen vaste kosten dekt. Het toont geen werkelijk bereikbare vraag of capaciteit. De formule en modelgrens zijn wel controleerbaar; haalbare verkoop vraagt ander bewijs.

## Oefening

Controleer de referentiecase met de hand: 50 × 60 = 3000 en 51 × 60 = 3060. Verander prijs naar 30 bij variabele kosten 40. Zelfreview: geen eindig punt, geen oneindigheid en geen onderlinge periodeverwisseling.

## Praktijkmissie

Gebruik het werkblad bij week 18 en één focusventure. Bewaar periode, valuta, kostendefinities, bron en onbekenden voordat je een conclusie trekt. Zonder eigen gegevens gebruik je de fictieve mini-administratie en label je die als oefening. Een berekend scenario is geen geobserveerd resultaat. Koppel een beperkte beslissing met reden aan je bewijs.

## Reflectie en herhaling

- Een exacte uitkomst is 50,016 eenheden. Wat bij ondeelbare producten?
- Prijs 30 en variabele kosten 40. Wat geeft het model?
- Welke ontbrekende post of andere betaaltermijn zou je besluit veranderen?

## Bronnen en grenzen

[S21: claim en beperkingen](../docs/research/SOURCES.md). De mini-administraties en vragen zijn origineel. Bedragen zijn fictief; belasting, juridische regels en persoonlijke beleggingen zijn hier geen adviesonderwerp. Vereenvoudigingen staan bij het model. Rond alleen de weergave af en verwissel omzet, bijdrage, winst en geld niet.
