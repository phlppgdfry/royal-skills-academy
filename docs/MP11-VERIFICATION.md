# MP11 — verificatie en lokale release

17 december 2026. Royal Skills Academy 0.11.2 (bijgewerkt 20 december), lokale productiepreview **http://127.0.0.1:3017**. Browser plugin not available; gedeelde Playwright MCP gebruikt. Geen nieuwe dependencies, betaalde diensten of externe publicatie.

## Gebouwd

33 integratie-/capstonelessen met 99 lesvragen en elf missies, zeven geïntegreerde cases, drie arena-ronden, 35 naslagbegrippen, examenoverzicht, vier capstonefasen, portfolio-preview/export en lokale zoekfunctie. Dezelfde registratie telt totaal 156 lessen, 468 lesvragen, 52 missies, zeven academy-examens en veertien scenario’s. Zie [inhoudsreview](MP11-CONTENT-REVIEW.md).

## Uitgevoerde checks

| Controle | Werkelijk resultaat |
|---|---|
| `npm run check` | Contentvalidatie, TypeScript, lint en 124 tests geslaagd; 104 bestaande plus twintig MP11-regressietests |
| `npm run build` | 221 statische HTML-pagina’s; geen build- of typefouten |
| `npm audit --omit=dev --json` | Nul bekende productieafhankelijkheidskwetsbaarheden op controledatum |
| `python3 scripts/verify_packet.py` | Alle lokale Markdownverwijzingen, elf masterprompts, jaarplan en referentiegevallen geldig |
| ZIP | Intact archief met alle bronbestanden, elf MP’s en 33 nieuwe lessen; geen Git, dependencies, buildoutput of privémap |
| Lokale links | Alle statische HTML-bestanden inclusief downloadbaar dossier en interne links/ankers gecontroleerd, nul ontbrekend |
| Inhoud | Exacte 33 lesbriefstitels/weken, 99 vragen, elf missies en alle les-/bronverwijzingen gevalideerd; minimale 500-woordenregel behouden |
| Arena | Alle acht volledige paden op rekenregels getest; verkeerde rondekeuzes en onvolledige records geweigerd |
| Capstonerubric | Vier volledige fasen, minimaal 18/24 en geen nulcriterium; gedocumenteerde stop kan slagen; dubbele rubric-ID’s geweigerd |
| Desktop smoke | Vijftien routes: betekenisvolle titel/inhoud, HTTP 200, geen frameworkoverlay, console- of pageerrors |
| Responsief | Acht routes elk op 360/768/1440px: geen paginabrede overflow; ook gevuld capstoneformulier op 360px gecontroleerd |
| Oude backup | Synthetische MP10-backup via echte bestandsimport: 96 events/23 notities; alle oorspronkelijke events en teksten behouden na MP11-gebruik |
| Capstoneflow | Vier fasen ingevuld, bron/aannames bewaard, zes onderbouwde 3/4-scores en stopbesluit; reload toont 4/4 en 18/24 |
| Arenaflow | Observeren → beperkte proef → reserve, tweemaal bewaard; beide pogingen na reload aanwezig, XP onveranderd |
| Offline | Reeds geladen arena zonder netwerk afgerond en bewaard; volledige offline website niet geclaimd |
| Backupherstel | UI-download van volledige MP11-backup en import in nieuwe context: 102 events/29 notities hersteld |
| Importfouten | Corrupte JSON, toekomstige versie en bestand boven 1 MB afgewezen; bestaande opslag bleef bytegelijk |
| Opslagfout | QuotaException: arena blijft in tijdelijke sessie; banner en bewaarmelding noemen export vóór sluiten, geen valse persistente bewaarmelding |
| Portfolio | Privéteksten standaard afwezig; bewuste opt-in toont eigen capstone/evidence/memo’s; echte Markdown-download uitgevoerd |
| Portfolio kernlogica | Default privacy, gequote/ontwapende HTML en zelfreviewlabels getest; download gebruikt exacte getoonde preview |
| Zoek/naslag | Domeinfilter + zoekterm, lokale casezoekopdracht en lege-resultaatstatus daadwerkelijk bediend |
| Cases | Eigen fictief memo bewaard en na reload gelijk hersteld |
| Examenoverzicht | Twee extra Capital-kennispogingen; laatste 4/10, praktijk nog geen zelfreview en eerdere resultaten afzonderlijk zichtbaar; elf gerichte oefenlinks |
| Toetsenbord | Eerste Tab bereikt inhoudssprong; Enter focust main; mobiele navigatie opent/sluit; capstonescore Tab naar bijbehorende onderbouwing |
| Onbekende route | HTTP 404 met eigen leesbare foutpagina |
| Bronbereikbaarheid | Openbare links onderzocht; SEC blokkeert eenvoudige HTTP-client maar opent via webtool; oude SBA-host vervangen door geopende officiële landingspagina |

