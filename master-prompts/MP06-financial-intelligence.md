# MP06 — Financial Academy en Finance Lab

## Opdracht

Maak een begrijpelijke opleiding bedrijfsfinanciën met achttien lessen, zes missies, één examen en gecontroleerde calculators. De gebruiker leert geldstromen en aannames beoordelen; het platform geeft geen persoonlijk belasting- of beleggingsadvies.

## Context en afhankelijkheid

MP02 is minimaal vereist; MP05 wordt aanbevolen. Lees AGENTS.md, PROGRESS.md, weken 14–19, DATA-CONTRACTS.md, CONTENT-GUIDE.md, ASSESSMENT.md, QA.md en `examples/finance-fixtures.json`. Verdiep met S06 en primaire financiële bronnen. Specifieke Belgische fiscale of juridische uitspraken vereisen actuele bevoegde bronnen; vermijd ze als ze niet nodig zijn voor het leerdoel.

## Inhoud

Zes modules: resultatenrekening/kosten/winst, balans/werkkapitaal, cashflow/runway, unit economics, break-even/scenario's, managementinformatie. Geef fictieve complete mini-administraties met bedragen, valuta, periode en expliciete vereenvoudigingen. Leer waarom omzet niet hetzelfde is als winst en winst niet hetzelfde is als beschikbaar geld.

## Bouw

1. Publiceer achttien lessen met in totaal 54 lesvragen en zes praktijkmissies.
2. Bouw `/labs/finance`: bijdrage per eenheid, bruto- en contributiemarge, break-even, cash burn/runway, CAC/payback en eenvoudig kasplan.
3. Houd bruto- en contributiemarge uit elkaar. Definieer welke kosten zijn inbegrepen, hoe omzetbelasting is behandeld en welke periode geldt. Begin met bedragen exclusief belastingen; label dit als vereenvoudiging.
4. Financiële functies zijn pure domeinfuncties met inputvalidatie. Bewaar voldoende precisie; rond af voor weergave en toon afrondingsregels.
5. Break-even in eenheden = vaste kosten / positieve bijdrage per eenheid, daarna naar boven afronden als producten ondeelbaar zijn. Bij bijdrage <=0: geen eindig break-evenpunt binnen dit model.
6. Runway = beschikbaar geld / positieve netto burn per gelijke periode. Bij nul/negatieve burn: deze formule levert geen eindige runway; toon een passende omschrijving.
7. Payback berekent terugverdienen uit bijdrage, niet uit omzet. LTV alleen als expliciet vereenvoudigd scenario met retentie-/margeaannames; nooit als zekere voorspelling.
8. Maak base/upside/downside-invoer met dezelfde definities. Laat zien welke input het besluit verandert.
9. Ondersteun Nederlandse decimale invoer en EUR-weergave zonder ambigu `1,000` als duizend én één te accepteren. Leg toegestane notatie uit en valideer consequent.
10. Laat rekenbladen lokaal bewaren, meenemen in export en aan een praktijkbewijs koppelen. Geen bank-, boekhoud- of live marktintegratie.
11. Maak tien nieuwe examenvragen plus één case waarin winst en liquiditeit uiteenlopen.

## Acceptatiecriteria

- Alle referentie-uitkomsten in finance-fixtures.json worden correct gereproduceerd met tolerantie/afrondingsregels.
- Geen NaN, Infinity, stilzwijgende omzet-kostenmix of lege invoer als nul.
- Elke calculator toont formule, inputdefinities, eenheden, aannames en een beperkte interpretatie.
- Onbekende waarden blijven onbekend; scenario's heten fictief of aannamegedreven.
- Achttien lessen, 54 lesvragen, zes missies en examen volledig beschikbaar.
- Voortgang, labdata en bestaande resultaten overleven reload/export/import.

## Verificatie en handoff

Test echte rekenlogica op nul, negatieve bijdrage, gemengde perioden, ongeldige notatie en normale gevallen. Controleer één berekening ook onafhankelijk met een handmatige uitwerking. Verifieer hele Finance Lab-flow in browser plus vaste checks.

Werk bronregister, status en handoff bij. Benoem vereenvoudigingen en onderwerpen die deskundige review nodig hebben. Verkoop onderwijsoutput niet als professionele financiële goedkeuring.
