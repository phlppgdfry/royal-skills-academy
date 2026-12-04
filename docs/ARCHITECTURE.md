# Architectuur en beslisnotities

**Aanbeveling.** Controleer definitieve libraryversies tijdens MP01; pin een samenhangende stabiele set en commit een lockfile. Geen `latest` in blijvende scripts.

## Keuze

Next.js App Router, TypeScript strict, Tailwind voor styling, lokale vertrouwde Markdown-inhoud met JSON-metadata. React-state alleen waar interactie nodig is. Geen database, login, CMS of AI-runtime vereist voor de MVP. JSON-validatie via één gekozen schema-oplossing; vermijd parallelle eigen validators en libraries voor hetzelfde doel.

Markdown met expliciete widgets is de eerste keuze; voeg MDX pas toe als gewone Markdown het niet toelaat. Hierdoor wordt content niet vanzelf uitvoerbare code. Als MDX later nodig blijkt, alleen compile-time vertrouwde repositoryinhoud verwerken.

## Voorgestelde structuur na MP01–MP02

```text
app/                    routes, layouts, error/empty states
components/             lesson, quiz, scenario, progress, common
lib/content/            registry, validation, trusted markdown loader
lib/progress/           storage adapter, reducer, migrations, export/import
lib/domain/             scoring, scheduling, calculators
content/academies/      7 academies, modules, lessonbestanden
content/assessments/     vragen, rubrics, antwoordverklaringen
content/scenarios/      scenario's en toestandsdiagrammen
content/cases/          fictieve en brononderbouwde cases
tests/                  betekenisvolle domein- en gebruikstests
curriculum/             voorbereidingsles en 52-wekenplan blijven bewaard
docs/                   specificaties en onderzoek
```

Dit is een doelstructuur, niet een verklaring dat de directories al appcode bevatten. `curriculum/weeks.json` blijft de jaarplanning; runtimecontent mag alleen gepubliceerde lessen tonen.

## Scheiding van verantwoordelijkheden

- Vertrouwde content wordt bij build geladen en gevalideerd; pagina's kennen geen losse hardcoded scorelogica.
- Browserinteractie gebruikt een kleine Client Component-grens rond quizzen, notities en voortgang.
- De storageadapter is vervangbaar zonder curriculum te wijzigen.
- Domeinfuncties voor XP, planning en rekenen zijn puur en los van UI testbaar.
- Samengestelde dashboardwaarden worden uit events afgeleid; geen dubbel opgeslagen totalen als waarheid.

## Opslag en hydration

Na mount lokale data laden en pas daarna schrijven. Een expliciete loading/ready/error-status voorkomt dat lege beginstate de echte voortgang overschrijft. Initial HTML toont een neutrale laadstatus, geen verzonnen scores.

localStorage alleen voor kleine tekstgegevens en events. Quota-, toegangs- en parsefouten geven een begrijpelijke melding en waar mogelijk export van de huidige in-memory data. Geen upload van audio, screenshots of bijlagen. Import maximaal 1 MB als beginlimiet; limiet via constante en duidelijke foutmelding.

## Hostingkeuze

MVP: static export als alle routes en inhoud tijdens build bekend zijn. Maak voor dynamische contentroutes alle parameters vooraf beschikbaar; onbekende IDs geven een nette 404. Bij MP10 met server-AI moet static-only hosting worden heroverwogen. Ondersteun servercalls nooit via een geheime sleutel in de browser. Zie [Next.js static exports](https://nextjs.org/docs/app/guides/static-exports) en [generateStaticParams](https://nextjs.org/docs/app/api-reference/functions/generate-static-params). Documentatie is via Context7 opgehaald op 3 december 2026; canaryfragmenten vereisen versiecontrole bij uitvoering.

Geen service worker in MVP: lokaal opgeslagen voortgang betekent nog niet dat de site volledig offline beschikbaar is. Voeg offline caching alleen toe na een gemeten behoefte en een cache-updatebeleid.

## Evolutie

1. MVP: statische inhoud + lokale data.
2. Meer gebruik: uitgebreidere content en dezelfde opslaginterface.
3. Optionele AI: serverendpoint + rate limits + budget + gevalideerde provideradapter; nog steeds bruikbaar zonder AI.
4. Sync: accountmodel, ownership en migratieplan als aparte change. Geen Supabase-tabellen vooruit bouwen.

## Afweging

Een eenvoudige React-app zou ook voldoen. Next.js sluit aan bij het eerdere voorstel en biedt een groeipad; de extra servermogelijkheden rechtvaardigen geen vroege cloudinfrastructuur. Houd afhankelijkheden en bundles klein, ook als het framework meer kan.
