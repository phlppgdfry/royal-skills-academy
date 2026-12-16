# Royal Skills Academy

**Status: MP01–MP10 gebouwd en gecontroleerd.** Queen Sales en King Marketing hebben elk twaalf lessen; Emperor Product heeft vijftien lessen. Elk heeft cases, weekmissies en een kennis-/praktijkexamen. Queen heeft vier scenario's; Marketing Lab en Product Lab bewaren lokaal werk bij één focusventure. Herhaling, skill tree, venturebewijs en backup/herstel gebruiken dezelfde engine. Financial heeft achttien lessen, zes cases/missies en een vierde examen. Finance Lab bewaart drie scenario’s, dertien kasweken en een besluitmemo. Leverage heeft achttien lessen, zes cases/missies, een vijfde examen en een systemenwerkplaats. Leadership heeft 24 lessen, acht cases/missies, een zesde examen en een besliswerkplaats. Capital heeft 24 lessen, acht cases/missies, een zevende examen en een allocatiewerkplaats. Alle zeven academies hebben gepubliceerde lessen; integratie en eindproject blijven gepland. Taal: Nederlands (België).

## De leerwebsite starten

In deze map, na installatie met `npm ci`:

```sh
npm run build
npm start
```

Open `http://127.0.0.1:3017`. Voor ontwikkelen met live herladen: `npm run dev`. `npm start` serveert de statische productiebuild uit `out/`, inclusief een eigen 404-pagina. Geen account, sleutels of cloudconfiguratie nodig. Node.js 24 is gebruikt voor de controles.

Begin vanaf Vandaag met **Eerst begrijpen, dan voorstellen**. Markeer de les bewust als gelezen, beantwoord drie quizvragen, oefen het gesprek en bewaar een reflectie. De eerste leercyclus kan maximaal 40 unieke XP opleveren. Een eerste volledige weekmissie voegt eenmaal 50 XP toe; een weekreview maximaal eenmaal 10 XP per ISO-week. Herhalen levert geen extra XP op. Dit meet leeracties, geen bewezen ondernemerschapsniveau.

Voortgang blijft alleen in het huidige browserprofiel en op hetzelfde adres. Gebruik Instellingen om een backup te downloaden. Gebruik steeds hetzelfde adres (`127.0.0.1:3017`); `localhost` is een andere opslagorigin. Beschadigde data worden niet automatisch gewist. De volledige site is niet als offline app gecachet.

## Voortgang en praktijk

- `/progress/`: afzonderlijke kennis-, oefen- en praktijkstatus, skill tree en lijstalternatief.
- `/review/`: herhaalkaarten met feedback en kalenderplanning.
- `/ventures/`: focusventure, hypotheses, onbekende baselinegegevens, praktijkbewijs en weekreview.
- `/academies/capital/`: 24 lessen voor weken 34–41, acht cases/missies en Capital-examen.
- `/labs/capital/`: vier alternatieven, NPV/scenario’s, tijd/kasruimte, diligence en exporteerbaar allocatiememo.
- `/exam/capital/`: tien nieuwe vragen en Duinbrug met afzonderlijke praktijkzelfreview.
- `/academies/leadership/`: 24 lessen voor weken 26–33, acht cases/missies en Leadership-examen.
- `/labs/leadership/`: onveranderlijke besluiten, aparte reviews, kwartaaldoelen, rollen/overdracht en kwalitatieve premortem; vier keuzeoefeningen.
- `/academies/leverage/`: achttien lessen voor weken 20–25, zes cases/missies en Leverage-examen.
- `/labs/systems/`: procescanvas, SOP, AI-afweging, tien evaluatievoorbeelden, automationplan/droge proef, delegatiebrief en verbeterwaarde.
- `/academies/financial/`: achttien lessen voor weken 14–19, zes cases/missies en een examen.
- `/labs/finance/`: bijdrage, bruto- en contributiemarge, break-even, burn/runway, CAC/payback, scenario’s, dertien kasweken, NPV-oefening en besluitmemo.
- `/exam/financial/`: tien nieuwe vragen en Studio Maan: winst tegenover liquiditeit.
- `/academies/queen/`: twaalf lessen verdeeld over vier weken; modulecases en missies.
- `/academies/emperor/`: vijftien productlessen voor weken 9–13, vijf cases/missies en een examen.
- `/labs/product/`: probleemkaart, assumptiemap, proefplan, prijsopties, retentie en validatiebesluit met versielog.
- `/exam/emperor/`: tien nieuwe vragen en een validatiecase met zelfreview.
- `/academies/king/`: twaalf marketinglessen voor weken 5–8, cases en missies.
- `/labs/marketing/`: positionering, drie boodschappen, kanaalkeuze en experimentplan lokaal bewaren; funnelcalculator met zichtbare noemers en perioden.
- `/exam/king/`: tien nieuwe vragen en een marketingcase met vijf onderbouwde zelfscores.
- `/worksheets/`: discovery, kwalificatie, aanbod en gespreksreview als download.
- `/exam/queen/`: tien nieuwe kennisvragen en een nieuwe fictieve case met vijf onderbouwde zelfscores; beide resultaten apart en alle bewaarde versies zichtbaar.
- Oude MP01-backups blijven bruikbaar. De opslagkey en versie zijn behouden; zie [opslagcontract](docs/MP02-STORAGE.md).