## Bewijs en grenzen

Synthetische browserdata en screenshots staan buiten de repository, onder `/private/tmp`: `rsa-mp11-complete-backup.json`, `rsa-mp11-portfolio.md`, `rsa-mp11-desktop.png`, `rsa-mp11-mobile.png`, `rsa-mp11-capstone.png` en `rsa-mp11-capstone-mobile.png`. Tests gebruiken geen echte klant- of bedrijfsresultaten. De bestaande persoonlijke browseropslag is niet aangepast: QA gebruikte geïsoleerde contexten.

Tijdens de eerste controle zijn twee lintfouten en een verkeerde testaanname over tijdelijke sessieopslag gecorrigeerd. Browserproeven hadden enkele testlocator-/verwachtingsfouten (meerdere zoekmatches, dubbele linknaam, framework-routeannouncer); de gerichte controles zijn daarna opnieuw geslaagd. Deze fouten zijn niet als geslaagde gebruikersflows meegeteld. De Playwright-runtime ondersteunt geen dynamische Node-import; legacy-import en downloads zijn daarom via de echte interface uitgevoerd.

Geen onafhankelijke review van iedere les, volledige WCAG-audit, screenreadertest, Safari/Firefox-controle of echte bedrijfspraktijk uitgevoerd. AI blijft optioneel en niet gebouwd. Bekende opslag-, zelfreview-, licentie- en publicatiegrenzen staan in [KNOWN-ISSUES.md](KNOWN-ISSUES.md). Een complete inhoudsroute bewijst niet dat een gebruiker haar heeft afgerond.

## Eindafwerking 0.11.1 — aanvullende controle

De extra review vond en herstelde drie gebruikersproblemen: de capstone bleef afgerond na wijziging van een eerdere fase; open werk kon via links/fasewisseling/reset verdwijnen; een kennisherkansing liet de afzonderlijke praktijkzelfreview in het examenoverzicht oningevuld lijken. De 99 nieuwe quizverklaringen zijn bovendien herschreven met concrete redenering en uitleg van de afleiders. IDs, correcte opties, drempels en XP zijn behouden.

| Controle | Resultaat |
|---|---|
| `npm run check` | Contentvalidatie, TypeScript, lint en 121 tests geslaagd |
| Capstone | Import bestaande MP11-backup; wijzig fase 1; score 18/24 blijft behouden maar afronding vraagt herbevestiging; na opnieuw bewaren fase 4 weer geldig |
| Chronologie en herstel | Eventvolgorde blijft bepalend bij anders geordende notities; overschrijven van een snapshot en ontbrekende herstelnotitie worden geweigerd |
| Open invoer | Annuleren bij capstonefasewisseling, volgen van een link, arena-reset, scenario-navigatie en lesreflectie houdt invoer op de pagina; na bewaren kan navigatie door |
| Nieuwe gebruiker, 360px | Q01 gelezen, quiz 3/3, twee volledige scenariopogingen met zelfreview, reflectie bewaren en herladen; samen 40 XP; geen overflow of pageerrors |
| Tijdelijke sessie | QuotaException; arena in sessie bewaard; echt browser-beforeunload-dialoog bij sluiten; annuleren houdt tabblad en werk beschikbaar |
| Examenoverzicht | Eerder geslaagde praktijkzelfreview blijft zichtbaar na nieuwe Capital-kennispoging met 4/10; kennis en praktijk afzonderlijk |
| Backup | 105 events en 32 notities geïmporteerd; na één kennisretry opnieuw geëxporteerd; tweede import/download geeft JSON-identieke progress |
| Laatste schermcontrole | Vijf gewijzigde routes op elk 360/768/1440px: geen paginaoverflow, geen frameworkoverlay; geen pageerrors |
| Quizfeedback | Drie vragen in de werkelijke eerste integratieles beantwoord; concrete verklaringen zichtbaar in plaats van generieke feedback |

