# Royal Skills Academy — MP01–MP11

Uitvoerbare opdrachten; voer één MP tegelijk uit in de repository. Lees eerst AGENTS.md en PROGRESS.md. Dit bestand bundelt de afzonderlijke prompts.

# MP01 — Foundation en eerste werkende leercyclus

## Opdracht

Bouw de eerste bruikbare versie van Royal Skills Academy in deze repository. Het concrete resultaat is een Nederlandstalige leerwebsite waarop één gebruiker vandaag Q01 kan volgen, een vraag kan beantwoorden, een scenario kan oefenen, reflectie kan bewaren en voortgang kan exporteren. Voer de implementatie uit; lever niet alleen een nieuw plan.

## Lees eerst

`AGENTS.md`, `README.md`, `PROGRESS.md`, `docs/PRODUCT.md`, `docs/ARCHITECTURE.md`, `docs/DESIGN.md`, `docs/DATA-CONTRACTS.md`, `docs/ASSESSMENT.md`, `docs/QA.md`, `curriculum/queen-q01.md`. Inspecteer bestaande bestanden en git-status. Bewaar dit voorbereidingspakket.

## Scope en keuzes

Next.js App Router, TypeScript strict, Tailwind en vertrouwde lokale Markdown met expliciete interactieve componenten. Controleer actuele frameworkdocumentatie volgens AGENTS.md en leg een stabiele compatibele versiecombinatie vast. Geen login, database, externe analytics, AI-provider of betaalde dienst. Maak één app in de repositoryroot; geen geneste tweede app. Introduceer alleen noodzakelijke dependencies.

## Bouw

1. Maak projectconfig, lockfile, scripts en een leesbare ontwikkelhandleiding. De production build moet zonder secrets slagen.
2. Bouw navigatie en routes uit DESIGN.md voor MP01: Vandaag, academies, academy-detail, les, scenario, instellingen en bronnen. Een onbekende ID levert een begrijpelijke 404.
3. Geef alle zeven academies een korte eigen beschrijving en eerlijke status. Slechts Q01 is aanvankelijk beschikbaar; de overige inhoud blijft gepland. Toon geen fictieve gebruikers, omzet of beheersingsscores.
4. Neem de bestaande Q01-inhoud over als gepubliceerde runtimecontent met stabiel ID `queen-q01`. Laat antwoordverklaringen pas na indienen zien. Verwerk de drie quizvragen met hun afleiders en uitleg.
5. Maak het sceptische-zaakvoerderscenario als keuzeoefening: minimaal twee stappen, elke keuze met betekenisvolle feedback, bruikbare eindreflectie en opnieuw oefenen. Label het als scenario, niet als AI.
6. Implementeer de minimale v1-voortgang uit DATA-CONTRACTS.md: read-event, quizpoging, scenarioafronding en reflectie. Bewaar data na herladen. Geef XP volgens het centrale contract; een herhaling mag niet dubbel tellen.
7. Voeg export en gevalideerde vervangingsimport toe. Eerst preview en bevestiging; een fout bestand laat bestaande data intact. Geen complexe merge nodig.
8. Maak een loading/ready/error-toestand voor opslag. Lees na mount vóór de eerste write; voorkom hydrationproblemen en het overschrijven van opgeslagen data door lege state.
9. Bouw rustig navy/papier/goud design, mobiele navigatie, zichtbare focus, labels en semantische pagina's. Geen decoratieve dashboarddrukte.
10. Voeg een bronnenpagina toe die herkomst, eigen uitbreiding en de beperking van het model uitlegt. Geen externe cursusaccreditatie suggereren.

## Acceptatiecriteria

- Een nieuwe gebruiker kan vanaf Vandaag zelfstandig Q01 vinden en de hele lescyclus afronden.
- Quizscore heeft een noemer; een drie-vragenquiz vereist 3/3 om de 80%-regel te halen.
- Lezen, quiz en oefening worden apart getoond. Opnieuw klikken verhoogt XP niet.
- Herladen bewaart voortgang en reflectie; corruptie of geblokkeerde opslag geeft uitleg.
- Export → import in een lege testcontext behoudt resultaten en unieke XP.
- Onbeschikbare academies bevatten geen dode knoppen naar lege lessen.
- De kernflow werkt op 360px en desktop, en met toetsenbord.
- Geen secrets of privégegevens aanwezig; app draait zonder cloudconfiguratie.

## Verificatie en oplevering

Voer typecheck, lint, contentvalidatie, relevante opslag/scoretests en production build uit. Verifieer de volledige Q01-flow met browsertooling en een echte reload. Test ongeldige import en één storagefout. Leg werkelijke resultaten vast; indien browsertooling ontbreekt, meld dat expliciet.

Werk PROGRESS.md en CHANGELOG.md bij. Voeg een handoff toe met routes, startcommando, gepubliceerde inhoud en bekende beperkingen. Start MP02 niet automatisch. Geef één concrete instructie waarmee de gebruiker zijn eerste leersessie begint.


---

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


---

# MP03 — Queen Academy: Sales Mastery

## Opdracht

Maak Queen tot een complete eerste Academy met twaalf originele lessen, vier praktijkmissies en een salesexamen. Het doel is beter koperonderzoek, eerlijker aanbiedingen en passende vervolgafspraken; geen druktechnieken of inkomensbeloften.

## Lees en controleer

