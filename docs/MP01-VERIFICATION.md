# MP01 — implementatie en verificatie

**Datum: 4 december 2026. Status: MP01 afgerond.** MP02 is niet gestart. Alle testinvoer was synthetisch; er zijn geen werkelijke klantgesprekken, omzet of persoonlijke vaardigheden beoordeeld.

## Gebouwd gedrag

Een Nederlandstalige Next.js-leerwebsite met Vandaag, het academy-overzicht, zeven academydetailpagina's, Q01, een quiz met drie vragen, de sceptische-zaakvoerdersoefening, reflectie, Instellingen en Bronnen. Onbekende les-, academy- en scenario-ID's krijgen een eigen 404-pagina. De andere lessen en academies zijn herkenbaar gepland.

De theorie komt uit de bestaande vertrouwde Markdownles. Quiz en scenario zijn expliciete componenten. Antwoorduitleg verschijnt na indienen. De oorspronkelijke oefening en herhaalvragen blijven als naslag beschikbaar. Alle vrije tekst wordt als tekst weergegeven; geen raw HTML of uitvoerbare MDX.

De eerste leercyclus heeft drie unieke beloningen: 5 XP voor bewust markeren als gelezen, 15 XP voor een eerste geslaagde quiz en 20 XP voor scenario plus reflectie. Meerdere pogingen blijven bewaard zonder dubbele beloning. Kennis, oefening en praktijkstatus staan apart.

## Opslag en backup

V1-opslag met Zod-validatie, laden vóór schrijven en expliciete loading/ready/session/blocked-toestanden. Corrupte opslag blijft intact; tijdelijke sessie en herstel zijn expliciete keuzes. Een schrijffout behoudt nieuwe invoer in geheugen en toont geen valse melding dat die op schijf staat.

Export bevat een versie-envelop. Import heeft een 1 MB-limiet, schemavalidatie, preview en bevestigde vervanging. Ongeldige bestanden of schrijffouten laten bestaande gegevens staan. Onbekende content-ID's bij ondersteunde eventtypes worden bewaard, zonder extra XP. Wijzigingen uit een ander tabblad worden vóór een write opgemerkt en niet blind overschreven.

## Uitgevoerde commando's

- `npm run check`: contentvalidatie, TypeScript strict, ESLint en 13 geslaagde domein-/opslagtests.
- `npm run build`: geslaagde productie-export zonder secrets. Next.js genereert de bekende routes statisch.
- `npm start`: lokale Node-previewserver met correcte MIME-types en eigen 404-afhandeling.
- `npm ls eslint --all`: consistente dependencyboom met direct gepinde TypeScript-, React Hooks- en Next-plugins; geen geforceerde peer-conflicten.
- `python3 scripts/verify_packet.py`: controles van het oorspronkelijke voorbereidingspakket en lokale documentverwijzingen.

De build/testtool `tsx` gebruikt een lokale IPC-verbinding. Waar die door de sandbox geblokkeerd werd, zijn de controles met de normale escalatie buiten de sandbox herhaald.

## Browsercontrole

Playwright was de fallback, omdat de ingebouwde browserhost in deze sessie niet beschikbaar was. Getest op de productie-export via `http://127.0.0.1:3017`.

| Scenario | Waargenomen resultaat |
|---|---|
| Vandaag → context kiezen → Q01 | Les en context bereikbaar; geen zakelijke resultaten verzonnen |
| Theorie vóór quiz | Acht theorieonderdelen; geen zichtbare antwoordverklaringen vóór indienen |
| Lezen + quiz | 3/3, feedback bij drie vragen en totaal 20 XP |
| Scenario → reflectie → afronden | Keuzes en uitleg werken; na afloop totaal 40 unieke XP |
| Pagina opnieuw laden | Resultaten en twee reflecties behouden |
| Export downloaden → lege testcontext → import | Preview verandert niets; na bevestiging dezelfde vier events, twee notities en 40 XP |
| Ongeldige import | Afwijzing; bestaande vier events en 40 XP intact |
| Synthetische quota-/schrijffout | Invoer in geheugen behouden, sessiewaarschuwing zichtbaar, oorspronkelijke opslag intact |
| Synthetisch corrupte opslag | Herstelopties zichtbaar; corrupte bron niet overschreven |
| Skiplink en quiz met toetsenbord | Tab/Enter bereikt main; radiogroepen en indienen leveren 3/3, totaal blijft 40 XP |
| Mobiel menu | Openen, navigeren en sluiten werkt |
| Drie onbekende inhoudsroutes | HTTP 404 met Nederlandstalige herstelpagina |
| HTML-achtige tekst in reflectie | Herlaadt als tekst; geen geïnjecteerd img-element |

Zeven representatieve routes zijn op 360px, 768px en 1440px gecontroleerd: 21 combinaties, allemaal HTTP 200 zonder paginabrede horizontale overflow. Een gevonden mobiele breedtefout bij de bestandsinvoer en te smalle academytekst zijn gecorrigeerd. Desktop en mobiele screenshots zijn visueel bekeken. Op geldige routes geen consolefouten; op de bewust ongeldige routes zijn de verwachte 404-netwerkmeldingen gezien.

## Grenzen en volgende stap

Geen volledige toegankelijkheidsaudit of multi-browsercertificering. Geen volledig offline gecachte app, cloudsync, account of AI. Alleen Q01 en één scenario zijn gepubliceerd. De eerste MVP is geen volledige 52-wekenopleiding.

MP02 voegt de volledige contentregistry, herhaalplanning, skill tree en venturelog toe. De huidige opslag werkt al voor de eerste lescyclus; uitbreidingen moeten het v1-contract bewaren of expliciet migreren. Gebruik eerst Q01 en de praktijkactie voordat je nieuwe platformfuncties prioriteit geeft.
