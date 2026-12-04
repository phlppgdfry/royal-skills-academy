# MP02 — Leerengine en betrouwbare voortgang

## Opdracht

Breid de bestaande MP01-app uit tot een consistente leerengine. De gebruiker moet weten wat hij kan lezen, wat hij getoetst heeft, wat hij geoefend heeft en welke praktijkbewijzen hij heeft ingediend. Alle volgende academies gebruiken ditzelfde systeem.

## Afhankelijkheid en context

MP01 moet werken. Lees AGENTS.md, PROGRESS.md, de appcode en `docs/DATA-CONTRACTS.md`, `docs/ASSESSMENT.md`, `docs/CONTENT-GUIDE.md`, `docs/VENTURES.md`, `docs/QA.md`. Als de eerste lesflow ontbreekt, herstel die voor uitbreiding. Controleer librarydocumentatie voor gebruikte libraryspecifieke wijzigingen; geen stackvervanging.

## Bouw

1. Maak een centrale contentregistry voor academies, modules, lessen, concepten, vragen, bronnen en scenario's. De jaarplanning is geen gepubliceerde lesinventaris.
2. Valideer unieke IDs, verwijzingen, antwoordopties, bestandspaden, status en prerequisitecycli. Een build faalt duidelijk wanneer gepubliceerde content ongeldig is. Planned content mag compleet als plan bestaan.
3. Werk de storageadapter en events uit volgens v1. Afgeleide totalen uit events berekenen; awardKeys garanderen idempotente beloningen. Behoud eerdere quizpogingen en contentversie.
4. Maak onderscheid tussen opgeslagen datums in UTC en leer-/reviewdagen in Europe/Brussels. Test een zomer-/wintertijdgrens en een jaarwisseling voor weekreviews.
5. Implementeer eenvoudige herhaalkaartjes: 1/3/7/14 dagen, verkeerde kaart volgende dag. Toon due, uitgelegd en opnieuw gepland; geen straf voor achterstand.
6. Bouw `/progress` met voortgang per academy en een toegankelijke skill tree die ook als lijst werkt. Laat voorwaarden zien als aanbeveling; sluit naslaglezen niet hard af.
7. Maak `/ventures` met focusventure, klant-/probleemhypothese, onbekende baselinegegevens en praktijklog. Werkhypotheses uit VENTURES.md zijn aanpasbaar; geen echte bedrijfsdata verzinnen.
8. Voeg evidence-editor toe: observatie, interpretatie, volgende stap, oefening/echt en zelfgerapporteerd/beoordeeld. Geen automatisch bewijs dat omzet of klantvalidatie echt is.
9. Maak het Vandaag-scherm deterministisch: eerst hervatbare actie of geplande herhaling, daarna huidige weekmissie. Vermijd een ondoorzichtige pseudo-aanbevelingsengine.
10. Maak importpreview, limieten, future-version-afwijzing en orphaned-contentafhandeling volledig. Verwijder onbekende oude data niet stil.
11. Handel gewijzigde data in een tweede tab af met minstens een zichtbare conflictmelding en veilige herlaadkeuze. Voorkom blind overschrijven.
12. Documenteer migratie-/herstelstrategie. Introduceer alleen een schemawijziging als noodzakelijk, met backward test en backupgedrag.

## Acceptatiecriteria

- Alle getoonde scores zijn herleidbaar tot geregistreerde pogingen; ontbrekende score heet nog niet beoordeeld.
- Dezelfde handeling of import veroorzaakt geen dubbele XP.
- Een export vóór en na een roundtrip is semantisch gelijk, afgezien van exportmetadata.
- Corrupte/te grote/future imports veranderen bestaande voortgang niet.
- Lokale opslagfouten en externe tabwijzigingen veroorzaken geen stille dataverliesroute.
- Due datums zijn kalendercorrect; een gemiste week kan zonder straf hervat worden.
- Skill tree is met toetsenbord bruikbaar en heeft een lijstalternatief.
- Een venture kiezen verandert voorbeelden/context, geen onbewezen feiten of cursusresultaten.

## Verificatie en oplevering

Test reducer/awarddeduplicatie, kalenderplanning, importvalidatie, opslagfout en contentverwijzingen. Doe browserflow: les → quiz → evidence → reload → progress → export/import. Controleer bestaande Q01-flow op regressie. Voer de bestaande projectchecks uit.

Werk PROGRESS.md bij met wat echt geïmplementeerd is. Lever schema- en opslagnotitie, relevante tests en handoff. Voeg geen bulklessen, cloudaccounts of AI toe in deze MP.