MP01–MP02 zijn afhankelijkheden. Lees AGENTS.md, PROGRESS.md, `curriculum/weeks.json` weken 1–4, de bestaande Q01, CONTENT-GUIDE.md, ASSESSMENT.md, SIMULATIONS.md, VENTURES.md en SOURCES.md. Onderzoek onderwerpen gericht via primaire bronnen waar mogelijk. S04 is een startpunt, geen toestemming om een externe cursus of quiz over te nemen.

## Inhoud

Gebruik de twaalf lesbriefs uit het weekplan. Behoud Q01 en zijn ID. Werk de andere lessen uit met concrete doelen, originele uitleg, doorgerekende of beargumenteerde voorbeelden, foutpatronen, drie quizvragen met uitleg, oefening, praktijkactie en herhaalkaartjes.

Vier modules: (1) kopercontext en luisteren, (2) probleem/impact/kwalificatie, (3) aanbod/bezwaren/onderhandelen, (4) besluit/opvolging/relatie. Geef elke module een eigen case. Behandel ook wanneer niet verkopen verstandig is en hoe je een afwijzing respecteert.

## Bouwtaken

1. Publiceer `queen-q01` t/m `queen-q12` via dezelfde contentengine. Koppel weekplanning expliciet; geen scorelogica in lesbestanden.
2. Maak 36 lesvragen met geloofwaardige afleiders. Laat feedback de denkfout uitleggen, niet alleen goed/fout tonen.
3. Maak vier missies met invoervelden, bewijsrubric en real/oefening-label. Richtdoelen voor echte gesprekken zijn aanpasbaar en tellen niet als werkelijk gevoerde gesprekken.
4. Maak minimaal vier scenario's: sceptische koper, impact nog onbekend, prijsbezwaar en respectvolle afwijzing/opvolging. Het MP10-doel van veertien scenario's mag deze hergebruiken.
5. Maak werkbladen voor discovery, kwalificatie, aanbod en gespreksreview. Sluit aan bij bestaande templates; duplicatie vermijden.
6. Voeg een praktijkexamen toe: tien nieuwe kennisvragen plus een onbekende gesprekscase met salesrubric. Houd kennis en praktijk afzonderlijk zichtbaar.
7. Laat Today, progress, herhaling en weekmissie de nieuwe inhoud vanzelf ontdekken. Academytotalen komen uit de registry.
8. Zorg dat het volledige salespad ook werkt zonder actuele klanttoegang: oefencase mogelijk, marktvalidatie eerlijk open.

## Acceptatiecriteria

- Twaalf complete gepubliceerde lessen, 36 lesvragen, vier weekmissies, vier scenario's en één examen; draft telt niet mee.
- Elk voorbeeld noemt fictieve gegevens of een concrete bron. Geen zakelijke claims over Reviewell zonder gebruikersinput.
- Vragen en cases toetsen beslissingen, niet alleen definities of memoriseren van één methode.
- Een hoge score vereist relevante context en bewijs; veel woorden of een agressieve close leveren geen automatische bonus op.
- Echte praktijk en oefening blijven onderscheidbaar. Een mislukte verkoop kan een goed reflectieverslag opleveren.
- Nieuwe inhoud gebruikt bestaande opslag en dezelfde unieke XP-beloningen.

## Verificatie

Controleer contentvalidator, gepubliceerde dekking en bronnen. Doorloop een les uit elke module plus het examen in de browser. Test een lage score, retry en hervatten na reload. Laat de vaste projectchecks slagen en controleer export/import met Queen-resultaten.

Leg redactionele beperkingen eerlijk vast. Als inhoud niet klaar is, hervat deze MP in volgende sessies tot de criteria gehaald zijn; geen titelkaarten als vervanging. Werk PROGRESS.md bij en geef gebruiker één concrete praktijkmissie om deze week uit te voeren. Start een gebruiksperiode vóór nieuwe platformuitbreiding.


---

# MP04 — King Academy en Marketing Lab

## Opdracht

Bouw een complete marketingopleiding die doelgroep, boodschap, distributie en meting verbindt. Lever twaalf originele lessen, vier missies, een examen en een eenvoudig Marketing Lab op de bestaande leerengine.

## Context

MP03 is gereed; beoordeel de eerste gebruiksreview vóór uitbreiding. Lees AGENTS.md, PROGRESS.md, PRODUCT.md, DATA-CONTRACTS.md, CONTENT-GUIDE.md, ASSESSMENT.md en weken 5–8 in het jaarplan. Hergebruik bestaande componenten. Zoek voor actuele platformregels officiële documentatie; voor algemeen consumentengedrag passende bronnen. Laat onbevestigde tactieken als hypothese zien.

## Inhoud en taken

