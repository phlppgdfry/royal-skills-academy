# MP02 — implementatie en verificatie

Datum: 5 december 2026. MP02 breidt de MP01-app uit; er zijn geen bulklessen, cloudaccounts of AI toegevoegd. Alle browserdata hieronder waren synthetisch en stonden in afzonderlijke browsercontexten.

## Gerealiseerd

- Centrale registratie van academies, modules, lessen, concepten, vragen, bronnen, scenario en missie. Eén gepubliceerde les; geplande inhoud telt niet als beschikbaar.
- Contentvalidator met verwijzingen, unieke IDs, antwoordopties, bestandspaden, publicatiecriteria, scenario-overgangen en detectie van cycli in aanbevolen voorwaarden.
- `/progress`: skill tree en lijstalternatief, afzonderlijke kennis/oefening/praktijkgegevens en quizhistoriek met inhoudsversie.
- `/review`: drie concepten, elk twee originele vraagvarianten, feedback en kalenderplanning.
- `/ventures`: focusventure, eigen hypothesen, onbekende baselinevelden, praktijkbewijs en weekreview. Eigen ventures zijn ook mogelijk.
- Vandaag kiest voorspelbaar tussen hervatten, openstaande herhaling, een beschikbare les en de weekmissie.
- Compatibele v1-events, idempotente beloningen en directe melding bij externe tabwijzigingen. Veilige laadkeuze in Instellingen.

## Checks en browseromgeving

`npm run check` controleert content, TypeScript, lint en 29 domein-/opslagtests. Daaronder vallen de oorspronkelijke MP01-tests, kalendergrenzen, idempotentie, backward compatibility, registryfouten en de herstelbare backupgrootte. `npm run build` levert een statische productie-export zonder secrets. Details over het schema en de limieten staan in [MP02-STORAGE.md](MP02-STORAGE.md).

Browser: Playwright, omdat de Browser-plugin/skill niet in deze sessie beschikbaar was. URL: `http://127.0.0.1:3017`. Onderzochte kernflow: Vandaag → Q01 → quiz → scenario → venture → bewijs → reload → voortgang → export/import.

| Controle | Bewijs |
|---|---|
| Pagina-identiteit | Titel en URL van de nieuwe routes passen bij de pagina |
| Geen lege pagina | Betekenisvolle koppen, navigatie, formulieren en voortgang aanwezig |
| Geen framework-overlay | Geen Next.js-errorportal aangetroffen |
| Console/runtime | Geen page errors tijdens de volledige leercyclus; consolecontrole zonder fouten |
| Visuele controle | Desktop- en mobiele screenshots bekeken; bestaande navy/papierstijl behouden |
| Interactie | Volledige leer-/bewijs-/backuproute uitgevoerd met waarneembare state-updates |

## Waargenomen resultaten

- Q01 lezen, quiz 3/3 en scenario afronden: de bestaande leercyclus blijft werken.
- Eén oefenbewijs en een weekreview toegevoegd: vijf events, één bewijsstuk, één venture en 100 unieke XP. Dit is testdata, geen gebruikersbeoordeling.
- Lege baselineomzet blijft `null`; geen verzonnen zakelijke uitkomsten.
- Na reload blijven venturehypothese, bewijs, quiz en scenario bewaard. Voortgang toont '0 echt · 1 oefening' bij het fictieve bewijs.
- Export gedownload, in lege context ingelezen: preview schrijft niets; na bevestiging is de voortgang semantisch identiek en XP niet verdubbeld.
- Twee werkelijke browserpagina's in dezelfde testcontext: tab B krijgt direct een waarschuwing na opslaan in A. B behoudt zijn formuliertekst; de tijdelijke versie overschrijft A niet. Via de interne herstelroute wordt na bevestiging de laatste A-versie geladen.
- Een fout herhaalantwoord toont eerst na indienen uitleg; de volgende datum is morgen. Na reload blijft die planning staan; XP verandert niet.
- Eigen venture maken toont meteen de bijbehorende bewijs- en reviewformulieren.
- Skiplink werkt met Tab/Enter. De skill tree, lijstknop en leslinks zijn via Tab bereikbaar.
- Zes routes op 360px, 768px en 1440px: achttien combinaties met HTTP 200 zonder horizontale pagina-overflow.

## Grenzen

Geen volledige toegankelijkheidsaudit, geen mobiele hardware- of multi-browsercertificering. Er zijn geen onafhankelijke zakelijke prestaties geverifieerd. De skill tree geeft aanbevelingen; hij sluit naslag niet af. Alleen de beschikbare Q01-inhoud en de bijbehorende concepten zijn interactief. MP03 moet de verdere salesopleiding nog schrijven.

Er is geen externe publicatie uitgevoerd. Browseropslag blijft onversleuteld, per origin en browserprofiel. Een export vóór herstel of apparaatwissel blijft nodig.