## Controles

`npm run check` voert contentvalidatie, TypeScript, lint en 104 domein-/opslagtests uit. `npm run build` valideert en bouwt zonder secrets. Zie [MP09-verslag](docs/MP09-VERIFICATION.md), [MP08-verslag](docs/MP08-VERIFICATION.md), [MP07-verslag](docs/MP07-VERIFICATION.md), [MP06-verslag](docs/MP06-VERIFICATION.md), [MP05-verslag](docs/MP05-VERIFICATION.md), [MP04-verslag](docs/MP04-VERIFICATION.md), [MP03-verslag](docs/MP03-VERIFICATION.md), [MP02-verslag](docs/MP02-VERIFICATION.md) en [MP01-verslag](docs/MP01-VERIFICATION.md) voor de uitgevoerde browserflows en beperkingen.

Gepinde stack: Next.js 16.5.0, React 19.3.1, Tailwind 4.3.5, Zod 4.6.7 en TypeScript 5.9.3; de lockfile bevat de volledige reproduceerbare dependencyset. Vertrouwde Markdown blijft in de repo; interactieve quiz- en scenarioonderdelen gebruiken expliciete componenten.

Een persoonlijke ondernemersopleiding waarin je leert verkopen, vraag creëren, producten valideren en zakelijke beslissingen onderbouwen. Je eigen onderneming dient als praktijkomgeving. De eerste gebruiker ben jij; een publieke SaaS-versie is een latere mogelijkheid die nog gevalideerd moet worden.

## Begin hier

Lees alles in het zelfstandige [DOSSIER.html](DOSSIER.html), ook zonder internet. Dit is een leesdocument met navigatie, geen werkende leerapp. De prompts zijn daarnaast gebundeld in [MASTERPROMPTS-01-11.md](MASTERPROMPTS-01-11.md).

1. Lees [START-HERE.md](START-HERE.md).
2. Bekijk [ROADMAP.md](ROADMAP.md) en [CURRICULUM.md](CURRICULUM.md).
3. Open [master-prompts/README.md](master-prompts/README.md).
4. Gebruik eerst de werkende leercyclus. Neem nu een gebruiksperiode van twee weken: tien leersessies en drie praktijkverslagen als voorgestelde evaluatie. MP11 is de volgende geplande uitbreiding.

## Het pakket