1. Werk de twaalf lesbriefs uit tot modules segment/positionering, belofte/copy/bewijs, kanalen/distributie en funnel/experiment. Minimaal drie lesvragen per les, met uitleg bij afleiders.
2. Leer hoe een doelgroep problemen benoemt, welke alternatieven bestaan en wat een geloofwaardig aanbod onderscheidt. Een merk is meer dan kleur of slogan.
3. Behandel claimcontrole, voorbeeldcopy, zoekintentie, e-mail als kanaalconcept, organische distributie en advertenties als opties. Geen gratis verkeer of ROAS beloven.
4. Bouw `/labs/marketing` met vier werkbladen: positionering, boodschapvarianten, kanaalkeuze en experimentplan. Vrije tekst krijgt rubric/zelfreview; geen verzonnen AI-beoordeling.
5. Experimentplan bevat doelgroep, hypothese, één primaire maatstaf, periode, aantallen/noemers, inspannings-/budgetaanname, vooraf vastgelegde beslisregel en mogelijke verstoringen.
6. Voeg een kleine funnelcalculator toe met bezoekers → leads → gesprekken → klanten. Ontbrekende data is onbekend; nul in een noemer geeft niet-berekenbaar. Periode en definities verplicht zichtbaar.
7. Maak vier weekmissies die één focusventure blijven volgen. Voorbeeld QDocs/Etsy blijft fictief tenzij de gebruiker eigen gegevens invult.
8. Maak tien nieuwe examenvragen en een marketingcase met doelgroep-belofte-bewijs-kanaal-metingrubric.
9. Sla labwerk lokaal op onder het bestaande contract; plan een schema-uitbreiding met migratie als nodig. Een alternatief is notes met gestructureerd type, mits valideerbaar.
10. Koppel outputs aan praktijkbewijs en voortgang zonder automatisch een live campagne te starten.

## Acceptatiecriteria

- Twaalf complete lessen, 36 lesvragen, vier missies en één examen gepubliceerd.
- Gebruiker kan een doelgroep kiezen, drie boodschappen vergelijken en een toetsbaar klein experiment bewaren/exporteren.
- Funnelpercentages hebben noemer en periode; de UI maakt onzekerheid bij kleine aantallen zichtbaar zonder pseudo-statistische zekerheid.
- Geen automatische mail, social publicatie, ad spend, trackingpixel of scraping van persoonlijke prospects.
- Lab kan zonder externe diensten worden gebruikt. Zelfreview wordt expliciet zo genoemd.
- Bestaande Queen-voortgang blijft behouden; King heeft geen tweede scoresysteem.

## Verificatie en handoff

Test funnelberekening met nulwaarden, onbekenden, 100 bezoekers/10 leads/2 klanten en ongelijke perioden. Test opgeslagen positionering en experimentplan na reload en export/import. Doorloop één complete marketingles en de case, controleer mobiel/keyboard voor de labvelden. Run normale checks en inhoudsvalidatie.

Werk status en bronnen bij. Lever één concreet concept-experiment op als oefenvoorbeeld, duidelijk fictief. Live uitvoering door de gebruiker is een afzonderlijke actie; deze MP bereidt die uitvoerbaar voor.


---

# MP05 — Emperor Academy en Product Lab

## Opdracht

Bouw vijftien originele productlessen, vijf missies, één examen en een Product Lab. De gebruiker moet de riskantste aanname van een product herkennen en een kleine proef ontwerpen voordat hij meer bouwt.

## Afhankelijkheden en voorbereiding

MP03 is vereist; MP04 wordt aanbevolen. Lees AGENTS.md, PROGRESS.md, weken 9–13, CONTENT-GUIDE.md, ASSESSMENT.md, DATA-CONTRACTS.md, VENTURES.md en het bronnenregister. S03 en S05 zijn startpunten; controleer de specifieke claim per les. Geen boekinhoud of bekende startupcase uit het geheugen als geverifieerd feit presenteren.

## Inhoud en bouw

1. Maak vijf modules: probleemonderzoek, waarde/doelgroepfit, experiment/MVP, pricing/betalingsbereidheid en gebruik/retentie/fit. Elke module heeft drie complete lessen, negen vragen en één missie.
2. Behandel het verschil tussen wat technisch mogelijk is, wat iemand zegt te willen en wat hij daadwerkelijk doet. Een compliment, voorinschrijving, betaling en herhaald gebruik zijn verschillende signalen.
3. Voeg tegenvoorbeelden toe: waardevol probleem zonder bereikbare klant, sterke interesse zonder betaalbereidheid, een product dat beter als dienst begint en een goede reden om een project te stoppen.
4. Bouw `/labs/product` met probleemkaart, assumptiemap, experimentcanvas, prijsopties en validatiebesluit. Elke aanname heeft belangrijkheid, bewijssterkte en eerstvolgende test; houd de scoring eenvoudig en transparant.
5. Een experimentcanvas vraagt hypothese, populatie/context, teststap, meetperiode, primaire uitkomst, minimum bruikbaar bewijs, stopcriteria, ethische grenzen en alternatieve verklaringen.
6. Laat criteria vooraf bewaren. Later wijzigen mag, maar registreer datum en reden; herschrijf geen geschiedenis om de proef geslaagd te laten lijken.
7. Pricingwerkblad vergelijkt waarde, leverkosten en alternatieven. Een prijsadvies is een hypothese, geen automatisch berekende optimale prijs.
8. Retentiewerkblad gebruikt cohorts en perioden met consistente definities. Maak herhaalde gebruiksdata niet verplicht als die nog niet bestaat.
9. Koppel elk besluit aan bewijs en aan de focusventure. Bied expliciet doorgaan, aanpassen en stoppen als gelijkwaardige mogelijke uitkomsten.
10. Voeg een examen toe met tien nieuwe kennisvragen en een onbekende validatiecase. Rubric: probleem, bewijs, alternatief, experiment, beslisregel.

## Acceptatiecriteria

- Vijftien complete lessen, 45 lesvragen, vijf missies en één examen gepubliceerd.
- Een gebruiker kan één aanname kiezen, een kleine proef bewaren en daarna een besluit met tegenbewijs formuleren.
- Niet uitgevoerde proeven blijven plan; ontbrekende klantreacties worden niet automatisch ingevuld.
- Geen product-market-fitpercentage zonder verantwoorde operationalisering; geen eerste betaling als universeel bewijs van fit.
- Lab kan zonder externe systemen, advertenties of betaalde enquêtes gebruikt worden.
- Inhoudelijke voortgang en zakelijke uitkomst blijven apart; een goed onderbouwde stopbeslissing kan hoge kwaliteit tonen.

