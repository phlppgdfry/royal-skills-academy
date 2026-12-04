# MP09 — Capital Allocation Academy

## Opdracht

Bouw 24 lessen, acht missies, één examen en een allocatiewerkplaats. De gebruiker leert schaarse tijd en geld vergelijken tussen zakelijke alternatieven, met aandacht voor risico, kasruimte en opportuniteitskosten.

## Voorbereiding

MP06 en MP08 zijn afhankelijkheden. Lees AGENTS.md, PROGRESS.md, weken 34–41, CONTENT-GUIDE.md, ASSESSMENT.md, QA.md, PRIVACY-COSTS.md en finance-fixtures.json. Gebruik S06 als conceptuele startbron. Verifieer iedere financiële formule en gebruik geen actuele rendementen, rentevoeten of waarderingsmultiples zonder datum en bron.

## Inhoud

Acht modules: opportuniteitskosten, tijdswaarde/NPV, herinvesteren, waardering/scenario's, overnames/diligence, financiering/risico, portfolio/concentratie en allocatie/review. Eigen onderneming, cashbuffer, uitstel en niets doen zijn expliciete alternatieven. Gebruik fictieve bedrijven en bedragen; geen koopadvies over echte effecten of ondernemingen.

## Bouwtaken

1. Publiceer 24 complete lessen met 72 lesvragen en acht praktijkmissies. Leg economische redenering uit voordat je formules laat invullen.
2. Maak een allocatiewerkblad met alternatieven, initiële inzet, periodieke kasstromen, tijdsbeslag, scenario's, risico's, aannames en reviewmoment.
3. Implementeer eenvoudige NPV: `-initialInvestment + som(cashflow_t / (1 + rate)^t)` voor vaste perioden en discontovoet > -1. Valideer consistente periodiciteit. Toon de formule en inputeenheden.
4. IRR hoeft niet in de MVP; als je het toevoegt, behandel meerdere/ontbrekende oplossingen correct. Introduceer het niet enkel om het lab indrukwekkender te maken.
5. Laat waardering als bereik zien en toon gevoeligheid voor aannames. Terminalwaarde is geen gratis precies getal; laat het aandeel in de uitkomst zien als die gebruikt wordt.
6. Maak een diligencecanvas met bewijsverzoeken, ontbrekende gegevens, rode vlaggen en stopcriteria. Geen echte documenten opvragen of accounts benaderen.
7. Voeg scenario's toe waarin investeren, reserveren of stoppen elk een verdedigbare keuze is. Vergelijk niet alleen verwachte winst maar ook verliescapaciteit en uitvoerbaarheid.
8. Maak een allocatiememo dat aansluit op de bestaande venture- en besluitlogboeken. Een projectkans krijgt geen prioriteit alleen omdat die technisch interessant is.
9. Voeg een examen toe met tien nieuwe vragen en één onbekende allocatiecase met meerdere alternatieven.

## Acceptatiecriteria

- 24 lessen, 72 lesvragen, acht missies en examen gepubliceerd.
- NPV-referentiegeval en randgevallen correct; geen periodemix, NaN of Infinity.
- Verschil tussen rendementsaannames, scenario en feitelijke uitkomst duidelijk zichtbaar.
- Gebruiker kan een memo exporteren met gekozen optie, afgewezen alternatieven, onzekerheid en herzieningssignalen.
- Geen persoonlijke beleggingsaanbevelingen, live brokerkoppelingen, transacties of verzonnen marktgegevens.
- Bestaande resultaten en labdata blijven behouden.

## Verificatie en handoff

Controleer NPV onafhankelijk met handmatige berekening en finance-fixtures. Test nulrente, negatieve kasstroom, ongeldige rate <= -1 en verschillende perioden. Doorloop één allocatiecase, bewaar/reload/exporteer het memo en run alle relevante checks.

Werk status en handoff bij. Maak duidelijk dat het allocatielab een leerinstrument is en dat actuele echte investeringsbesluiten aanvullende informatie vragen. Start geen aankoop, financieringsaanvraag of publicatie vanuit deze MP.