| Onderdeel | Bestand |
|---|---|
| Productdoel, MVP, gebruikersverhalen | [PRODUCT.md](docs/PRODUCT.md) |
| Brononderzoek, alternatieven en kritische toets | [Onderzoeksrapport](docs/research/RESEARCH.md) |
| Gecontroleerde bronnen en onzekerheden | [Bronnenregister](docs/research/SOURCES.md) |
| Techniek en afwegingen | [ARCHITECTURE.md](docs/ARCHITECTURE.md) |
| Pagina's, schermen, stijl en interacties | [DESIGN.md](docs/DESIGN.md) |
| Content- en voortgangscontract | [DATA-CONTRACTS.md](docs/DATA-CONTRACTS.md) |
| Leskwaliteit en bronbeleid | [CONTENT-GUIDE.md](docs/CONTENT-GUIDE.md) |
| Voortgang, examens, XP | [ASSESSMENT.md](docs/ASSESSMENT.md) |
| Rollenspellen, mentor en AI-grenzen | [SIMULATIONS.md](docs/SIMULATIONS.md) |
| Koppeling met ondernemingen | [VENTURES.md](docs/VENTURES.md) |
| Testscenario's en releasecriteria | [QA.md](docs/QA.md) |
| Data, privacy en kosten | [PRIVACY-COSTS.md](docs/PRIVACY-COSTS.md) |
| Risico's, besluiten en open vragen | [DECISIONS.md](docs/DECISIONS.md) |
| Uitvoerbare bouwopdrachten | [MP01–MP11](master-prompts/README.md) |
| Eerste salesles + oefening + toets | [Queen Q01](curriculum/queen-q01.md) |
| Volledige jaarindeling | [52 weken](curriculum/weeks.json) |
| Simulaties en financiële controlevoorbeelden | [Voorbeelden](examples/README.md) |
| Herbruikbare werkbladen | [Templates](templates/README.md) |
| Huidige implementatiestatus | [PROGRESS.md](PROGRESS.md) |
| Eerste 90 dagen in concrete weekacties | [90-dagenplan](docs/90-DAY-ACTION-PLAN.md) |
| Issueklare werkpakketten | [Backlog](docs/BACKLOG.md) |
| Feitelijk uitgevoerde eindcontrole | [Verificatieverslag](docs/VERIFICATION-REPORT.md) |

## Inhoudelijke herkomst

Queen/sales, King/marketing en Emperor/product zijn teruggevonden in een transcript van Tai Lopez bij Russell Brunson, rond 28:51–30:25. Zie [bronnen en beperkingen](docs/research/SOURCES.md). Financial, Leverage, Leadership en Capital zijn **een eigen curriculumuitbreiding**. De rangorde is een ondernemersmetafoor, geen bewezen theorie of officiële accreditatie. Royal Skills Academy is een werktitel; beschikbaarheid en merkrechten zijn nog niet onderzocht.

## Wat al bestaat

De MP09-app en het voorbereidingsdossier: elf volledige masterprompts, een jaarcurriculum als plan, twaalf originele saleslessen, twaalf marketinglessen, vijftien productlessen, achttien financiële lessen, achttien systeemlessen, 24 leiderschapslessen en 24 allocatielessen, scenario's, rekenvoorbeelden, werkbladen en een controleprogramma voor het pakket. Gebruik `python3 scripts/verify_packet.py` voor de controle van bestanden, verwijzingen en curriculumgegevens.

Met `python3 scripts/build_packet.py` bouw je het leesdossier, de promptbundel en een ZIP in de bovenliggende map opnieuw. De ZIP bevat geen Git-historiek, privésleutels of ruwe researchcache. De standaard Pythonbibliotheek volstaat; er is geen installatie nodig voor deze twee scripts.

## Wat nog gebouwd of geschreven moet worden

De uitgebreidere scenario-engine, begeleide reflectie, integratielessen en eindproject. MP10–MP11 beschrijven die uitvoering. Er is geen AI-provider aangesloten, geen externe repository aangemaakt en geen website gepubliceerd. De eerste versie heeft geen betaalde API nodig.

## Werkritme