## Verificatie en oplevering

Doorloop probleem → aanname → proefplan → resultaat → besluit, met één fictieve geslaagde en één ontkrachtende proef. Controleer dat een opgeslagen criteriumwijziging zichtbaar is. Test ontbrekende gegevens, reload, export/import en bestaande voortgang. Valideer inhoud, bronnen, types en build.

Werk PROGRESS.md en handoff bij. Rapporteer welke onzekerheid nog echt klantonderzoek vraagt. Bouw geen nieuw ventureproduct binnen deze MP; de opdracht is het leerlab en de productopleiding.


---

# MP06 — Financial Academy en Finance Lab

## Opdracht

Maak een begrijpelijke opleiding bedrijfsfinanciën met achttien lessen, zes missies, één examen en gecontroleerde calculators. De gebruiker leert geldstromen en aannames beoordelen; het platform geeft geen persoonlijk belasting- of beleggingsadvies.

## Context en afhankelijkheid

MP02 is minimaal vereist; MP05 wordt aanbevolen. Lees AGENTS.md, PROGRESS.md, weken 14–19, DATA-CONTRACTS.md, CONTENT-GUIDE.md, ASSESSMENT.md, QA.md en `examples/finance-fixtures.json`. Verdiep met S06 en primaire financiële bronnen. Specifieke Belgische fiscale of juridische uitspraken vereisen actuele bevoegde bronnen; vermijd ze als ze niet nodig zijn voor het leerdoel.

## Inhoud

Zes modules: resultatenrekening/kosten/winst, balans/werkkapitaal, cashflow/runway, unit economics, break-even/scenario's, managementinformatie. Geef fictieve complete mini-administraties met bedragen, valuta, periode en expliciete vereenvoudigingen. Leer waarom omzet niet hetzelfde is als winst en winst niet hetzelfde is als beschikbaar geld.

## Bouw

1. Publiceer achttien lessen met in totaal 54 lesvragen en zes praktijkmissies.
2. Bouw `/labs/finance`: bijdrage per eenheid, bruto- en contributiemarge, break-even, cash burn/runway, CAC/payback en eenvoudig kasplan.
3. Houd bruto- en contributiemarge uit elkaar. Definieer welke kosten zijn inbegrepen, hoe omzetbelasting is behandeld en welke periode geldt. Begin met bedragen exclusief belastingen; label dit als vereenvoudiging.
4. Financiële functies zijn pure domeinfuncties met inputvalidatie. Bewaar voldoende precisie; rond af voor weergave en toon afrondingsregels.
5. Break-even in eenheden = vaste kosten / positieve bijdrage per eenheid, daarna naar boven afronden als producten ondeelbaar zijn. Bij bijdrage <=0: geen eindig break-evenpunt binnen dit model.
6. Runway = beschikbaar geld / positieve netto burn per gelijke periode. Bij nul/negatieve burn: deze formule levert geen eindige runway; toon een passende omschrijving.
7. Payback berekent terugverdienen uit bijdrage, niet uit omzet. LTV alleen als expliciet vereenvoudigd scenario met retentie-/margeaannames; nooit als zekere voorspelling.
8. Maak base/upside/downside-invoer met dezelfde definities. Laat zien welke input het besluit verandert.
9. Ondersteun Nederlandse decimale invoer en EUR-weergave zonder ambigu `1,000` als duizend én één te accepteren. Leg toegestane notatie uit en valideer consequent.
10. Laat rekenbladen lokaal bewaren, meenemen in export en aan een praktijkbewijs koppelen. Geen bank-, boekhoud- of live marktintegratie.
11. Maak tien nieuwe examenvragen plus één case waarin winst en liquiditeit uiteenlopen.

## Acceptatiecriteria

- Alle referentie-uitkomsten in finance-fixtures.json worden correct gereproduceerd met tolerantie/afrondingsregels.
- Geen NaN, Infinity, stilzwijgende omzet-kostenmix of lege invoer als nul.
- Elke calculator toont formule, inputdefinities, eenheden, aannames en een beperkte interpretatie.
- Onbekende waarden blijven onbekend; scenario's heten fictief of aannamegedreven.
- Achttien lessen, 54 lesvragen, zes missies en examen volledig beschikbaar.
- Voortgang, labdata en bestaande resultaten overleven reload/export/import.

## Verificatie en handoff

Test echte rekenlogica op nul, negatieve bijdrage, gemengde perioden, ongeldige notatie en normale gevallen. Controleer één berekening ook onafhankelijk met een handmatige uitwerking. Verifieer hele Finance Lab-flow in browser plus vaste checks.

Werk bronregister, status en handoff bij. Benoem vereenvoudigingen en onderwerpen die deskundige review nodig hebben. Verkoop onderwijsoutput niet als professionele financiële goedkeuring.


---

# MP07 — Leverage Academy en systemenwerkplaats

## Opdracht

Bouw achttien lessen, zes missies, één examen en een werkplaats voor processen, AI-evaluatie, automatisering en delegatie. Het doel is betrouwbaar minder dubbel werk, niet zo veel mogelijk agents inzetten.

## Voorbereiding

