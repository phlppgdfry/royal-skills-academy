# Releasecontrole — 0.11.5

28 december 2026. Aanvullende afronding op 0.11.4: leesbaarheid, toegankelijke merknaam en browserdekking. Automatische concepten en de eindredactie van 156 lessen/468 vragen blijven behouden. Geen wijziging aan gegevensschema, scores, XP, leerinhoud of dependencies.

## Wijzigingen

Gedempte tekst gebruikt nu `#56636d`, statuslabels `#53604f`; de footer volgt dezelfde gedempte tekstkleur. De vorige kleine footertekst had op de lichte achtergrond ongeveer 3,55:1 contrast, statuslabels 4,27:1 en gedempte tekst in een notitieblok 4,24:1. De nieuwe kleuren verhelpen de gevonden contrastmeldingen in de acht gescande pagina’s. De zichtbare merknaam bevat nu een spatie vóór Academy, zodat de woordgrenzen overeenkomen met de toegankelijke naam.

## Werkelijke browsercontrole

Geïnstalleerde Playwright 1.65.2 gebruikt met Chromium 159.0.8154.6 en WebKit 27.2; axe-core 4.14.1. Geen browser of dependency toegevoegd. De tests gebruiken nieuwe geïsoleerde browsercontexten op `http://127.0.0.1:3017/`; ze openen geen bestaand gebruikersprofiel. Alle ingevulde tekst is synthetisch.

| Controle | Waargenomen resultaat |
|---|---|
| Vandaag, Instellingen, Q01 en Mastery op 360/768/1440px | Beide engines: twaalf route-/breedtecombinaties, HTTP 200, betekenisvolle inhoud, geen horizontale overflow |
| Acht axe-scans per engine | Vandaag, Instellingen, Q01, Mastery, Venturelogboek, Leadership Lab, Capstone en scenario Skeptical Buyer: geen gevonden overtredingen voor de gebruikte tags `wcag2a`, `wcag2aa`, `wcag21a`, `wcag21aa`, `wcag22aa` |
| Reflectie plus uitsluitend derde quizkeuze → herladen | Tekst en keuze hersteld |
| Onvolledige Leadership-review zonder besluitreferentie → herladen | Tekst hersteld zonder een ingediend werkblad te maken |
| Skiplink en mobiel menu met Enter | Focus gaat naar de hoofdinhoud; menustatus en navigatie naar Instellingen werken |
| Echte backupdownload → upload → preview → bevestiging → herladen | Preview muteert niets; herstelde JSON is identiek, inclusief concepten |
| Alleen concepten ingevoerd | Nul leer-events en nul opgeslagen reflectieresultaten; geen XP toegekend |
| Chromium-browsergezondheid | Geen console-/pageerrors tijdens de volledige flow |
| WebKit-browsergezondheid | Snelle automatische paginawissels veroorzaakten meldingen over afgebroken vooruitlaadverzoeken (`due to access control checks`, requeststatus `cancelled`). De afzonderlijk herhaalde echte mobiele menuroute en desktopresize hadden geen console-/pageerrors of mislukte requests. Alle herstel- en navigatieasserties slaagden |

Tijdelijke browserharness en ruwe rapporten staan buiten de repository: `/private/tmp/rsa-engine-qa.cjs`, `rsa-chromium-qa.json`, `rsa-webkit-qa.json`. Mobiele en desktopscreenshots: `/private/tmp/rsa-webkit-360.png` en `rsa-webkit-1440.png`. Dit zijn testgegevens, geen persoonlijke voortgang.

## Reproduceerbare releasechecks

| Exact commando / controle | Uitkomst |
|---|---|
| `npm run check` | Contentvalidatie, corpuscontrole 156/468, TypeScript, lint en alle 134 tests geslaagd |
| `npm run build` | 221 statische Next-pagina’s gebouwd |
| `npm run verify:export` | 222 HTML-bestanden inclusief dossier; 8.893 lokale links/assets geldig, rootprefix |
| `python3 scripts/verify_packet.py` | 273 Markdownbestanden en lokale links, elf masterprompts en interne referentiegevallen geldig |
| ZIP met Python `zipfile` | 438 bestanden, CRC-controle zonder fout, pakketversie 0.11.5; geen uitgesloten private/build/dependencymappen aangetroffen |
| `git diff --check` | Geen witruimtefouten |

De bestaande releaseketen gebruikt deze vier commando’s. De Pages-workflow herhaalt de checks en bouwt met het projectpad vóór publicatie. Het pakket bevat broncode, documentatie en het bijgewerkte dossier; gegenereerde appbuilds, gebruikersbackups en lokale browserrapporten blijven buiten de ZIP.

## Grenzen

Axe-scans zijn automatische steekproeven, geen volledige WCAG-conformiteitsverklaring. Handmatige controle met een screenreader en branded Safari is niet uitgevoerd. Playwright-WebKit is een aparte testbrowser. Firefox 1572 startte ondanks een afzonderlijk vers profiel niet: `Could not find profile folder`. Firefox is daarom niet als geslaagd gemarkeerd. Bronbereikbaarheid en overige productgrenzen blijven in [bekende grenzen](KNOWN-ISSUES.md) staan. Opslag blijft lokaal in het browserprofiel, zonder account of automatische synchronisatie; AI is niet aangesloten.
