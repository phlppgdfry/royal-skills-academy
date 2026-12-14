# MP09 — verificatie en browsercontrole

Afgerond 14 december 2026. Lokale statische productiepreview `http://127.0.0.1:3017`. Single-agent uitvoering. Browser plugin not available; gedeelde Playwright MCP gebruikt. Geen nieuwe dependency, AI-provider, account, deployment of echte financiële actie. De bestaande Next/React/Zod-API’s en eerder opgehaalde documentatie zijn hergebruikt.

## Uitgevoerde kernchecks

| Controle | Resultaat |
|---|---|
| `npm run check` | Contentvalidatie, TypeScript, lint en 97 tests geslaagd |
| `npm run build` | 158 statische pagina’s; 123 gepubliceerde lessen |
| NPV-referenties en handcontrole | Bestaande NPV-fixtures via gebruikte wrapper; 41,322314… handmatig gecontroleerd |
| Randgevallen | Nulrente, negatieve stromen, onbekende input, voet ≤ −100%, niet-eindige input en periodemix gecontroleerd |
| Browser-identiteit en inhoud | Juiste route/titel en betekenisvolle inhoud; geen framework-overlay gezien |
| Console/runtime | Geen relevante appfouten tijdens gecontroleerde interacties |
| Screenshots/responsiviteit | Desktop 1440×1000; 390/360/768px zonder horizontale paginaoverflow op diligence |
| Keyboard/DOM | Tab van bewijsverzoek naar ontbrekend gegeven; gecontroleerde diligence-IDs uniek |

## Werkelijke browserroutes

1. Oude MP08-synthetische backup via Instellingen gekozen, preview/checkbox en vervangingsknop gebruikt. Bestaande 66 events en 13 notities na MP09 ongewijzigd teruggevonden, inclusief Finance- en Leadership-versies.
2. Capital geselecteerd bij Reviewell. Leeg ready-blad geweigerd. Fictief Bronhaven toont basis-NPV 41,32, band -479,34 tot 388,43 en directe kas 1500 versus eigen grens 2000. Verbetering toont 133,88 en kas 2200.
3. Lege kasstroom blijft onbekend; nulrente geeft 200; negatieve stroom behoudt minteken. Voet -100% geeft onbekend, geen NaN/Infinity. Maandvoet versus jaarstromen kan niet als ready worden bewaard. `1,000` afgewezen. Geen stille overschrijving.
4. Investeervariant: kas 5000 en verbetering gekozen. Reservevariant: kas 2500 en reserve gekozen. Stopvariant: expliciete nul extra kas in uitvoeringsopties, proef-NPV -1000 en stopkeuze. Allemaal fictieve aannames, geen automatische aanbeveling.
5. Eerder volledig Leadership-besluit gekoppeld, allocatie ready bewaard en na reload keuze/koppeling hersteld. Memo-TXT gedownload en op keuze, afgewezen opties, kasstromen, onzekerheid, signalen en review gecontroleerd.
6. Diligencevoorbeeld ready bewaard en herladen. SOLRIO toont leeg eigen blad; Reviewell herstelt eerder werk. Venture-overdracht vult alleen de open observatie; geen missie automatisch ingediend.
7. Volledige backup gedownload en in een nieuwe browsercontext via de echte importflow teruggezet: voortgang JSON-identiek. Ook complete backup met Capital-lessen en examen gedownload.
8. C01/C04/C07/C10/C13/C16/C19/C22 gelezen en quiz/reload gecontroleerd. C01 eerst 0/3, daarna 3/3; vorige poging blijft. C24 verwijst naar Capital-examen.
9. Duinbrug: 10/10 kennis en vijf onderbouwde 2/4-zelfscores met verbeterde reactie bewaard. Tekst vergelijkt A/B/C/D, NPV, kas, uren, bewijs, afwijzingen en review. Reload herstelt praktijktekst; Queen toont geen Duinbrug-resultaat.

Een bron-ID S06 stond aanvankelijk in de app zonder appregisterrecord; vervangen door de gerichte S29–S31. S06 blijft conceptuele start in het voorbereidingsregister. Een JSX-tekstteken is vóór de geslaagde typecheck gecorrigeerd. Tijdelijke testscriptproblemen (niet-bewaarde runtimevariabele en te brede alertlocator) opgelost door bestaande synthetische context en een locator binnen main te gebruiken; dit waren geen appfouten.

## Evidence en grenzen

Screenshots buiten repo: `rsa-mp09-capital-desktop.png`, `rsa-mp09-scenarios.png`, `rsa-mp09-diligence-mobile.png` en `rsa-mp09-academy.png` onder `/Users/philippegodfroy/.playwright-mcp/`. Synthetische backups en memo onder `/private/tmp/rsa-mp09-*`.

Geen onafhankelijke financiële expertreview, echte investeringsproef, volledige WCAG/toetsenbordaudit of cross-browseronderzoek. Het lab kent alleen ingevoerde kasstromen en periode-einden, geen complete verplichtingen, belasting-/financieringsmodel of risicokalibratie. Zelfreview controleert de inhoud niet onafhankelijk. NPV/PV-band is een beperkte projectberekening, geen volledige bedrijfswaardering of zeker rendement. Zie [auteursreview](MP09-CONTENT-REVIEW.md), [modelcontract](MP09-STORAGE.md) en [originele voorbeelden](../examples/capital-allocation.md).