MP03 en MP06 zijn de aanbevolen basis en afhankelijkheden voor de volledige scope. Lees AGENTS.md, PROGRESS.md, weken 20–25, CONTENT-GUIDE.md, DATA-CONTRACTS.md, SIMULATIONS.md en PRIVACY-COSTS.md. Voor deze Academy is per technisch onderwerp nieuw brononderzoek nodig. Gebruik Context7 voor echte library/API/CLI-vragen; laat de opleiding geen fictieve API-aanroepen presenteren.

## Inhoud en werkplaats

1. Maak zes modules: processen/knelpunten, SOP/kwaliteit, AI-keuze/evaluatie, automatisering/herstel, delegatie en schaalbaarheid/operatie. Drie lessen en negen vragen per module.
2. Leer eerst een proces observeren, dan vereenvoudigen en pas daarna automatiseren. Bespreek vaste regels, scripts, AI en menselijke uitvoering als alternatieven.
3. Bouw een procescanvas met trigger, eigenaar, invoer, stappen, uitvoer, kwaliteitseis, uitzondering en fallback. Een eenvoudige lijst is voldoende; geen workflow-builder met slepen nodig.
4. Voeg een SOP-editor toe die een ander kan volgen. Vereis voorbeeldinvoer, acceptatiecriterium en escalatiepunt.
5. Maak een AI-taakbeoordeling met datagevoeligheid, foutkosten, benodigde juistheid, toezicht en vergelijkingsalternatief. Geen universele geschiktheidsscore zonder uitleg.
6. Maak een evaluatiewerkblad met minimaal tien voorbeelden, verwacht gedrag, ernstige fout, resultaat en beoordeling. Het werkblad draait geen betaalde modellen.
7. Laat een automationplan expliciet omgaan met herhaalde triggers, dubbele acties, timeouts, gedeeltelijk succes en handmatige stop. Voorbeeld blijft een dry run; geen echte berichten of betalingen.
8. Voeg een delegatiebrief toe met gewenst resultaat, context, bevoegdheden, tijd/budgetaannames en reviewmoment.
9. Laat ROI van verbetering kosten van onderhoud, controle en herstel meetellen. Tijdwinst is een schatting totdat die gemeten is.
10. Maak zes missies die één bestaand proces verbeteren en één onbekende examencase met tien nieuwe vragen.

## Acceptatiecriteria

- Achttien complete lessen, 54 lesvragen, zes missies en één examen beschikbaar.
- Gebruiker kan een procesplan, SOP en evaluatieset maken, bewaren, teruglezen en exporteren.
- Minstens één fictief voorbeeld concludeert dat automatisering nu niet zinvol is.
- Ieder geautomatiseerd voorbeeld heeft eigenaar, kwaliteitscontrole en foutpad.
- Geen tools geïnstalleerd of services geactiveerd uitsluitend om de theoretische les te laten werken.
- Geen live bedrijfsproces aangepast, geen persoonsgegevens naar een model gestuurd en geen onzichtbare modelkosten.
- Zelfreview en gemeten resultaten worden herkenbaar gescheiden.

## Verificatie en oplevering

Doorloop de werkplaats met een fictief klantvraagproces, inclusief foutscenario en handmatige terugval. Test verplichte velden, ongeldige input, opslag, export/import en behoud van bestaande finance-/salesresultaten. Controleer bronverwijzingen en alle vaste projectchecks.

Lever een voorbeeld-SOP en evaluatieset op, duidelijk als oefenmateriaal. Werk PROGRESS.md, beslisnotities en handoff bij. Geef de gebruiker één klein echt proces om handmatig te observeren vóór er iets geautomatiseerd wordt.


---

# MP08 — Strategic Leadership Academy

## Opdracht

Bouw een opleiding strategisch handelen en samenwerken met 24 originele lessen, acht weekmissies, één examen en besliswerkbladen. Ook een solo-ondernemer moet doelen kiezen, belangen begrijpen en zijn besluiten kunnen evalueren.

## Context

MP05 en MP07 zijn afhankelijkheden voor de volledige route. Lees AGENTS.md, PROGRESS.md, weken 26–33, CONTENT-GUIDE.md, ASSESSMENT.md, DATA-CONTRACTS.md en DECISIONS.md. Controleer de gebruikte managementconcepten via geschikte primaire bronnen. Presenteer bekende raamwerken met beperkingen en context; geen universeel recept voor leidinggeven.

## Inhoud

Acht modules van elk drie lessen: doelen/focus, onzekerheid/beslissen, strategie/concurrentie, rollen/eigenaarschap, feedback/communicatie, onderhandelen/belangen, risico/premortem en cultuur/uitvoering. Behandel ook kleine ondernemingen zonder team en situaties waarin niet groeien de juiste keuze is.

## Bouw