Aanvullende screenshots buiten de repo: `/private/tmp/rsa-final-capstone-desktop.png`, `rsa-final-capstone-mobile.png`, `rsa-final-first-cycle-mobile.png` en `rsa-final-quiz-feedback.png`. Een eerste mobiele guardtest probeerde een link in een gesloten menu te bedienen; na correct openen van het menu is dezelfde gebruikersroute geslaagd. Browserhistorie en overige werkbladen vragen nog bewust bewaren; er is geen automatische conceptopslag toegevoegd. De eerdere onderzoeks-, zelfreview-, browser- en publicatiegrenzen blijven gelden.

## Hervatting 0.11.2 — 19 december 2026

Vandaag gebruikt nu de leercontext van de werkelijke actie. Een King-examen toont King; verschuldigde herhaling toont gezamenlijke voortgang; een afgeronde capstonezelfreview van de geselecteerde venture leidt naar portfolio. Niet-lesacties tonen geen vinkjes van Q01. Domeinpraktijkcijfers tellen alleen eigen missies; gezamenlijke herhaling telt alle 52. Een leerpad zonder gekoppelde scenario’s wordt als zodanig benoemd. De bestaande visuele rang volgt het level; er zijn geen XP of kwalificaties toegevoegd.

| Controle | Uitkomst |
|---|---|
| `npm run check` | Contentvalidatie, TypeScript, lint en 124 tests geslaagd |
| Volledige fictieve curriculumtest | 156 lesquizzen, veertien scenario’s, 52 oefenmissies, zeven examens en capstone; volgende actie portfolio, per actieve venture; wijziging na verdediging leidt weer naar herbevestiging |
| Vandaag in browser | Verse gebruiker → Q01; volledige synthetische route → portfolio; open King-examen → King; verschuldigde concepten → herhaling met gezamenlijk leerpad |
| Voortgang in browser | Praktijkzelfreview blijft zichtbaar bij Capital na kennisherkansing |
| Responsief | Vandaag op 360/768/1440px zonder overflow of frameworkoverlay; geen console- of pageerrors |
| Portfolio | Echte volgende-actielink geopend en privacyarme preview gemaakt; fictieve venturenaam standaard afwezig |

Synthetische gegevens zijn in geïsoleerde browsercontexten via backupimport geladen. De 6000 test-XP, level 61 en 52 oefenmissies zijn geen persoonlijke leerresultaten. Screenshot buiten de repo: `/private/tmp/rsa-followup-today-mobile.png`. Er is geen nieuwe cursusfase, AI-provider, betaalde dienst of externe publicatie gestart.

## Hostingafwerking 0.11.3 — 20 december 2026

De gebruiker heeft GitHub Pages-publicatie onder het bestaande account expliciet opgedragen. Browser-plugin ontbreekt; de gedeelde Playwright is gebruikt. Flow: les markeren → herladen → backup downloaden → importpreview zonder mutatie → bevestigen → identieke v1-data. Alleen synthetische testgegevens gebruikt op poort 3018; gebruikersvoortgang op poort 3017 is niet gewijzigd.

| Controle | Uitkomst |
|---|---|
| `npm run check` | Contentvalidatie, TypeScript, lint en alle 124 tests geslaagd |
| `NEXT_PUBLIC_BASE_PATH=/royal-skills-academy npm run build` | 221 Next-pagina’s gegenereerd |
| `NEXT_PUBLIC_BASE_PATH=/royal-skills-academy npm run verify:export` | 222 HTML-bestanden inclusief download-dossier; 8.730 lokale links/assets geldig |
| `python3 scripts/verify_packet.py` | Dossierlinks, 11 MPs, 52 weken en referentiegevallen geldig |
| Bewaren na herladen | Gelezen les blijft gemarkeerd; één `lesson-read`-event, 5 XP |
| Backup/import | Echte download opnieuw geüpload; preview wijzigt niets; progress na bevestiging JSON-identiek |
| Projectnavigatie/downloads | Link naar Mastery blijft onder projectpad; ZIP, dossier en verificatieverslag HTTP 200 |
| Responsief | Instellingen op 360/768/1440px: juiste titel, inhoud, geen horizontale overflow of frameworkoverlay; geen pageerrors/consolefouten |
| Publicatiebestanden | Geen credentialpatronen in de bron gevonden; geen getrackte backups, private map of env-bestanden |

