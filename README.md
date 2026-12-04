# Royal Skills Academy — voorbereidingspakket

**Status: voorbereiding gereed; leerapp nog niet gebouwd.** Voorbereid op 3–4 december 2026. Taal: Nederlands (België), met gangbare Engelse vaktermen. Alle productkeuzes zijn aanbevelingen; aantallen en planning zijn werkhypotheses.

Een persoonlijke ondernemersopleiding waarin je leert verkopen, vraag creëren, producten valideren en zakelijke beslissingen onderbouwen. Je eigen onderneming dient als praktijkomgeving. De eerste gebruiker ben jij; een publieke SaaS-versie is een latere mogelijkheid die nog gevalideerd moet worden.

## Begin hier

Lees alles in het zelfstandige [DOSSIER.html](DOSSIER.html), ook zonder internet. Dit is een leesdocument met navigatie, geen werkende leerapp. De prompts zijn daarnaast gebundeld in [MASTERPROMPTS-01-11.md](MASTERPROMPTS-01-11.md).

1. Lees [START-HERE.md](START-HERE.md).
2. Bekijk [ROADMAP.md](ROADMAP.md) en [CURRICULUM.md](CURRICULUM.md).
3. Open [master-prompts/README.md](master-prompts/README.md).
4. Laat je coding agent **alleen MP01** uitvoeren. Ga na de eerste werkende leercyclus daadwerkelijk leren en oefenen.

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

Dit dossier, elf volledige masterprompts, een jaarcurriculum als plan, een originele voorbeeldles, scenario's, rekenvoorbeelden, werkbladen en een controleprogramma voor het pakket. Gebruik `python3 scripts/verify_packet.py` voor de controle van bestanden, verwijzingen en curriculumgegevens.

Met `python3 scripts/build_packet.py` bouw je het leesdossier, de promptbundel en een ZIP in de bovenliggende map opnieuw. De ZIP bevat geen Git-historiek, privésleutels of ruwe researchcache. De standaard Pythonbibliotheek volstaat; er is geen installatie nodig voor deze twee scripts.

## Wat nog gebouwd of geschreven moet worden

De Next.js-app, interactieve voortgang, overige volledige lessen, werkende labs en examens. MP01–MP11 beschrijven die uitvoering. Er is geen AI-provider aangesloten, geen externe repository aangemaakt en geen website gepubliceerd. De eerste versie heeft geen betaalde API nodig.

## Werkritme

Voorstel: vijf leerdagen per week, circa 60 minuten per dag. Platformwerk wordt apart geboekt en krijgt maximaal 20% van je totale Academy-tijd. Een experiment dat een idee ontkracht kan een uitstekend leerresultaat zijn. Omzet is een zakelijke indicator, geen garantie of cijfer voor je waarde als ondernemer.