1. Publiceer 24 complete lessen, 72 lesvragen, acht missies en een examen met tien nieuwe vragen plus een onbekende case.
2. Voeg een beslislogboek toe: context, doel, opties, bewijs, aannames, reversibiliteit, gekozen trade-off, signalen en reviewdatum.
3. Maak een premortemwerkblad met foutscenario, kans als kwalitatieve inschatting, impact, vroeg signaal, maatregel en eigenaar. Vermenigvuldig willekeurige schalen niet tot een schijnnauwkeurige risicoscore.
4. Maak een kwartaaldoelblad dat activiteit van uitkomst scheidt. Laat zien wat je bewust niet doet en welke beperkingen gelden.
5. Maak een rollen-/overdrachtsblad met gewenste resultaten en beslisrechten; een solo-variant moet bruikbaar blijven.
6. Voeg keuzeoefeningen voor feedback, prioritering, belangen en capaciteit toe. Vrije tekst wordt met zelfreview/rubric behandeld tenzij latere AI expliciet beschikbaar is.
7. Laat de gebruiker op de reviewdatum proceskwaliteit en uitkomst apart bespreken. Een goed besluit kan pech hebben; een slecht onderbouwde gok kan toevallig slagen.
8. Koppel besluiten aan de focusventure en eerdere marketing-/product-/financebewijzen. Geen automatische uitvoering of teamberichten.
9. Hergebruik het bestaande notitie-/evidencecontract; breid het alleen migreerbaar uit waar gestructureerde velden nodig zijn.

## Acceptatiecriteria

- 24 gepubliceerde lessen hebben concrete dilemma's, bronverwijzingen en overdraagbare oefeningen.
- De gebruiker kan een besluit vóór de uitkomst vastleggen en later een review toevoegen zonder het origineel stil te herschrijven.
- Minstens één case heeft meerdere verdedigbare keuzes; feedback beoordeelt afweging en bewijs.
- Voorbeelden stimuleren geen manipulatie, onrealistische teamverplichtingen of onbevoegde zakelijke acties.
- Werkbladen zijn met toetsenbord bruikbaar, blijven bewaard en komen mee in export.
- Examenscores zijn apart zichtbaar voor kennis en praktijk; herhalen levert geen dubbele beloning op.

## Verificatie en oplevering

Test een besluitcyclus van invoer tot latere review, inclusief gewijzigde aannames en een ongunstige uitkomst. Doorloop één feedbackcase en een solo-variant. Controleer contentdekking, scoring, opslag/export, mobiel en vaste projectchecks.

Werk PROGRESS.md en handoff bij. Benoem welke leiderschapsvaardigheden alleen in werkelijke samenwerking getoetst kunnen worden. Geef één bruikbare besluitvraag voor de komende week; claim geen bewezen leiderschapsniveau op grond van lezen.


---

# MP09 — Capital Allocation Academy

## Opdracht

Bouw 24 lessen, acht missies, één examen en een allocatiewerkplaats. De gebruiker leert schaarse tijd en geld vergelijken tussen zakelijke alternatieven, met aandacht voor risico, kasruimte en opportuniteitskosten.

## Voorbereiding

MP06 en MP08 zijn afhankelijkheden. Lees AGENTS.md, PROGRESS.md, weken 34–41, CONTENT-GUIDE.md, ASSESSMENT.md, QA.md, PRIVACY-COSTS.md en finance-fixtures.json. Gebruik S06 als conceptuele startbron. Verifieer iedere financiële formule en gebruik geen actuele rendementen, rentevoeten of waarderingsmultiples zonder datum en bron.

## Inhoud

Acht modules: opportuniteitskosten, tijdswaarde/NPV, herinvesteren, waardering/scenario's, overnames/diligence, financiering/risico, portfolio/concentratie en allocatie/review. Eigen onderneming, cashbuffer, uitstel en niets doen zijn expliciete alternatieven. Gebruik fictieve bedrijven en bedragen; geen koopadvies over echte effecten of ondernemingen.

## Bouwtaken

1. Publiceer 24 complete lessen met 72 lesvragen en acht praktijkmissies. Leg economische redenering uit voordat je formules laat invullen.
2. Maak een allocatiewerkblad met alternatieven, initiële inzet, periodieke kasstromen, tijdsbeslag, scenario's, risico's, aannames en reviewmoment.
3. Implementeer eenvoudige NPV: `-initialInvestment + som(cashflow_t / (1 + rate)^t)` voor vaste perioden en discontovoet > -1. Valideer consistente periodiciteit. Toon de formule en inputeenheden.
4. IRR hoeft niet in de MVP; als je het toevoegt, behandel meerdere/ontbrekende oplossingen correct. Introduceer het niet enkel om het lab indrukwekkender te maken.
5. Laat waardering als bereik zien en toon gevoeligheid voor aannames. Terminalwaarde is geen gratis precies getal; laat het aandeel in de uitkomst zien als die gebruikt wordt.
6. Maak een diligencecanvas met bewijsverzoeken, ontbrekende gegevens, rode vlaggen en stopcriteria. Geen echte documenten opvragen of accounts benaderen.
7. Voeg scenario's toe waarin investeren, reserveren of stoppen elk een verdedigbare keuze is. Vergelijk niet alleen verwachte winst maar ook verliescapaciteit en uitvoerbaarheid.
8. Maak een allocatiememo dat aansluit op de bestaande venture- en besluitlogboeken. Een projectkans krijgt geen prioriteit alleen omdat die technisch interessant is.
9. Voeg een examen toe met tien nieuwe vragen en één onbekende allocatiecase met meerdere alternatieven.

## Acceptatiecriteria

- 24 lessen, 72 lesvragen, acht missies en examen gepubliceerd.
- NPV-referentiegeval en randgevallen correct; geen periodemix, NaN of Infinity.
- Verschil tussen rendementsaannames, scenario en feitelijke uitkomst duidelijk zichtbaar.
- Gebruiker kan een memo exporteren met gekozen optie, afgewezen alternatieven, onzekerheid en herzieningssignalen.
- Geen persoonlijke beleggingsaanbevelingen, live brokerkoppelingen, transacties of verzonnen marktgegevens.
- Bestaande resultaten en labdata blijven behouden.

