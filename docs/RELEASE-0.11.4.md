# Releasecontrole — 0.11.4

28 december 2026. Scope: de twee gekozen verbeteringen, automatische conceptopslag en de inhoudelijke eindredactie. Geen accounts, cloudsync, AI of nieuwe academies toegevoegd. Leervorderingen in tests zijn synthetisch en geen persoonlijke resultaten.

## Reproduceerbare controles

| Controle | Uitkomst |
|---|---|
| `npm run check` | Contentvalidatie, corpuscontrole, TypeScript, lint en 134 tests geslaagd |
| `npm run review:content -- --write` | 156 lessen en 468 vragen afgedekt; per les vastgelegd in CONTENT-REVIEW-0.11.4.json |
| Antwoordcompatibiliteit tegen 0.11.3 | Alle 465 vraag-ID’s uit datafiles, optie-ID’s en correcte antwoord-ID’s gelijk; drie Q01-vragen in catalogus ongewijzigd |
| Productieaudit | `npm audit --omit=dev --audit-level=high`: 0 bekende kwetsbaarheden op controledatum |
| Bronbereikbaarheid | 23 openbare bron-URL’s gecontroleerd: 21 HTTP 200; SEC 403 en HBS 503 bij de eenvoudige HEAD-check; SEC opent via de webcontrole wel, HBS bleef onbevestigd. Dit bewijst geen verdwenen bron of inhoudelijke herbeoordeling |

## Werkelijke browserflows

Browser-plugin niet beschikbaar; gedeelde Playwright/Chromium gebruikt. Testorigin `http://127.0.0.1:3019/`, gescheiden van bestaande gebruikersopslag op 3017 en van de publieke origin.

| Route / handeling | Waargenomen resultaat |
|---|---|
| Q01: reflectie en uitsluitend derde quizkeuze invullen → herladen | Tekst en aangevinkte keuze hersteld; nul events, nul notities, nul XP |
| Nieuwe venture gedeeltelijk invullen → herladen | Naam/model hersteld; nog geen venture aangemaakt |
| Bestaande oefencontext: missie 1 → missie 2 → missie 1 → herladen | Eigen invoer per missie; tweede missie begon leeg; eerste invoer hersteld |
| Capstone: fase 1 en 2 gedeeltelijk invullen → terug → herladen | Tekst per fase bewaard, geen faseversie of score aangemaakt |
| Arena: één keuze → herladen | Tweede ronde hersteld; geen afgeronde arena of extra XP |
| Zes labs en begeleide reflectie: tekst invullen → herladen | Tekst op alle zeven routes hersteld; geen leerhandelingen toegekend |
| Examen: kennis indienen → onvolledige praktijktekst → nieuwe kennisretry → één late keuze → herladen | Retry bleef bewerkbaar; keuze en praktijktekst hersteld |
| Dezelfde kennisretry afmaken en indienen → herladen | Praktijkconcept bleef behouden; uitsluitend expliciete examenevents aanwezig |
| Scenario: voorbereiding, keuze en volgende stap → herladen | Exact dezelfde stap en voorbereiding hersteld; geen scenario-completed-event |

De nieuwe unit-/integratietests behandelen ook quota, tabconflict, corrupte JSON, prototypevelden, dubbele contexten, onjuiste waarde-vormen, herstelbare backups en geldige gedeeltelijke scenariopaden. Een eerste capstoneproef bereikte de bestaande verlaatbevestiging. Na controle van daadwerkelijk opgeslagen velden is fasewisseling zonder die onnodige bevestiging toegestaan; bij niet-bewaarde invoer blijft bescherming nodig.

## Productiebouw en publicatie

De productiebuild genereerde 221 Next-pagina’s. De projectexport bevat 222 HTML-bestanden inclusief dossier en 8.893 geldige lokale links/assets. De statische projectbuild is op `http://127.0.0.1:3018/royal-skills-academy/` gecontroleerd in een nieuwe geïsoleerde browsercontext: Vandaag, Instellingen, Q01 en Mastery op 360/768/1440px, juiste titels en inhoud, geen overflow/overlay, geen app-consolefouten of mislukte requests. De app schreef bij alleen bezoeken niets naar voortgang. Reflectie en late quizkeuze bleven na herladen behouden; echte backupdownload → preview zonder mutatie → bevestigde import → herladen leverde JSON-identieke progress op, inclusief concepten. Alleen concepten wissen liet de overige gegevens intact. Screenshots buiten de repo: `/private/tmp/rsa-0114-settings-desktop.png` en `rsa-0114-settings-mobile.png`. De handmatige [Pages-workflow](https://github.com/phlppgdfry/royal-skills-academy/actions/workflows/pages.yml) herhaalt de checks en publiceert uitsluitend `out/`. Het actuele openbare adres blijft <https://phlppgdfry.github.io/royal-skills-academy/>. De definitieve livecontrole wordt bij de oplevering apart gerapporteerd; de ontwikkelserver is geen bewijs voor een publieke deployment.

## Grenzen

Geen Safari-/Firefox-matrix, volledige WCAG-audit of onafhankelijke vakexpertaudit uitgevoerd. Browseropslag blijft per browserorigin, zonder versleuteling of automatische synchronisatie. De maximale herstelbackup is 1 MB inclusief concepten; bij onvoldoende ruimte blijft de verlaatwaarschuwing en moet niet-bewaarde invoer afzonderlijk gekopieerd worden. Oude backups zijn bruikbaar; backups met concepten vragen appversie 0.11.4 of nieuwer.

### Aanvullende herstelcontrole

Het hervatten van een tweede Leadership-werkblad bracht een herstelrandgeval aan het licht: inhoud die nog niet aan indieningscriteria voldoet werd te streng geweigerd bij herstel. De invoer bleef in de backup intact. Herstel gebruikt nu de veilige waarde-vorm plus versie-, venture- en werkbladidentiteit; onvolledige velden zijn toegestaan als concept. De bestaande strenge indieningsschema’s blijven onveranderd. Een extra regressietest bewaakt dit onderscheid.