Voorstel: vijf leerdagen per week, circa 60 minuten per dag. Platformwerk wordt apart geboekt en krijgt maximaal 20% van je totale Academy-tijd. Een experiment dat een idee ontkracht kan een uitstekend leerresultaat zijn. Omzet is een zakelijke indicator, geen garantie of cijfer voor je waarde als ondernemer.

## Deze week toepassen

Gebruik Q01–Q03 en het discoverywerkblad. Bereid één gesprek over een recente gebeurtenis voor en vat het geanonimiseerd samen bij weekmissie 1. Geen gesprekspartner beschikbaar? Doe een rollenspel en markeer het als oefening. Een voornemen telt niet als uitgevoerd gesprek. Pas het richtaantal aan je tijd en toegang aan.

Praktijkexamenscores zijn zelfbeoordelingen; de website beoordeelt de inhoud niet onafhankelijk. Alleen bewaarde versies worden na herladen hersteld. Maak een export via Instellingen. Nieuwe praktijkexamenpayloads vereisen de MP03-app; oude MP01/MP02-backups blijven in deze app bruikbaar.

## Marketing Lab gebruiken

Kies één focusventure. Laad desgewenst per werkblad het duidelijk fictieve voorbeeld, pas het aan en bewaar bewust. Een opgeslagen plan is geen uitgevoerde campagne of gevalideerde klantvraag. Werkbladen hebben een expliciete zelfreview en geen eigen XP. Neem één bewaard werkblad via het Venturelogboek over als observatie bij de passende weekmissie en vul interpretatie/vervolgstap zelf aan.

De funnelcalculator bewaart geen open rekeninvoer en installeert geen tracking. Leeg betekent onbekend; nul in een noemer is niet-berekenbaar. Dezelfde cohortdefinities en perioden zijn nodig. [Fictief concept-experiment](examples/marketing-experiment.md), [opslagcontract](docs/MP04-STORAGE.md), [inhoudsreview](docs/MP04-CONTENT-REVIEW.md).

## Product Lab gebruiken

Kies een focusventure, leg een probleem en aannames vast en bewaar een klein proefplan vóór je een resultaat noteert. Bij wijziging van criteria vraagt het lab een reden en bewaart het de eerdere versie. Een besluit verwijst naar één oorspronkelijke planversie en bevat tegenbewijs. Doorgaan, aanpassen en stoppen zijn gelijkwaardige keuzes; niet-uitgevoerd blijft plan.

Prijs- en cohortmodellen houden onbekenden open en geven geen optimale prijs of fitpercentage. De Werkbank-voorbeelden zijn fictief. [Twee oefenuitkomsten](examples/product-validation.md), [opslagcontract](docs/MP05-STORAGE.md), [inhoudsreview](docs/MP05-CONTENT-REVIEW.md). Werkelijke probleemhinder, toegang, betalingscontext en herhaald nut vragen nog klantonderzoek.

## Finance Lab gebruiken

Kies een focusventure, laad eventueel het fictieve voorbeeld en controleer perioden, bron en kostenafbakening. Vul getallen als `1234,56` of `1234.56` in, zonder duizendtalseparatoren. Leeg blijft onbekend. Tabs delen de open invoer; bewaar vóór navigatie, herladen of venturewisseling. Een geladen voorbeeld is pas na bewaren opgeslagen.

Bruto en bijdrage gebruiken verschillende kostenpakketten. Payback gebruikt bijdrage vóór acquisitie, geen omzet. De levensduuroefening veronderstelt expliciet blijven en betalen. Het weekschema is een aparte planning; onbekende kasweken worden niet nul. De bedragen zijn EUR exclusief belastingen en andere expliciete vereenvoudigingen. Geen bankintegratie of professionele financiële goedkeuring. [Mini-administraties en handcontrole](examples/finance-administration.md), [opslag-/rekencontract](docs/MP06-STORAGE.md), [inhoudsreview](docs/MP06-CONTENT-REVIEW.md).