## Verificatie en handoff

Controleer NPV onafhankelijk met handmatige berekening en finance-fixtures. Test nulrente, negatieve kasstroom, ongeldige rate <= -1 en verschillende perioden. Doorloop één allocatiecase, bewaar/reload/exporteer het memo en run alle relevante checks.

Werk status en handoff bij. Maak duidelijk dat het allocatielab een leerinstrument is en dat actuele echte investeringsbesluiten aanvullende informatie vragen. Start geen aankoop, financieringsaanvraag of publicatie vanuit deze MP.


---

# MP10 — Simulaties, mentor en venture-integratie

## Opdracht

Verbind de Academy met betere oefening en concrete venturebesluiten. Bouw een herbruikbare scenario-engine, veertien scenario's en een eerlijke begeleidingsmodus. AI is een optionele uitbreiding en geen voorwaarde om deze MP bruikbaar af te ronden.

## Afhankelijkheid en context

MP03 is minimaal vereist. Voor scenario's in andere domeinen moet de bijbehorende academy beschikbaar zijn; ontbrekende dekking eerst als beperking vastleggen. Lees AGENTS.md, PROGRESS.md, SIMULATIONS.md, DATA-CONTRACTS.md, ASSESSMENT.md, VENTURES.md, PRIVACY-COSTS.md, QA.md en examples/sales-scenarios.json.

## Verplichte lokale scope

1. Maak één scenario-engine voor graafgebaseerde keuzeoefeningen. Valideer startnode, unieke IDs, overgangen, bereikbaarheid en eindes. Geen vastgelopen onbedoelde cyclus.
2. Lever veertien originele scenario's: vier sales, drie marketing, drie product, twee finance en twee leiderschap/allocatie. Hergebruik de eerdere salesoefeningen waar inhoudelijk passend; tel unieke scenario's, geen duplicaten met andere titel.
3. Ieder scenario bevat context, doel, keuzes, feedback, minimaal één dilemma, eindreflectie, rubric en bron-/fictielabel. Niet elk scenario heeft maar één moreel correcte knop; beoordeel redenering passend bij het doel.
4. Voeg vrije-tekstvoorbereiding met expliciete zelfreview toe. Een keywordcontrole mag geen betrouwbare soft-skillscore simuleren.
5. Maak een oefenbibliotheek met domein, moeilijkheid en oefendoel. Bewaar pogingen en reflecties; geen dubbele XP voor replay.
6. Bouw een mentorflow zonder model: vraag naar doel, observatie en onzekerheid; verwijs naar relevante daadwerkelijk gepubliceerde lessen of werkbladen. Label dit als begeleide reflectie, niet als AI-chat.
7. Voeg een venture-overzicht toe dat lessen, experimenten, rekenwerk en besluitmemo's per focusventure samenbrengt. Geen omzet afleiden uit quizscores.
8. Maak een weekbrief met 'wat leerde ik, wat deed ik, wat zag ik, wat besluit ik?'. Laat gebruiker bevestigen wat echt gebeurde.

## Optionele AI-scope — alleen bij bestaande keuze/configuratie

Vraag niet om een API-key in de chat of schrijf er een in de repo. Als de gebruiker geen provider en budget heeft gekozen, lever alleen een gedocumenteerde adaptergrens en houd AI uit. De verplichte scope blijft volledig bruikbaar.

Bij bestaande autorisatie: haal actuele officiële providerdocumentatie op, maak een serverendpoint en heroverweeg static export. Scheid koperrol en evaluator. Valideer feedbackschema en evidencequotes; null bij te weinig bewijs. Voeg serverrate limits, maximale beurten, tokenlimieten, timeouts, maandquotum en een harde uit-schakelaar toe. Een browsercounter is geen kostenbeveiliging.

Toon welke tekst naar welke provider gaat; beperk logs en stuur geen onnodige persoonsgegevens. Bewaar de gebruikersinput bij fouten. Geen toolrechten om berichten, betalingen of projectwijzigingen uit te voeren. Een modeloutput kan uitsluitend feedback voorstellen.

## Acceptatiecriteria

- Alle veertien scenario's zijn uitvoerbaar, herstartbaar en correct gelabeld.
- Mentor helpt naar een volgende leer- of bewijsactie zonder bedrijfsfeiten te verzinnen.
- Oefening, zelfreview en eventuele AI-feedback zijn duidelijk gescheiden.
- Netwerkafwezigheid blokkeert geen lokale scenario's of eerdere notities.
- Venture-overzicht toont alleen werkelijk ingevoerde gegevens.
- Als AI gebouwd is: tien synthetische evalgesprekken volgens SIMULATIONS.md, inclusief promptinjectie, verzonnen claim en provideruitval, met feitelijke uitkomsten.
- Geen gefabriceerde evidencequotes of claim dat AI-scoring een objectieve certificering is.

## Verificatie en handoff

Test alle scenario-overgangen automatisch en doorloop representatieve paden in browser. Test reset/replay, bewaren, export/import en missing-contentgedrag. AI-tests alleen wanneer de optionele runtime daadwerkelijk bestaat; markeer anders 'niet gebouwd, optioneel', niet 'geslaagd'.

Werk PROGRESS.md, hostingkeuze, datastromen, kostenlimieten en handoff bij. Rapporteer afzonderlijk de verplichte lokale oplevering en de optionele AI-status. Maak geen cloudaccount aan alleen om een vinkje te vullen.


