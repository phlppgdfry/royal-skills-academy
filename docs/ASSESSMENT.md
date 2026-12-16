# Beoordeling, voortgang en motivatie

Alle percentages, XP en drempels hieronder zijn **ontwerpkeuzes**, geen psychometrisch gevalideerd meetsysteem.

## Vier aparte signalen

1. Gelezen: gebruiker markeert een les als gelezen.
2. Kennis: prestaties op expliciete kennisvragen, met aantal vragen en pogingen.
3. Oefening: scenario of case beoordeeld op rubric.
4. Praktijk: eigen bewijs met reflectie, standaard zelfgerapporteerd.

Toon deze naast elkaar. Een samengestelde 83/100 mag nooit doen alsof dit 83% ondernemerschapsvaardigheid bewijst. Begin zonder totaalscore voor vaardigheid; toon dekking en recente resultaten. Afwezigheid van data heet 'nog niet beoordeeld'.

## XP

| Actie | XP | Unieke sleutel |
|---|---|---|
| Les voor het eerst als gelezen markeren | 5 | `read:lessonId` |
| Lesquiz voor het eerst met >=80% halen | 15 | `quiz-pass:quizId` |
| Scenario voor het eerst voltooien inclusief reflectie | 20 | `scenario:scenarioId` |
| Weekmissie met alle bewijsvelden indienen | 50 | `mission:missionId` |
| Weekreview invullen | 10 | `weekly-review:ISOweek-year` |

Alleen eerste geldige actie telt; retries verdienen geen dubbele XP. Drie vragen betekent >=80% feitelijk 3/3: leg dit uit. Oefenmissies krijgen hetzelfde leerrespect, maar worden als oefening gelabeld. Geen onbeperkte XP voor nieuwe zelfgemaakte missie-ID's; alleen geregistreerde curriculumacties.

Level = `1 + floor(totalXP/100)`, maximaal 100 voor weergave. Rangen per tien levels volgens het eerdere voorstel: Apprentice, Specialist, Operator, Strategist, Entrepreneur, Founder, Executive, Business Architect, Capital Allocator, Emperor. Het zijn visuele labels zonder beroepskwalificatie. Een volledig eerste curriculum hoeft level 100 niet te bereiken; geen kunstmatige XP om dat af te dwingen.

## Kennisherhaling

Conceptvraag beantwoorden vóór oplossing tonen. Na correct antwoord schuift de kaart van stap 0 naar 1, 3, 7, 14 dagen; na de laatste stap opnieuw 14 dagen als eenvoudige onderhoudsregel. Verkeerd antwoord: uitleg, een nieuwe variant en volgende dag opnieuw; geen straf-XP. Planning op profielzone en kalenderdatum, niet naïef 24 uur optellen over zomer/wintertijd. Intervallen zijn instelbare productkeuzes.

## Salesrubric

Vijf criteria, elk 0–4: nieuwsgierige vraagstelling, kopercontext begrijpen, probleem/impact concretiseren, eerlijke relevantie, gezamenlijke volgende stap. 0 ontbreekt; 1 oppervlakkig; 2 bruikbaar; 3 specifiek met bewijs; 4 scherp én passend bij context. Geef een tekstfragment of observatie als onderbouwing van ieder oordeel. Een vraag stellen alleen krijgt niet automatisch hoge punten.

Andere domeinen hergebruiken het 0–4-anker met eigen criteria: marketing/doelgroep-belofte-bewijs-kanaal-meting; product/probleem-bewijs-alternatief-experiment-beslisregel; finance/formule-eenheid-input-onzekerheid-besluit.

## Module-examen

Kennisdeel 10 nieuwe vragen; richtdrempel 80%. Praktijkdeel één onbekende case, elk kerncriterium minstens 2/4, onderbouwde verbetering na feedback. Beide apart tonen. Zwak onderdeel krijgt een gerichte oefening; retries blijven zichtbaar en veroorzaken geen dubbele XP.

Leesinhoud is niet hard vergrendeld. De skill tree toont aanbevolen voorwaarden en stelt oefening voor. Examens mogen voorwaarden vragen, met uitleg welke.

## Capstone

Eén bestaande venture. Lever klantprobleem, bronnen, aanbod, acquisitie-experiment, economische afweging, operationeel proces en besluitmemo op. Rubric: bewijskwaliteit, samenhang, uitvoering, onzekerheid, financiële logica, reflectie; elk 0–4. Voorstel: minstens 18/24 en geen criterium 0. Een goed onderbouwde stopbeslissing kan slagen. Geen verplicht omzetbedrag, accreditatie of diploma van een externe instelling.

## Leverage-zelfreview

Proces: taakgrens/eigenaar; kwaliteit: acceptatie en ernstige fouten; herstel: duplicaat/timeout/gedeeltelijk succes/stop; totale kosten: controle/herstel/onderhoud/opzet; besluit: bevoegdheid, alternatief en onzekerheid. De bestaande 0–4-ankers blijven gelden. Werkbladstatus ready controleert alleen beschreven zelfreview. Een evaluatieset is geen modelrun; niet-uitgevoerd en ontbrekend resultaat tellen niet als beoordeeld of geslaagd.

## Leadership-zelfreview

Doel/focus, bewijs/onzekerheid, belangen/rollen, risico/signalen en besluit/review gebruiken de bestaande 0–4-ankers. Een ongunstige uitkomst bewijst niet zelfstandig een slecht besluitproces; een gunstige uitkomst evenmin goede onderbouwing. Keuzeoefeningen hebben voorwaardelijke feedback, geen vrije-tekstscore of XP. Samenwerking, vertrouwen en werkelijk gedrag blijven buiten een onafhankelijke appmeting.

## MP09 — Capital

24 lessen met 72 lesvragen, 48 herhaalvragen en acht praktijkmissies. Eén examen met tien nieuwe vragen en de nieuwe fictieve case Duinbrug. Kennis en praktijk blijven apart, dezelfde onderbouwde 0–4-zelfreview zonder AI of examen-XP. Rubric: formule/perioden, alternatieven/opportuniteitskosten, kas/capaciteit, bewijs/scenario’s en besluit/review. Een onderbouwde reserve- of stopkeuze kan passend zijn; alleen hoog rendement noemen is onvoldoende. Werkbladen geven geen XP en bewijzen geen echte investering.

## MP10 — gerealiseerde lokale scope

Scenario’s, begeleide reflectie en weekbrief werken lokaal. Nieuwe optionele practice-payload en gereserveerde guidance-notities behouden bestaande data; geen extra mentor-/weekbrief-XP. Alleen expliciete venturekoppelingen worden gebundeld. Hosting blijft statische export, geen provider/dataverzending of nieuwe servicekosten. Zie [opslagcontract](MP10-STORAGE.md), [verificatie](MP10-VERIFICATION.md) en [optionele AI-grens](MP10-AI-BOUNDARY.md).