## Systemenwerkplaats gebruiken

Kies één focusventure en één werkblad. Laad eventueel het duidelijk fictieve voorbeeld en bewaar bewust vóór wisselen of navigeren. Concept mag onvolledig zijn; “zelfreview ingevuld” vereist beschreven velden en betekent geen uitvoering of onafhankelijke goedkeuring. Evaluatiegevallen beginnen niet-uitgevoerd; een oordeel telt pas met een beschreven resultaat. Er is geen model, workflow of betaalde dienst aangesloten.

Vergelijk handwerk, regels, scripts en AI pas na observatie van het proces. Het negatieve waardevoorbeeld telt controle, herstel, onderhoud en opzet mee. Begin met drie handmatige observaties van een kleine niet-gevoelige taak; wijzig nog geen echt bedrijfsproces. [Fictieve SOP en observatieopdracht](examples/systems-sop.md), [evaluatieset](examples/systems-evaluation.json), [opslagcontract](docs/MP07-STORAGE.md), [inhoudsreview](docs/MP07-CONTENT-REVIEW.md).

## Besliswerkplaats gebruiken

Leg een kleine keuze vóór de uitkomst vast met doel, opties, bewijs, aannames, trade-off, signalen en reviewdatum. Een bewaard werkblad is onveranderlijk; nieuwe informatie komt in een nieuwe snapshot of aparte review. Een concept kan onvolledig zijn; een review vraagt een eerder volledig besluit. Ready is zelfreview, geen onafhankelijke goedkeuring.

Koppel eventueel eerder bewaarde marketing-/product-/financeversies van dezelfde venture. De oorspronkelijke bronversie blijft leesbaar als het lab later verandert. Bespreek in de review proceskwaliteit en uitkomst apart. Gebruik solo-rollen en expliciet niet-groeien wanneer passend. Een bereikte reviewdatum toont alleen lokaal een label. [Besluitcyclus en weekvraag](examples/leadership-decision-cycle.md), [opslagcontract](docs/MP08-STORAGE.md), [inhoudsreview](docs/MP08-CONTENT-REVIEW.md).

## Allocatiewerkplaats gebruiken

Kies een focusventure, laad één van de drie fictieve varianten en vergelijk vier exclusieve alternatieven op extra netto kasstromen, tijd en kasruimte. Geef rente en kasstromen dezelfde periode. Eén tot drie perioden, geen IRR of terminalwaarde. De NPV-/PV-band omvat alleen de drie ingevulde scenario’s en is geen volledige bedrijfswaardering of kansband. Kascontrole ziet t=0 en periode-einden, geen tussentijdse tekorten.

Bewaar memo of diligencecanvas bewust vóór wisselen. Koppel eventueel een eerder volledig Leadership-besluit. De actuele allocatie-invoer is wijzigbaar; eerdere bewaarde events blijven in de JSON-backup. Tekstdownload bevat huidige geldige invoer en is geen herstelbestand. Neem een memo bewust over als ventureobservatie; geen lab-XP of automatische investering. [Drie keuzes en handcontrole](examples/capital-allocation.md), [model-/opslagcontract](docs/MP09-STORAGE.md), [inhoudsreview](docs/MP09-CONTENT-REVIEW.md).

## MP10 gebruiken

Open `/practice/` voor veertien cases met filters. Bereid je reactie voor, kies een pad en bewaar reflectie plus zelfreview. Replay geeft geen dubbele XP. `/mentor/` biedt vaste begeleide reflectie, met optionele venture-/leskoppeling. `/ventures/overview/` bundelt expliciet gekoppeld werk en een bevestigde weekbrief. Open invoer bewaren vóór navigatie. [Verificatie](docs/MP10-VERIFICATION.md), [opslag](docs/MP10-STORAGE.md), [AI-grens](docs/MP10-AI-BOUNDARY.md). AI is optioneel en niet gebouwd; MP11 blijft gepland.
