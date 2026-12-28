# Gegevenscontracten

**Specificatie v1.** MP01 implementeert de minimale subset in `lib/progress/`: lesson-read, quiz-submitted, scenario-completed en reflection-saved, met expliciete notities. MP02 voegt herhaalantwoorden, praktijkbewijsevents, weekreviews en het examencontract toe binnen dezelfde v1. De exameninterface volgt later. Zie [opslagnotitie](MP02-STORAGE.md). Import accepteert alleen de daadwerkelijk ondersteunde eventtypes; onbekende content-ID's bij ondersteunde events blijven bewaard. ID-verandering vereist migratie. JSON bevat data, nooit uitvoerbare code.

## Content

Academy-ID's: `queen`, `king`, `emperor`, `financial`, `leverage`, `leadership`, `capital`. `integration` en `graduation` zijn leerfasen, geen achtste en negende academy.

| Entiteit | Vereiste velden |
|---|---|
| Academy | id, title, description, order, sourceIds, moduleIds |
| Module | id, academyId, title, outcomes[], lessonIds[], missionId, status |
| Lesson | id, moduleId, title, durationMinutes, objectives[], concepts[], prerequisiteIds[], sourceIds[], status, contentPath, quizId, scenarioId? |
| Question | id, conceptId, prompt, options[{id,text}], correctOptionId, rationale, difficulty |
| Mission | id, title, ventureRequired, instructions, evidenceFields[], rubricId |
| Scenario | id, mode='scripted', initialNodeId, nodes[], rubricId |
| Source | id, title, url, checkedAt, type, supportedClaim, limitation |
| Case | id, title, kind='fictional'/'sourced', sourceIds, assumptions[], questions[], rubricId |

Status is `planned`, `draft` of `published`. Alleen `published` doet mee als beschikbare leerinhoud. Een gepubliceerde les vereist volledige tekst, bronnen, quiz met uitleg en een concrete oefening/praktijkactie. Een titelkaart is geen les.

Runtime-les-ID's: `queen-q01` tot `queen-q12`, `king-k01` enzovoort. Module-ID's: `queen-w01`, etc. Jaarplanning verwijst naar weeknummer, academyId en leerbriefs; implementatie koppelt expliciet lessen aan weeknummers, zodat een les verplaatsen geen voortgang verwijdert.

## Lokale voortgang

Storage-key: `royal-skills.progress.v1`. Eén versioned document; events als waarheid, afgeleide totalen opnieuw berekenen.

```json
{
  "schemaVersion": 1,
  "profile": {"locale": "nl-BE", "timezone": "Europe/Brussels", "activeVentureId": null},
  "events": [],
  "notes": [],
  "ventures": [],
  "evidence": []
}
```

Een event heeft `id`, `type`, `entityId`, `occurredAt` (ISO UTC), `localDate` (YYYY-MM-DD volgens profielzone), `payload` en optioneel `awardKey`. Gebruik unieke event-ID's; XP hangt af van unieke inhoudsgebonden awardKey, niet van steeds nieuwe event-ID's.

Eventtypes: `lesson-read`, `quiz-submitted`, `scenario-completed`, `evidence-submitted`, `reflection-saved`, `review-answered`, `weekly-review-submitted`, `exam-submitted`. Quizpayload bevat questionIds, gekozen optionIds, correctCount, totalCount en contentVersion. Bewaar eerdere pogingen; score kan naar eerste, laatste of beste verwijzen maar moet dat label tonen.

Bewijs bevat `id`, `ventureId`, `missionId`, `kind` (practice/real), `observation`, `interpretation`, `nextStep`, `reviewStatus` (self-reported/reviewed), `createdAt`. Geen verplicht klantnaamveld. Fictieve oefening kan nooit automatisch real worden. Een beoordeeld praktijkbewijs is geen onafhankelijk geverifieerde omzet.

Venture bevat `id`, `name`, `model`, `customerHypothesis`, `currentProblem`, `baselineMetrics` met null voor onbekend. Geen verzonnen omzet of bestaande klanten.

## Import/export

Export-envelope: `app='royal-skills-academy'`, `formatVersion=1`, `exportedAt`, `progress` volgens schema. Exporteer tekstdata en scores, geen API-sleutels. Import maximaal 1 MB, alleen verwachte velden, toegestane IDs/types, array- en tekstlengtelimieten. ISO-datums valideren; onbekende future version weigeren met uitleg.

MVP ondersteunt **vervangen**, geen complexe merge. Eerst valideren zonder mutatie, preview aantallen, lokale backup aanbieden, expliciete bevestiging, daarna atomisch opslaan. Bij fout blijft oude data staan. Onbekende content-ID's uit oudere exports bewaren als orphaned data maar niet meetellen als huidige mastery; toon melding. Een latere merge krijgt eigen tests.

## Migraties en herstel

Lees de oude versie → valideer → migreer in geheugen → valideer → bewaar backup → schrijf nieuwe key. Geen automatisch wissen bij corrupte JSON. Toon herstel/export-optie; reset alleen na keuze. Een tweede tab veroorzaakt minimaal een zichtbare externe-wijzigingsmelding; MP02 voorkomt stille overschrijving.

