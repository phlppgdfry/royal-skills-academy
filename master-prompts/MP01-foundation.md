# MP01 — Foundation en eerste werkende leercyclus

## Opdracht

Bouw de eerste bruikbare versie van Royal Skills Academy in deze repository. Het concrete resultaat is een Nederlandstalige leerwebsite waarop één gebruiker vandaag Q01 kan volgen, een vraag kan beantwoorden, een scenario kan oefenen, reflectie kan bewaren en voortgang kan exporteren. Voer de implementatie uit; lever niet alleen een nieuw plan.

## Lees eerst

`AGENTS.md`, `README.md`, `PROGRESS.md`, `docs/PRODUCT.md`, `docs/ARCHITECTURE.md`, `docs/DESIGN.md`, `docs/DATA-CONTRACTS.md`, `docs/ASSESSMENT.md`, `docs/QA.md`, `curriculum/queen-q01.md`. Inspecteer bestaande bestanden en git-status. Bewaar dit voorbereidingspakket.

## Scope en keuzes

Next.js App Router, TypeScript strict, Tailwind en vertrouwde lokale Markdown met expliciete interactieve componenten. Controleer actuele frameworkdocumentatie volgens AGENTS.md en leg een stabiele compatibele versiecombinatie vast. Geen login, database, externe analytics, AI-provider of betaalde dienst. Maak één app in de repositoryroot; geen geneste tweede app. Introduceer alleen noodzakelijke dependencies.

## Bouw

1. Maak projectconfig, lockfile, scripts en een leesbare ontwikkelhandleiding. De production build moet zonder secrets slagen.
2. Bouw navigatie en routes uit DESIGN.md voor MP01: Vandaag, academies, academy-detail, les, scenario, instellingen en bronnen. Een onbekende ID levert een begrijpelijke 404.
3. Geef alle zeven academies een korte eigen beschrijving en eerlijke status. Slechts Q01 is aanvankelijk beschikbaar; de overige inhoud blijft gepland. Toon geen fictieve gebruikers, omzet of beheersingsscores.
4. Neem de bestaande Q01-inhoud over als gepubliceerde runtimecontent met stabiel ID `queen-q01`. Laat antwoordverklaringen pas na indienen zien. Verwerk de drie quizvragen met hun afleiders en uitleg.
5. Maak het sceptische-zaakvoerderscenario als keuzeoefening: minimaal twee stappen, elke keuze met betekenisvolle feedback, bruikbare eindreflectie en opnieuw oefenen. Label het als scenario, niet als AI.
6. Implementeer de minimale v1-voortgang uit DATA-CONTRACTS.md: read-event, quizpoging, scenarioafronding en reflectie. Bewaar data na herladen. Geef XP volgens het centrale contract; een herhaling mag niet dubbel tellen.
7. Voeg export en gevalideerde vervangingsimport toe. Eerst preview en bevestiging; een fout bestand laat bestaande data intact. Geen complexe merge nodig.
8. Maak een loading/ready/error-toestand voor opslag. Lees na mount vóór de eerste write; voorkom hydrationproblemen en het overschrijven van opgeslagen data door lege state.
9. Bouw rustig navy/papier/goud design, mobiele navigatie, zichtbare focus, labels en semantische pagina's. Geen decoratieve dashboarddrukte.
10. Voeg een bronnenpagina toe die herkomst, eigen uitbreiding en de beperking van het model uitlegt. Geen externe cursusaccreditatie suggereren.

## Acceptatiecriteria

- Een nieuwe gebruiker kan vanaf Vandaag zelfstandig Q01 vinden en de hele lescyclus afronden.
- Quizscore heeft een noemer; een drie-vragenquiz vereist 3/3 om de 80%-regel te halen.
- Lezen, quiz en oefening worden apart getoond. Opnieuw klikken verhoogt XP niet.
- Herladen bewaart voortgang en reflectie; corruptie of geblokkeerde opslag geeft uitleg.
- Export → import in een lege testcontext behoudt resultaten en unieke XP.
- Onbeschikbare academies bevatten geen dode knoppen naar lege lessen.
- De kernflow werkt op 360px en desktop, en met toetsenbord.
- Geen secrets of privégegevens aanwezig; app draait zonder cloudconfiguratie.

## Verificatie en oplevering

Voer typecheck, lint, contentvalidatie, relevante opslag/scoretests en production build uit. Verifieer de volledige Q01-flow met browsertooling en een echte reload. Test ongeldige import en één storagefout. Leg werkelijke resultaten vast; indien browsertooling ontbreekt, meld dat expliciet.

Werk PROGRESS.md en CHANGELOG.md bij. Voeg een handoff toe met routes, startcommando, gepubliceerde inhoud en bekende beperkingen. Start MP02 niet automatisch. Geef één concrete instructie waarmee de gebruiker zijn eerste leersessie begint.
