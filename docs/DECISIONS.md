# Besluiten, risico's en aannames

| ID | Besluit / aanname | Reden | Herzien bij |
|---|---|---|---|
| D01 | Persoonlijk hulpmiddel eerst | Eigen gebruik is bekende context | Herhaald gebruik plus concrete externe vraag |
| D02 | Nederlands, EUR, Europe/Brussels | Gebruikerscontext | Werkelijke behoefte aan extra taal/markt |
| D03 | Zeven academies; eerste drie geïnspireerd op Tai Lopez | Herkenbare structuur zonder onjuiste toeschrijving | Inhoudelijke evaluatie |
| D04 | Next.js + lokale data; geen login | Lage operationele last | Sync of meerdere gebruikers nodig |
| D05 | Scenario's vóór vrije AI | Direct oefenen, voorspelbaar gedrag | Gebruik bewijst vraag naar vrije conversaties |
| D06 | Eén focusventure | Vermindert versnippering | Betrouwbare weekroutine |
| D07 | 52 weken is flexibel studiepad | Planning zonder kalenderdruk | Tijdsbesteding en voortgangsdata |
| D08 | Geen externe publicatie in voorbereiding | Huidige opdracht vraagt voorbereiding | Expliciete bouw/publicatieopdracht |
| D09 | Merk en naam ongecontroleerd | Geen noodzakelijke voorwaarde voor persoonlijk dossier | Publieke lancering |
| D10 | Markdown eerst, MDX pas bij noodzaak | Eenvoudige veilige content | Concrete interactiviteit die widgets niet bieden |
| D11 | MP01 is een statische Next.js-export met Node-previewserver | Geen runtimebackend nodig; eigen 404 afhandelen | Server-AI of accounts |
| D12 | MP01 gebruikt een Zod-contract en externe React-store | Valideerbare import en uitlezen vóór schrijven, zonder hydrationoverschrijving | MP02-uitbreiding met migratiebeleid |
| D13 | Alleen de eerste scenarioseed publiceren | Kleinste volledige leercyclus; drie overige seeds blijven research/voorbereiding | MP03/MP10 |
| D14 | ESLint 10 met directe TypeScript-, Hooks- en Next-plugins | De samengestelde Next-lintconfig trok oudere plugins met incompatibele peer-ranges binnen; directe plugins geven een consistente dependencyboom | Nieuwe lintbehoeften |
| D15 | MP02 breidt v1 additief uit, zonder herschrijvende migratie | Geen nieuwe verplichte top-levelvelden; oude exports moeten identiek blijven | Een incompatibele volgende opslagversie |
| D16 | Eén gepubliceerde weekmissie en drie concepten als basis voor de engine | Geen bulkcontent vóór MP03; jaarplan blijft een plan | MP03-inhoudsproductie |
| D17 | Tabwijzigingen geven een tijdelijke werkversie en expliciete herstelkeuze | Geen stil overschrijven of oncontroleerbare automatische merge | Werkelijk benodigde synchronisatie |
| D18 | Compacte backups en een gelijkwaardige schrijflimiet | Nieuwe appdata moeten binnen de importlimiet herstelbaar blijven | Uitbreiding naar andere opslagvorm |

## Risicoregister

| Risico | Signaal | Maatregel |
|---|---|---|
| Bouwen verdringt leren | Twee weken features, geen praktijkbewijs | Bouwpauze; Q01 en werkbladen gebruiken |
| Content lijkt af maar blijft oppervlakkig | Algemene theorie zonder dilemma of feedback | Publicatierubric en proef op nieuwe case |
| Gamification beloont klikken | Veel XP zonder toepassing | Unieke beloningen; kennis/praktijk gescheiden |
| Verlies lokale data | Geen recente export of originwissel | Exportflow vóór uitbreiding, hersteltests |
| AI geeft schijnzekerheid | Score zonder concrete observatie | Evidence verplicht, null bij tekort, zelfreviewfallback |
| Onjuiste bedrijfscontext | Voorbeeld klinkt als echte claim | Werkhypothese/fictief label en echte baseline vragen |
| Scope groeit ongeremd | Login, betalingen en agents vóór Queen | MP-grenzen en gebruikspoorten |
| Verouderde bron | Kanaaladvies zonder datum | Bronregister en gerichte refresh |
| Financiële calculator misleidt | Kosten/perioden onvergelijkbaar | Eenheden, scenario's, aannames en randgevallen |

## Geen blokkerende open vragen voor MP01

