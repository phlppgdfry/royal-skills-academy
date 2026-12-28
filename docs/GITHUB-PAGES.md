# GitHub Pages en je voortgang

Dezelfde app kan lokaal en op GitHub Pages draaien. De websitebestanden zijn publiek; je ingevulde notities, bewijsstukken en resultaten blijven in browseropslag. GitHub Pages biedt statische hosting, geen persoonlijke voortgangsdatabase.

Gecontroleerd publicatieadres: <https://phlppgdfry.github.io/royal-skills-academy/>. De publicatie is geslaagd; de werkelijke livecontrole staat in [MP11-verificatie](MP11-VERIFICATION.md).

## Wat wordt bijgehouden?

- Bewust bewaarde voortgang blijft na navigatie en herladen beschikbaar in hetzelfde browserprofiel op hetzelfde webadres.
- Een normale website-update behoudt de bestaande opslag zolang origin en opslagsleutel gelijk blijven. Een toekomstige schemawijziging vraagt nog steeds migratiecontrole.
- Andere apparaten en browsers krijgen geen automatische kopie. Verplaats voortgang met JSON-backup en import (vanaf 0.11.4 inclusief automatische concepten); import vervangt de bestaande gegevens na preview en bevestiging.
- Wissen van sitegegevens, privémodus of browserbeleid kan gegevens verwijderen. Browseropslag is niet versleuteld en is geen gegarandeerde backup.
- Alle projecten onder `https://phlppgdfry.github.io` delen dezelfde origin. Een ander mappad is geen scheiding van opslag of vertrouwen. De sleutel `royal-skills.progress.v1` blijft gelijk om bestaande backups compatibel te houden. Host geen onbetrouwbare scripts op dezelfde origin.

Download vóór de overstap vanuit **de lokale app → Instellingen → Download mijn backup**. Open daarna **Instellingen op het publieke adres**, kies het JSON-bestand, controleer de aantallen en bevestig het vervangen. Controleer je voortgang na herladen. Een portfolio-Markdown of de broncode-ZIP is geen voortgangsbackup. Upload persoonlijke backups nooit naar de repository.

## Publicatie en onderhoud

De repository bevat een handmatige workflow: `.github/workflows/pages.yml`. Deze controleert content, TypeScript, lint, de tests en het dossier, bouwt met het projectpad uit de Pages-instellingen en controleert alle lokale HTML-links en assets. Alleen `out/` wordt als website gepubliceerd. Geen dependencies, Git-map, omgevingsbestanden of privémap. Het broncodepakket volgt de bestaande uitsluitingen.

Selecteer in de repository bij **Settings → Pages → Source: GitHub Actions**. Start vervolgens bij **Actions → Publish Academy to GitHub Pages → Run workflow** de gewenste versie op `main`. Een push publiceert niet automatisch. Controleer na iedere publicatie Vandaag, een les, Instellingen, de drie downloads, een onbekend adres en backup/herstel op de echte URL. Publiceer nooit een backup als testfixture.

Lokaal dezelfde projectpaden controleren:

```sh
NEXT_PUBLIC_BASE_PATH=/royal-skills-academy npm run build
NEXT_PUBLIC_BASE_PATH=/royal-skills-academy npm run verify:export
NEXT_PUBLIC_BASE_PATH=/royal-skills-academy PORT=3018 npm start
```

Open dan `http://127.0.0.1:3018/royal-skills-academy/`. De prefix is een buildinstelling. Voor de normale lokale app opnieuw `npm run build` en `npm start` zonder prefix gebruiken. Dat verandert geen bestaande browsergegevens op poort 3017.

## Privacy en rechten

De app verstuurt geen leerinvoer naar een backend en gebruikt geen analytics, AI, accounts of cloudsync. Hosting levert wel gewone webverzoeken op: GitHub logt onder meer het IP-adres voor beveiliging. Zie [GitHub Pages-documentatie](https://docs.github.com/en/pages/getting-started-with-github-pages/what-is-github-pages#data-collection).

Publiek leesbare code en lesinhoud betekenen geen gekozen open-sourcelicentie. Er is geen nieuwe licentie toegekend; externe rechten blijven intact. Synchronisatie tussen apparaten is geen onderdeel van deze release en vraagt een aparte product- en privacykeuze.

Configuratiebronnen: [Next.js basePath](https://nextjs.org/docs/app/api-reference/config/next-config-js/basePath), [statische export](https://nextjs.org/docs/app/guides/static-exports) en [GitHub Pages-workflows](https://docs.github.com/en/pages/getting-started-with-github-pages/using-custom-workflows-with-github-pages).