## Contentvalidator

Controleer unieke IDs, verwijzingen, bestaande bestanden, niet-lege doelen, legale status, vraagantwoorden, bron-ID's en geldige scenario-overgangen. Detecteer prerequisitecycli. Publicatie moet falen bij ontbrekende gepubliceerde inhoud. Een lege academy mag gepland zichtbaar blijven.

## MP04-notitievariant

King-labwerk gebruikt de bestaande reflection-saved/notes-structuur met gereserveerde marketing-lab-IDs en strikt gevalideerde JSON-tekst. Geen nieuw eventtype of verplicht documentveld. Zie [structuur en compatibiliteit](MP04-STORAGE.md). Examenpraktijk gebruikt voor Queen en King dezelfde optionele practical-payload uit MP03, met verschillende geregistreerde case- en rubric-ID's.

## MP05-notitievariant

Product Lab gebruikt product-lab-IDs en strikt getypeerde JSON in bestaande reflection-events/notes. Criteriumwijzigingen vragen een reden, resultaatbesluiten verwijzen naar een eerdere volledige planversie van dezelfde venture. Actuele notitie en laatste event moeten overeenkomen. Geen nieuw eventtype of verplicht top-levelveld; zie [structuur en historie](MP05-STORAGE.md).

## MP06 financiële uitbreiding

`financial-f01`–`financial-f18`, `financial-w14`–`financial-w19`, zes stabiele missie-ID's en `financial-final-exam` zijn gepubliceerd. Het examen gebruikt de bestaande kennis-/praktijkpayload met vijf financecriteria. `finance-lab:<UUID>` is een gereserveerde reflection-ID voor strikt versie-1 financiële JSON; geen nieuw voortgangsschema of XP. Actuele notitie, laatste event en venture moeten overeenkomen. Zie [exact reken-/opslagcontract](MP06-STORAGE.md).

## MP07 systemenuitbreiding

`leverage-l01`–`leverage-l18`, `leverage-w20`–`leverage-w25`, zes missies en `leverage-final-exam` zijn gepubliceerd. Praktijkrubric: proces, kwaliteit, herstel, totale kosten en besluit. `systems-lab:<UUID>` is gereserveerd voor strikt versie-1 werkblad-JSON binnen reflections/notities. Geen nieuw voortgangsschema, top-level veld of XP. [Volledig contract](MP07-STORAGE.md).

## MP08 leiderschapsuitbreiding

`leadership-s01`–`leadership-s24`, `leadership-w26`–`leadership-w33`, acht missies en `leadership-final-exam` zijn gepubliceerd. Praktijkrubric: doel/focus, bewijs/onzekerheid, belangen/rollen, risico/signalen en besluit/review. `leadership-lab:<UUID>` is gereserveerd voor strikte versie-1 snapshots binnen reflections/notities. Behoud originele tekst; review verwijst naar een eerder volledig besluit van dezelfde venture/bewijssoort. [Volledig contract](MP08-STORAGE.md).

## MP09 — Capital

`capital-c01`–`capital-c24`, `capital-w34`–`capital-w41` en `capital-final-exam` zijn gepubliceerd. Werkbladen gebruiken `capital-lab:<UUID>` binnen bestaande reflection-events/notities, strikt v1-JSON. Geen opslagmigratie of nieuw XP-type. Wijzigbare actuele werkbladen, bewaarde eventhistorie, vier exclusieve alternatieven en drie scenario’s; besluitreferentie alleen naar een eerder volledig Leadership-besluit van dezelfde venture. Onbekend blijft null. Zie [volledig contract](MP09-STORAGE.md).

## MP10 — gerealiseerde lokale scope

Scenario’s, begeleide reflectie en weekbrief werken lokaal. Nieuwe optionele practice-payload en gereserveerde guidance-notities behouden bestaande data; geen extra mentor-/weekbrief-XP. Alleen expliciete venturekoppelingen worden gebundeld. Hosting blijft statische export, geen provider/dataverzending of nieuwe servicekosten. Zie [opslagcontract](MP10-STORAGE.md), [verificatie](MP10-VERIFICATION.md) en [optionele AI-grens](MP10-AI-BOUNDARY.md).

## MP11

[Storage contract](MP11-STORAGE.md): bestaande v1-key en IDs blijven gelijk; nieuwe gereserveerde `mastery:`-snapshots voor arena/capstone. `case-<id>` zijn bekende reflectie-entiteiten. Geen extra XP.

## Optionele concepten — 0.11.4

`Progress.drafts` is optioneel binnen schemaVersion 1. Eén gevalideerde transactie en dezelfde backup bewaren concepten en ingediende voortgang samen. Oude gegevens zonder dit veld blijven ongewijzigd bruikbaar. Geen nieuwe eventsoort, awardKey of score. Structuur, begrenzing, contextscheiding en compatibiliteit staan in [het conceptcontract](DRAFTS-0.11.4.md).