Standaardkeuzes: lokale persoonlijke versie, Nederlandse UI, Reviewell als aanpasbare oefencontext. Open keuzes voor later: werkelijk startniveau, beschikbare weektijd, focusventure, gewenste host, provider, budget en commerciële ambitie. Niet voor elk van die keuzes de voorbereiding stilleggen.

## MP03 — Queen-uitwerking

- D13/D16 zijn voor Queen opgevolgd: twaalf gepubliceerde lessen, vier modules, vier missies en alle vier oorspronkelijke scenario-ID's. Q01, quizversie en oorspronkelijke eerste scenariopaden blijven stabiel. Het jaarplan blijft een plan; de registry is de bron voor gepubliceerde beschikbaarheid.
- Examens worden een geregistreerd contenttype. De bestaande v1-eventvariant `exam-submitted` krijgt een optioneel `practical`-veld. Oude events zonder dat veld blijven identiek inleesbaar. Dezelfde opslagkey en exportversie blijven gelden; de oudere MP02-app kan de nieuwe praktijkpayload niet lezen. Gebruik de huidige app voor zulke backups.
- Praktijk is expliciete zelfreview: vijf 0–4-scores met tekstbewijs/observatie, oorspronkelijke reactie en verbetering. Richtdrempels zijn een hulpmiddel. Geen model dat vrije tekst objectief beoordeelt, geen certificaat en geen examen-XP. Elke opgeslagen versie blijft zichtbaar; alleen bewaarde invoer herstelt na herladen.
- Werkbladen worden bij de statische build uit dezelfde Markdowntemplates gerenderd en als download aangeboden. Geen tweede kopie van het werkblad onderhouden.
- Vandaag hervat een onafgemaakte les, biedt verschuldigde herhaling aan, daarna een weekmissie bij afgeronde modulelessen en vervolgens de volgende les. Leesroutes zijn niet vergrendeld. De examenlink blijft altijd bereikbaar vanuit Queen.

## MP04 — King en Marketing Lab

- De gebruiker vroeg expliciet door te gaan. Er was geen eigen gebruiksreview aangeleverd; dit is als ontbrekende input genoteerd in de inhoudsreview. Geen gebruikersfeedback of leerresultaten verzonnen.
- Vier marketingwerkbladen gebruiken strikt gevalideerde JSON in de bestaande notitie-/reflection-events. Geen nieuwe top-levelvelden of migratie van oude Queen-data. Stabiele record-UUID's houden ook lange venture-ID's bruikbaar binnen het v1-ID-contract. Zie MP04-STORAGE.md.
- Concepten mogen open velden hebben; “alle planvelden ingevuld” is geen inhoudelijke goedkeuring. Labwerk heeft geen eigen XP-systeem. Praktijkbewijs vraagt een afzonderlijke gebruikersactie.
- Funnelberekeningen vereisen zichtbare definities en gelijke perioden in een genest cohort. Onbekend blijft null; noemer nul is niet-berekenbaar. Geen attributie, voorspelling of statistische toets.
- Dezelfde examencomponent en resultaatlogica ondersteunen nu Queen en King met eigen content/rubric. Lesnavigatie blijft binnen de academy en eindigt bij het bijbehorende examen. Beschikbare routes blijven vrij toegankelijk.
- Geen publicatie, mail, advertentie, prospectscraping of tracking toegevoegd. Een concreet fictief experiment is bewaarbaar in het lab en beschreven in examples/marketing-experiment.md.

## MP05 — Emperor en Product Lab

- Vijftien lessen volgen weken 9–13, met vijf missies, cases en één examen op dezelfde registry/engine. Geen nieuw ventureproduct bouwen in deze fase.
- Productwerk gebruikt bestaande v1-notities en reflection-events met een strikt eigen type. De zesde tab Retentie vult de vijf gevraagde productwerkbladen aan voor de expliciete cohortopdracht.
- Bij een criteriumwijziging: nieuwe versie, datum en reden. Besluiten verwijzen naar een specifiek eerder volledig plan; oude resultaten veranderen niet mee. Het lokale zelfrapportagelog is geen onafhankelijk auditbewijs.
- Niet-uitgevoerd blijft plan. Gunstige en ontkrachtende voorbeeldresultaten zijn expliciet alternatieve fictieve scenario's. Doorgaan, aanpassen en stoppen zijn gelijkwaardig en leveren geen extra lab-XP op.
- Aannameprioriteit is een transparante eigen formule; prijsmodel geeft alleen bekende bijdrage vóór overige kosten; retentie gebruikt vaste cohorten en volledige gelijke vensters. Geen automatisch optimale prijs of fitpercentage.
- Geen klantdata opgehaald, campagne gestart of betaling aangevraagd. Oude Queen/King-voortgang blijft behouden. Werkelijke probleemhinder, toegang, betalingscontext en herhaald nut blijven onderzoeksvragen.

