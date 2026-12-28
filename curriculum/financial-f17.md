# Misleidende ratio’s herkennen

ID: `financial-f17` · Week 19 · Originele les · Fictieve cijfers · EUR exclusief belastingen

## Wat je hierna kunt

- Noemer, scope en tijdseenheid controleren
- Afronding niet als bewijs behandelen

## Fictieve mini-administratie

Fictief managementpakket Atelier Kader, oktober 2026, EUR exclusief belastingen. Vijftig geleverde orders geven 5000 omzet; COGS 1500, overige variabele kosten 500, vaste kosten 2000. Winst vóór ontbrekende posten 1000. Kas gaat van 5000 naar 4000 door 3000 ontvangst en 4000 betaling. Eindvorderingen 2000. Eindbalans: bezittingen 10000, verplichtingen 5000, eigen vermogen 5000. Geen overige mutaties in het vereenvoudigde model.

## Hetzelfde label kan een andere berekening verbergen

Een bedrijf noemt 70% brutomarge en een ander 60% contributiemarge. Zonder kostendefinities kun je daar geen prestatieverschil uit afleiden. In Atelier Kader zijn beide percentages zelfs tegelijk correct, omdat andere posten worden afgetrokken. Een ratio heeft altijd een teller, noemer en afbakening nodig.

Hetzelfde geldt voor CAC, payback en werkkapitaal. Een beperkte advertentiekost per klant is niet hetzelfde als alle relevante acquisitiekosten. Vier modelmaanden terugverdientijd zijn niet dezelfde maat als vier weken, en een saldo op een datum is geen periode-opbrengst.

## Precisie van rekenen versus kwaliteit van invoer

Het lab bewaart monetaire invoer op centniveau en rondt de presentatie af. Ratio’s worden niet eerst op twee cijfers teruggebracht voordat een volgende som wordt gemaakt. Maar een exact uitgerekende schatting blijft een schatting. Extra decimalen herstellen geen ontbrekende bron of onzekere klantduur.

De invoernotatie is daarom expliciet: geen duizendtalseparatoren, maximaal twee decimalen, komma of punt als decimaalteken. 1234,56 en 1234.56 zijn toegestaan; 1,000 wordt geweigerd omdat het drie decimalen of een onduidelijke duizendtalaanduiding kan zijn. Leeg betekent onbekend, niet nul.

## Veelgemaakte fout

Een gedeelde ratio presenteren zonder te melden dat perioden verschillen kan een gunstig resultaat creëren zonder economische verbetering. Vraag bij ieder getal wat er precies gedeeld is en welke aannames de uitkomst dragen. Soms is “niet vergelijkbaar” de juiste informatie en geen technisch tekort van de calculator.

## Haal op zonder terug te lezen

Waarom zijn 70% bruto en 60% contributie niet direct strijdig? Welke notatie is in dit lab toegestaan?

## Quiz

1. Welke notatie is toegestaan voor twaalfhonderdvierendertig euro en 56 cent?
- A: 1.234,56.
- B: 1,234.56.
- C: 1234,56 of 1234.56.

Antwoord C: De toegestane invoer gebruikt één decimaalteken en geen duizendtalseparator: 1234,56 of 1234.56. Notaties met zowel punt als komma zijn in deze parser dubbelzinnig en worden afgewezen. Dit is een invoerregel, geen algemeen notatieverbod.

2. Welke vergelijking vraagt herdefinitie?
- A: Weekkosten naast maandontvangsten alsof het één periode is.
- B: Twee expliciete gelijke maanden.
- C: Een ratio met getoonde teller en noemer.

Antwoord A: Weekkosten en maandontvangsten beschrijven verschillende tijdseenheden en vragen eerst een passende afbakening of omzetting. Gelijke expliciete maanden en een zichtbare teller/noemer kunnen wel bruikbaar zijn; beoordeel hun definities.

3. Een lege cel wordt automatisch nul. Wat gaat mis?
- A: Niets, alle ontbrekende gegevens zijn nul.
- B: Onbekende informatie verandert in een ongefundeerde waarneming.
- C: Alleen het lettertype.

Antwoord B: Een lege cel geeft ontbrekende kennis aan. Er automatisch nul van maken verandert onzekerheid in een verzonnen waarneming en kan ratio’s vertekenen. Het probleem is inhoudelijk en wordt niet opgelost met een ander lettertype.

## Oefening

Schrijf drie ongeldige vergelijkingen en herstel per voorbeeld definitie, noemer of periode. Test een onduidelijke getalnotatie en laat een veld leeg. Zelfreview: geen NaN/Infinity, geen stilzwijgende nul en geen afgeronde ratio als zekere voorspelling.

## Praktijkmissie

Gebruik het werkblad bij week 19 en één focusventure. Bewaar periode, valuta, kostendefinities, bron en onbekenden voordat je een conclusie trekt. Zonder eigen gegevens gebruik je de fictieve mini-administratie en label je die als oefening. Een berekend scenario is geen geobserveerd resultaat. Koppel een beperkte beslissing met reden aan je bewijs.

## Reflectie en herhaling

- Een nauwkeurige ratio gebruikt geschatte invoer. Wat blijft waar?
- Waarom weigert het lab 1,000?
- Welke ontbrekende post of andere betaaltermijn zou je besluit veranderen?

## Bronnen en grenzen

[S20: claim en beperkingen](../docs/research/SOURCES.md). De mini-administraties en vragen zijn origineel. Bedragen zijn fictief; belasting, juridische regels en persoonlijke beleggingen zijn hier geen adviesonderwerp. Vereenvoudigingen staan bij het model. Rond alleen de weergave af en verwissel omzet, bijdrage, winst en geld niet.