Screenshots buiten de repo: `/private/tmp/rsa-settings-360.png`, `rsa-settings-768.png` en `rsa-settings-1440.png`. Een browserassertie gebruikte aanvankelijk de verkorte knopnaam Gelezen; met de werkelijke naam Als gelezen gemarkeerd is herladen bevestigd. Remote Playwright ondersteunt geen download.path(); het downloadstream is rechtstreeks als upload gebruikt. De eerste build werd door sandbox-IPC geweigerd; dezelfde build buiten de sandbox is geslaagd.

Publicatiestatus: [repository](https://github.com/phlppgdfry/royal-skills-academy) en [website](https://phlppgdfry.github.io/royal-skills-academy/) gepubliceerd. [Eerste workflow](https://github.com/phlppgdfry/royal-skills-academy/actions/runs/50649011490) heeft build en deployment succesvol afgerond voor commit 1490ee9. Alleen Chromium getest; opslag blijft browsergebonden en AI blijft niet aangesloten.

### Werkelijke GitHub Pages-controle

| Controle | Uitkomst |
|---|---|
| Publieke origin | `https://phlppgdfry.github.io/royal-skills-academy/` |
| Vandaag, Instellingen, Mastery en Q01 | Alle vier routes HTTP 200 op 360/768/1440px; juiste titels en betekenisvolle inhoud; geen overflow of frameworkoverlay |
| Bewaren op publieke origin | Q01 gemarkeerd; na herladen blijft de gelezen-status met één event behouden |
| Publiek backup/herstel | Echte JSON-download opnieuw geüpload; preview zonder mutatie; bevestiging en herladen geven JSON-identieke progress |
| Drie publieke downloads | ZIP, dossier en verificatieverslag HTTP 200 met niet-lege inhoud |
| Onbekend adres | HTTP 404 met eigen Royal Skills Academy-pagina |
| Browsergezondheid | Geen app-consolefouten, pageerrors of mislukte requests tijdens de kernflow |
| Audit | `npm audit --omit=dev --audit-level=high`: 0 bekende kwetsbaarheden |

Dit zijn synthetische browserproeven, geen eigen leerresultaten. De echte gebruikersbackup op poort 3017 is niet geopend, gedownload of naar de website verplaatst. De gebruiker moet die eigen overdracht eenmaal uitvoeren. Geen Safari/Firefox-, volledige WCAG- of onafhankelijke cursusreview uitgevoerd.

## Automatische concepten en eindredactie — 0.11.4, 28 december 2026

De twee gekozen verbeteringen zijn gerealiseerd. Alle 156 lessen en 468 vragen vallen onder de [corpuscontrole](CONTENT-REVIEW-0.11.4.md); 257 verklaringen en 66 lesgebonden valkuilen zijn aangescherpt. Automatische concepten blijven apart van resultaten en XP, inclusief herstelbare JSON-backup. 134 tests slagen. De statische projectbuild heeft 221 Next-pagina’s en 8.893 geldige lokale links/assets. Werkelijke browserflows, screenshots en beperkingen staan in [de releasecontrole](RELEASE-0.11.4.md) en [het opslagcontract](DRAFTS-0.11.4.md).

## Leesbaarheid en browsercontrole — 0.11.5, 28 december 2026

Kleine teksten en statuslabels zijn beter leesbaar; de merknaam heeft correcte woordgrenzen. Chromium en WebKit controleren responsieve kernroutes, toetsenbordbediening, automatische concepten en echte backup/import zonder XP. Acht pagina’s per engine hebben geen gevonden axe-overtredingen binnen de gebruikte regels. Firefox kon niet worden gestart; geen volledige Safari-, screenreader- of WCAG-audit geclaimd. Exacte controles en grenzen staan in [de releasecontrole 0.11.5](RELEASE-0.11.5.md).