## MP06 — 7 december 2026

Finance Lab deelt de bestaande v1-notitie-/exportengine. Eén financieel rekenblad houdt drie vergelijkbare scenario's, dertien kasweken en memo samen. Geen apart financieel accountsysteem; modellen zijn bewust begrensd. COGS is hier volledig variabel; overige variabele kosten staan apart en acquisitiekosten worden niet dubbel naast resultaatkosten afgetrokken. De complete lesadministratie, afzonderlijk acquisitiecohort en losse lab-stressaannames zijn expliciet gescheiden.

NPV is als extra rekenoefening opgenomen omdat de vastgelegde acceptatiefixtures dit vereisen. Integercenten voorkomen een te hoge break-evenafronding door binaire decimalen. Ratio's blijven voldoende precies tot weergave. Nederlandse invoer is ondubbelzinnig, onbekenden blijven null, periodewijziging rekent niet automatisch om. Opgeslagen concepten hoeven nog niet volledig berekenbaar te zijn. Zie [opslag en formules](MP06-STORAGE.md).

## MP07 — 9 december 2026

Zeven compacte werkbladen binnen dezelfde lokale v1-engine. Geen workflow-builder, betaalde modellen, agents of live integraties. Vaste droge-proefpaden maken dubbele triggers, onbekende timeoutuitkomst, gedeeltelijk succes en stop bespreekbaar zonder vrije tekst uit te voeren. Een plan krijgt geen uitvoeringsclaim.

Concepten mogen onvolledig blijven; ready is expliciet tekstuele zelfreview, geen uitvoering. Tien evaluatiegevallen zijn een oefenminimum; resultaten beginnen niet-uitgevoerd en oordelen tellen alleen mét beschrijving mee. De bron ondersteunt de algemene risicoafweging; geen universele AI-geschiktheidsscore. Het waardemodel telt controle/herstel/onderhoud/opzet mee en bevat bewust een negatief voorbeeld. Zie [contract](MP07-STORAGE.md).

## MP08 — 13 december 2026

Leiderschapswerkbladen zijn onveranderlijke snapshots binnen dezelfde v1-engine. Dit geldt ook voor concepten: nieuwe informatie vraagt een nieuw werkblad of review, zodat de interface geen latere aannames als oorspronkelijk presenteert. Een review koppelt één eerder volledig besluit; proceskwaliteit en uitkomst staan apart. De lokale geschiedenis bewijst geen onafhankelijke waarheid.

Bewijslinks gebruiken oorspronkelijke marketing-/product-/finance-eventversies en tonen een leesbare samenvatting. Vijf kwalitatieve premortemrisico's krijgen geen schijnscore. Vier vaste keuzeoefeningen ondersteunen meerdere verdedigbare keuzes zonder AI. Een solo-variant en niet-groeien zijn volwaardige routes. [Exact contract](MP08-STORAGE.md).

## 2026-12-14 — MP09: beperkte projectallocatie

Hergebruik van de gecontroleerde NPV-functie met expliciete periodevergelijking; geen automatische renteomzetting, IRR of terminalwaarde. Vier exclusieve keuzes en drie scenario’s, horizon 1–3 perioden. PV-range is projectwaarde binnen die horizon, geen volledige bedrijfswaardering of kansband. Eén fictieve voet is geen risicokalibratie. Kascontrole omvat t=0 en periode-einden; tijd blijft apart.

Capital-werkbladen zijn wijzigbaar met eerdere reflection-events in de backup; definitieve onveranderlijke besluiten blijven een aparte bewuste Leadership-handeling. Optionele verwijzing naar eerder volledig besluit, geen nieuw top-level opslagschema. Standalone memo-TXT bevat huidige geldige invoer; volledige JSON-backup dient voor herstel. Geen automatische rangschikking of zakelijke uitvoering. MP10 blijft afzonderlijk gepland.

## MP10 — gerealiseerde lokale scope

Scenario’s, begeleide reflectie en weekbrief werken lokaal. Nieuwe optionele practice-payload en gereserveerde guidance-notities behouden bestaande data; geen extra mentor-/weekbrief-XP. Alleen expliciete venturekoppelingen worden gebundeld. Hosting blijft statische export, geen provider/dataverzending of nieuwe servicekosten. Zie [opslagcontract](MP10-STORAGE.md), [verificatie](MP10-VERIFICATION.md) en [optionele AI-grens](MP10-AI-BOUNDARY.md).

## MP11 — 17 december 2026

