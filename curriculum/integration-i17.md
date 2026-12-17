# Evaluatie en fallback ontwerpen

ID: `integration-i17` · Week 47 · Originele integratieles · Fictieve case

## Wat je hierna kunt

- Evaluatie en fallback ontwerpen met een controleerbare redenering.
- Bewijs, aannames, middelen en een mogelijk tegenargument bij elkaar brengen.

## De concrete situatie

Fictieve case. Kompas test een fictieve tekstassistent op twintig vooraf gekozen voorbeelden. Veertien zijn bruikbaar, vier vragen kleine correctie en twee bevatten een verzonnen toezegging. Er is geen klantbericht verzonden. Handwerk vraagt vijf minuten per geval. Automatisch concept plus volledige controle vraagt drie minuten per geval; de twee ernstige fouten vragen elk nog acht minuten herstel. Opzet en onderhoud vragen samen 120 minuten per maand. Verondersteld volume is honderd gevallen per maand, niet gemeten productiegebruik.

Het dilemma: Volledig automatiseren, gecontroleerde concepten gebruiken, regels toepassen of handwerk behouden? Het gaat hier niet om het raden van de favoriete keuze van de auteur. Je moet kunnen uitleggen welke informatie je keuze draagt en onder welke omstandigheden een ander alternatief sterker wordt.

## De kern van deze les

Een fallback is een handelingspad met eigenaar. Bij een onzekere toezegging stopt verzending en bekijkt een mens de bron. Is die bron niet beschikbaar, dan volgt een vraag om verduidelijking of handmatige afhandeling. Leg vast hoe dubbele aanvragen worden herkend en wie een onduidelijke uitkomst onderzoekt. De oefening laat je dit ontwerpen; zij sluit geen model of klantkanaal aan en verzendt niets.

## Werk de redenering na

Veertien van twintig is 70% direct bruikbaar op deze set, geen algemene nauwkeurigheid. Handwerk voor honderd gevallen vraagt 500 minuten. Als het herstelpatroon hypothetisch gelijk blijft: 300 minuten controle plus 80 herstel plus 120 onderhoud is eveneens 500 minuten. Dat is geen bewezen besparing. Bij onzeker herstelvolume kan de uitkomst slechter zijn. Menselijke goedkeuring vóór verzending, traceerbare foutcategorieën en terugval naar handwerk zijn verdedigbare grenzen; de app voert geen modeltest uit.

Schrijf de grootheden en bewijsstukken eerst los op. Onderscheid wat in deze fictieve case vastligt van wat alleen wordt verondersteld. Maak vervolgens de stap naar je keuze zichtbaar in één korte keten: observatie, verklaring, afweging en eerstvolgende handeling. Een precieze berekening is alleen zo bruikbaar als de afbakening van de invoer. In een echte situatie controleer je de herkomst en geldigheid opnieuw.

## Alternatief en beperking

Alleen concepten laten maken met volledige controle en blokkade op toezeggingen.. Dit is een optie om te onderzoeken, geen universeel recept. Een ernstige fout mag niet worden weggemiddeld met correcte voorbeelden. Vergelijk de beste andere optie op dezelfde periode en met dezelfde beperkingen. Als het bewijs niet sterk genoeg is, mag de keuze kleiner worden, later plaatsvinden of stoppen. Door ontbrekende gegevens te benoemen voorkom je dat een net ingevuld werkblad de indruk van zekerheid wekt.

## Veelgemaakte fout

Een zichtbaar gunstig getal of een overtuigend verhaal als volledige rechtvaardiging gebruiken. Dat is verleidelijk omdat de andere domeinen dan geen aandacht meer lijken te vragen. Controleer juist de ontbrekende schakel: sluit de belofte aan op geleverd nut, kan de uitvoering de belofte dragen en zijn middelen beschikbaar op het moment dat je ze nodig hebt? Bewaar een oorspronkelijk criterium ook wanneer de uitkomst tegenvalt. Een latere aanpassing krijgt een eigen reden en datum.

## Haal op zonder terug te lezen

Wat gebeurt vóór verzending? Leg het antwoord uit zonder alleen het juiste woord of getal te noemen. Welke aanname kan de betekenis van je antwoord veranderen?

## Quiz

1. Wat gebeurt vóór verzending?
- A: Automatisch de zekerste toon kiezen
- B: Volledige menselijke goedkeuring
- C: Alleen controleren bij klacht

Antwoord B: Volledige menselijke goedkeuring past bij de afgebakende gegevens. Alleen controleren bij klacht verwart de gegeven definitie, berekening of bewijsgrens; Automatisch de zekerste toon kiezen volgt evenmin uit deze case. Controleer de noemer, tijd en aannames in de redenering voordat je dit naar je eigen venture vertaalt.

2. Wat past bij ontbrekende bron?
- A: Een toezegging aanvullen
- B: De twijfel verwijderen
- C: Stoppen en verduidelijken

Antwoord C: Stoppen en verduidelijken past bij de afgebakende gegevens. Een toezegging aanvullen verwart de gegeven definitie, berekening of bewijsgrens; De twijfel verwijderen volgt evenmin uit deze case. Controleer de noemer, tijd en aannames in de redenering voordat je dit naar je eigen venture vertaalt.

3. Wat moet een fallback hebben?
- A: Eigenaar en concreet vervolg
- B: Alleen een foutlabel
- C: Een garantie op correcte output

Antwoord A: Eigenaar en concreet vervolg past bij de afgebakende gegevens. Alleen een foutlabel verwart de gegeven definitie, berekening of bewijsgrens; Een garantie op correcte output volgt evenmin uit deze case. Controleer de noemer, tijd en aannames in de redenering voordat je dit naar je eigen venture vertaalt.

## Oefening

Maak voor Kompas een memo van maximaal één pagina over “Evaluatie en fallback ontwerpen”. Beantwoord: Wat moet een fallback en evaluatie bevatten? Zet er een werkelijk concurrerend alternatief naast. Zelfreview met drie criteria, elk 0 ontbreekt, 1 gedeeltelijk, 2 bruikbaar: Ernst en frequentie apart bespreken.; Acceptatie, controle-eigenaar en terugval vastleggen.; Totale tijd vergelijken en onzekere extrapolatie labelen.. Licht iedere score toe met een concrete passage. Een score is zelfbeoordeling; de app leest je antwoord niet inhoudelijk na. Vergelijk daarna je keuze met de modelredenering en schrijf één verbetering in je memo zonder je oorspronkelijke antwoord te wissen.

## Praktijkmissie

Week 47: Een go/no-go voor automatisering schrijven. Gebruik één focusventure en noteer observatie, interpretatie en volgende stap afzonderlijk in het venturelogboek. Je kunt deze fictieve case gebruiken als oefening wanneer echte toegang of data ontbreekt. Bewaar bron, datum en onzekerheid; voeg geen klantnamen of gevoelige documenten toe. Een voorgenomen gesprek, plan of berekening is nog geen uitgevoerde handeling of bewezen resultaat.

## Reflectie en herhaling

- Wat gebeurt vóór verzending?
- Wat past bij ontbrekende bron?
- Welk tegenbewijs zou je gekozen vervolg verkleinen, wijzigen of stoppen?

## Bronnen en grenzen

Bron-ID’s: S24. Zie [bronclaims en beperkingen](../docs/research/SOURCES.md). De gegevens, dilemma’s en beslisregels zijn eigen fictief onderwijsontwerp. Bronnen ondersteunen de beperkte conceptclaims in het register, geen gegarandeerde uitkomsten. De modelredenering is een mogelijke afweging; een ander besluit kan met expliciete aannames verdedigbaar zijn.
