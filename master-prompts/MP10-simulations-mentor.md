# MP10 — Simulaties, mentor en venture-integratie

## Opdracht

Verbind de Academy met betere oefening en concrete venturebesluiten. Bouw een herbruikbare scenario-engine, veertien scenario's en een eerlijke begeleidingsmodus. AI is een optionele uitbreiding en geen voorwaarde om deze MP bruikbaar af te ronden.

## Afhankelijkheid en context

MP03 is minimaal vereist. Voor scenario's in andere domeinen moet de bijbehorende academy beschikbaar zijn; ontbrekende dekking eerst als beperking vastleggen. Lees AGENTS.md, PROGRESS.md, SIMULATIONS.md, DATA-CONTRACTS.md, ASSESSMENT.md, VENTURES.md, PRIVACY-COSTS.md, QA.md en examples/sales-scenarios.json.

## Verplichte lokale scope

1. Maak één scenario-engine voor graafgebaseerde keuzeoefeningen. Valideer startnode, unieke IDs, overgangen, bereikbaarheid en eindes. Geen vastgelopen onbedoelde cyclus.
2. Lever veertien originele scenario's: vier sales, drie marketing, drie product, twee finance en twee leiderschap/allocatie. Hergebruik de eerdere salesoefeningen waar inhoudelijk passend; tel unieke scenario's, geen duplicaten met andere titel.
3. Ieder scenario bevat context, doel, keuzes, feedback, minimaal één dilemma, eindreflectie, rubric en bron-/fictielabel. Niet elk scenario heeft maar één moreel correcte knop; beoordeel redenering passend bij het doel.
4. Voeg vrije-tekstvoorbereiding met expliciete zelfreview toe. Een keywordcontrole mag geen betrouwbare soft-skillscore simuleren.
5. Maak een oefenbibliotheek met domein, moeilijkheid en oefendoel. Bewaar pogingen en reflecties; geen dubbele XP voor replay.
6. Bouw een mentorflow zonder model: vraag naar doel, observatie en onzekerheid; verwijs naar relevante daadwerkelijk gepubliceerde lessen of werkbladen. Label dit als begeleide reflectie, niet als AI-chat.
7. Voeg een venture-overzicht toe dat lessen, experimenten, rekenwerk en besluitmemo's per focusventure samenbrengt. Geen omzet afleiden uit quizscores.
8. Maak een weekbrief met 'wat leerde ik, wat deed ik, wat zag ik, wat besluit ik?'. Laat gebruiker bevestigen wat echt gebeurde.

## Optionele AI-scope — alleen bij bestaande keuze/configuratie

Vraag niet om een API-key in de chat of schrijf er een in de repo. Als de gebruiker geen provider en budget heeft gekozen, lever alleen een gedocumenteerde adaptergrens en houd AI uit. De verplichte scope blijft volledig bruikbaar.

Bij bestaande autorisatie: haal actuele officiële providerdocumentatie op, maak een serverendpoint en heroverweeg static export. Scheid koperrol en evaluator. Valideer feedbackschema en evidencequotes; null bij te weinig bewijs. Voeg serverrate limits, maximale beurten, tokenlimieten, timeouts, maandquotum en een harde uit-schakelaar toe. Een browsercounter is geen kostenbeveiliging.

Toon welke tekst naar welke provider gaat; beperk logs en stuur geen onnodige persoonsgegevens. Bewaar de gebruikersinput bij fouten. Geen toolrechten om berichten, betalingen of projectwijzigingen uit te voeren. Een modeloutput kan uitsluitend feedback voorstellen.

## Acceptatiecriteria

- Alle veertien scenario's zijn uitvoerbaar, herstartbaar en correct gelabeld.
- Mentor helpt naar een volgende leer- of bewijsactie zonder bedrijfsfeiten te verzinnen.
- Oefening, zelfreview en eventuele AI-feedback zijn duidelijk gescheiden.
- Netwerkafwezigheid blokkeert geen lokale scenario's of eerdere notities.
- Venture-overzicht toont alleen werkelijk ingevoerde gegevens.
- Als AI gebouwd is: tien synthetische evalgesprekken volgens SIMULATIONS.md, inclusief promptinjectie, verzonnen claim en provideruitval, met feitelijke uitkomsten.
- Geen gefabriceerde evidencequotes of claim dat AI-scoring een objectieve certificering is.

## Verificatie en handoff

Test alle scenario-overgangen automatisch en doorloop representatieve paden in browser. Test reset/replay, bewaren, export/import en missing-contentgedrag. AI-tests alleen wanneer de optionele runtime daadwerkelijk bestaat; markeer anders 'niet gebouwd, optioneel', niet 'geslaagd'.

Werk PROGRESS.md, hostingkeuze, datastromen, kostenlimieten en handoff bij. Rapporteer afzonderlijk de verplichte lokale oplevering en de optionele AI-status. Maak geen cloudaccount aan alleen om een vinkje te vullen.