De zeven academies blijven apart; integratie en capstone zijn twee aanvullende leerpaden in dezelfde registry. Geen achtste/negende academy-examen of gewijzigde slaagdrempel. Arena gebruikt drie vaste fictieve ronden en geeft geen XP. Capstone bewaart expliciete fasesnapshots binnen v1 reflection-events, met een onderbouwde stop als volwaardige uitkomst. Nieuwe veldlimieten passen binnen het bestaande backupcontract.

Portfolio is Markdown met verplichte preview en standaard zonder private tekst. Opt-in neemt eigen dossierinhoud bewust op; dat is geen automatische anonimisatie of herstelbackup. Zoekfunctie gebruikt alleen gepubliceerde repo-inhoud, zonder externe service of zoekindex van privénotities. Geen nieuwe dependencies, hosting of AI-runtime. Definitieve licentiekeuze en externe publicatie blijven open; de lokale implementatie is afgerond.

## Eindafwerking — 0.11.1

Capstoneversies volgen de oorspronkelijke eventvolgorde; de volgorde van notities in een backup bepaalt geen uitslag. Een eerdere fase die na de verdediging wordt bewaard vraagt expliciete herbevestiging van fase vier. De bestaande score blijft historisch leesbaar; geen schema- of drempelwijziging. Masterysnapshots kunnen niet onder hetzelfde record-ID worden herschreven.

Kennis en praktijk tellen als afzonderlijke examenhistorieken. Een nieuwe kennispoging wist een eerder bewaarde praktijkzelfreview niet. Quizantwoord-ID’s, correcte opties, XP en inhoudsversies blijven stabiel; uitsluitend de uitleg bij de 99 MP11-vragen is concreter gemaakt.

Openwerkbescherming gebruikt bevestiging bij links en expliciete fase-/resetacties, plus de browserwaarschuwing bij herladen/sluiten. Dit is geen automatische bewaring. Ook tijdelijk sessiewerk vraagt een export vóór het tabblad verdwijnt.

## Context en afronding — 19 december 2026

De volgende actie draagt een expliciet type en leerpad-ID. Een niet-lesactie gebruikt geen terugval naar Queen of de status van Q01. Herhaling toont het gezamenlijke bereik; missies en examens tonen hun eigen domein. Een afgeronde capstone leidt pas naar portfolio nadat eerdere open leeracties zijn afgehandeld; verschuldigde herhaling behoudt prioriteit. De keuze blijft per actieve venture. Voortgang en Exam Center gebruiken dezelfde afzonderlijke kennis-/praktijkhistoriek. Er wijzigen geen IDs, opslagvorm, scores, drempels of XP.

## 0.11.3 — GitHub Pages, 20 december 2026

De gebruiker heeft publicatie onder het bestaande GitHub-account opgedragen. Het aangemelde account is `phlppgdfry`; een publieke projectrepository host dezelfde statische app. De build neemt `NEXT_PUBLIC_BASE_PATH` op; Next Link prefixeert routes, gewone downloadankers krijgen dezelfde prefix expliciet. De workflow publiceert uitsluitend na handmatige start en geslaagde checks. Geen account, database, analytics of nieuwe dependency.

De v1-opslagsleutel blijft stabiel. Voortgang leeft per browserorigin, zonder padscheiding; dit is nu expliciet uitgelegd voor github.io-projecten. Verhuizen naar een andere origin verloopt via bestaande preview/bevestiging van JSON-import. Publieke hosting verandert de vertrouwelijkheid van browserinvoer niet in een cloudbackup. GitHub ontvangt normale hostingverzoeken. Geen nieuwe licentie toegekend.

## 0.11.4 — concepten en eindredactie, 28 december 2026

De gebruiker koos automatische conceptopslag en de volledige redactionele controleronde. Concepten zijn een optioneel veld in de bestaande voortgangstransactie, zodat import/export geen twee opslagbestanden gedeeltelijk kan vervangen. Direct bewaren per wijziging; geen automatische voltooiing, beoordeling of XP. Geen expiratie of stille verwijdering. Bestanden en bevestigingen blijven bewust. Het strikte oude schema kan een nieuwe backup met concepten weigeren; de nieuwe app blijft oude backups lezen.

De 156 lessen en 468 vragen zijn systematisch gecontroleerd, met gerichte herformulering van verklaringen, specifieke valkuilen en onduidelijke vragen. Bestaande antwoord-ID’s en beoordelingsregels zijn behouden. Het dekkingsoverzicht is controleerbaar en wordt niet voorgesteld als onafhankelijke vakexpertaudit. Geen nieuwe dependency of dienst. GitHub Pages blijft de reeds geautoriseerde publicatiehost.