---

# MP11 — Integratie, Mastery System en releasevoorbereiding

## Opdracht

Maak de Academy als geheel consistent: gecombineerde bedrijfscases, kennisbank, examenoverzicht, capstone en volledige gebruikersverificatie. Bereid een release voor met een eerlijke inventaris van wat werkt. Publicatie volgt alleen als de gebruiker die heeft opgedragen.

## Afhankelijkheden

Voor de volledige scope moeten MP01–MP10 hun verplichte onderdelen hebben opgeleverd. Optionele AI uit MP10 is geen voorwaarde. Lees AGENTS.md, PROGRESS.md, alle acceptatiecriteria, het jaarplan weken 42–52, CONTENT-GUIDE.md, ASSESSMENT.md, QA.md, PRIVACY-COSTS.md en DECISIONS.md. Inspecteer de bestaande app; geen redesign dat betrouwbare functionaliteit ongedaan maakt.

## Inhoud en integratie

1. Werk de 33 lesbriefs uit weken 42–52 uit tot originele integratie-/capstonelessen met 99 lesvragen en elf weekmissies. Gebruik dezelfde kwaliteitsstandaard als de academies; generieke samenvattingen zijn onvoldoende.
2. Bouw een Case Study Library met minstens zeven complete geïntegreerde cases uit weken 42–48. Voor elke case: data, dilemma, aannames, beslisvragen, modelredenering, alternatieven en rubric. Fictieve cases duidelijk labelen; echte bedrijfscases alleen met gecontroleerde specifieke bronnen.
3. Maak een Business Arena als begeleide besliscase, geen complexe economische game. Minstens drie beslisronden met vooraf vastgelegde regels, zichtbare fictieve gevolgen, beperkte informatie en nabespreking. Presenteer simulatieregels niet als betrouwbare voorspelling van echte markten.
4. Maak Knowledge Vault met minstens 35 bruikbare begrippen/mentale modellen, minimaal vijf per academy. Definitie, toepassingssituatie, beperking, eigen voorbeeld en les-/bronlink. Geen verzameling losse citaten.
5. Bouw Exam Center met zeven bestaande academy-examens, retries, afzonderlijke kennis/praktijkstatus en aanbevelingen voor zwakke onderdelen. Geen drempelwijzigingen om scores beter te laten lijken.
6. Implementeer capstonepad weken 49–52: voorstel/baseline → aanbod/proef → economie/uitvoering → portfolio/verdediging. Gebruik capstonerubric uit ASSESSMENT.md, met een onderbouwde stop als mogelijke geslaagde uitkomst.
7. Maak portfolio-export als leesbare Markdown of printvriendelijke HTML met bronnen, aannames, zelfgerapporteerd bewijs en besluitmemo's. Privégegevens standaard weglaten; preview vóór export.
8. Controleer totaaldekking tegen het plan: 123 academylessen plus 33 integratie-/capstonelessen, 52 missies, 468 lesvragen, zeven academy-examens en veertien scenario's. Toon werkelijk gepubliceerde aantallen; verwissel dit doel niet met gerealiseerde inhoud.
9. Verbeter zoek/filter/navigatie zodat de gebruiker tussen Vandaag, domeinen, cases en naslag kan bewegen zonder afleiding. Zoek in lokale gepubliceerde inhoud, geen externe zoekservice nodig.

## Verificatie en releasevoorbereiding

Voer de relevante QA-matrix uit, incl. export/import, deduplicatie, opslagfouten, onbekende routes, toetsenbord en 360/768/1440px. Controleer bronlinks, statuslabels, secrets, afhankelijkheden en build. Herstel kernproblemen vóór cosmetische uitbreiding.

Werk README bij naar de werkelijke appstatus met installatie, start, opslag, backup, beperkingen, contentlicenties en ontwikkelworkflow. Maak een releasechecklist, changelog en bekende-issueslijst. Eigen teksten en code mogen pas een definitieve open-sourcelicentie krijgen na een expliciete licentiekeuze; externe bronnen behouden hun eigen rechten.

Lever een lokale preview en releaseklaar project op. Bij expliciete publicatieopdracht: bevestig uit bestaande context gekozen account/host, verifieer build/runtimecompatibiliteit, publiceer en controleer de echte URL. Als die opdracht ontbreekt, geef concrete publicatiestappen zonder uit te voeren.

## Acceptatiecriteria

- De complete leerroute en capstone zijn bruikbaar; onvolledige inhoud blijft draft en houdt de claim 'volledige opleiding gereed' tegen.
- Een verse gebruiker en een terugkerende gebruiker kunnen hun volgende actie vinden.
- Kennis, oefening, praktijkbewijs en zakelijke resultaten blijven correct gescheiden.
- Alle bestaande data overleeft de laatste wijzigingen en roundtrip.
- Cases en arena maken onzekerheid en fictieve regels zichtbaar.
- Geen accreditatie-, omzet-, AI- of WCAG-conformiteitsclaims zonder passende onderbouwing.
- Releaseverslag onderscheidt gebouwd, getest, beperkt en niet gebouwd.

## Oplevering

Werk PROGRESS.md, CHANGELOG.md, onderzoeksbeperkingen en handoff bij. Rapporteer concrete inhoudsdekking en uitgevoerde checks. Geef de gebruiker een korte startinstructie voor de volgende leerdag. Start geen nieuwe SaaS-roadmap tenzij gebruik daar aanleiding toe geeft.
