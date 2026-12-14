# Bronhaven — fictieve allocatie en handcontrole

Eigen oefencase, geen echte onderneming, marktrente, investering of buffernorm. EUR exclusief belastingen, twee jaarlijkse eindkasstromen, initiële inzet op t=0; fictieve discontovoet 10% per jaar. Geen rest-/terminalwaarde of IRR. Extra netto kas tegenover de nuloptie, tijd apart.

| Optie | Inzet EUR | Opzeturen / uren per jaar | Base jaar 1 / 2 | Upside | Downside |
|---|---:|---|---|---|---|
| Nieuwe proef | 1000 | 20 / 10 | 600 / 600 | 800 / 800 | 300 / 300 |
| Bestaande levering verbeteren | 300 | 6 / 3 | 250 / 250 | 350 / 350 | 50 / 50 |
| Buffer reserveren | 0 | 0 / 0 | 0 / 0 | 0 / 0 | 0 / 0 |
| Uitstellen/stoppen | 0 | 0 / 0 | 0 / 0 | 0 / 0 | 0 / 0 |

## Onafhankelijke handcontrole

Proef: `-1000 + 600/1.1 + 600/(1.1*1.1) = 41.3223140496`. EUR-weergave 41,32; verbetering 133,88. Proefscenario’s: -479,34 tot 388,43; PV van de stromen 520,66 tot 1388,43. Dit is alleen het bereik van deze drie aannames, geen zeker waarderingsinterval. Bij dezelfde positieve stromen geeft 5% een NPV van 115,65 en 15% -24,57. Gemengde stromen hoeven datzelfde gevoeligheidspatroon niet te volgen.

Nulrente: `-1000 + 600 + 600 = 200`. Negatieve stroom: `-500 + 200 - 100 = -400` bij nulrente. Rente -100%, niet-eindige input en maandstromen tegenover jaarvoet geven onbekend/niet-berekenbaar. Een ontbrekende kasstroom blijft onbekend, geen automatische nul.

## Drie verdedigbare oefenkeuzes

- **Reserveren:** startkas 2500, eigen grens 2000. De proef laat direct 1500 over, dus -500 ruimte; toekomstige positieve NPV herstelt die huidige beperking niet. Verbetering laat 2200 over en kan later passend zijn als bewijs/uren beschikbaar zijn. Reserveren is hier een tijdelijke keuze wegens onbekende vraag en verplichtingen. Herzie op 2027-01-03 of eerder bij bevestigde toegang en bruikbare kasinformatie.
- **Beperkt investeren:** variant met startkas 5000, dezelfde grens en stromen. Verbetering vraagt minder inzet en uren en laat 4700 over. Onder die fictieve aannames kies je optie 2. Nog te toetsen: extra ontvangsten en uitvoertijd. Reserve/uitstel blijven bij ander bewijs verdedigbaar; geen automatische rangorde op NPV.
- **Stoppen:** variant met expliciet nul extra toekomstige kas in beide uitvoeringsopties. Dit zijn fictieve aannames, geen ontbrekende gegevens die als nul zijn ingevuld. NPV proef -1000 en verbetering -300. Stoppen voorkomt verdere projectinzet binnen deze context; reserveren is financieel eveneens verdedigbaar. Het lab voorspelt de werkelijkheid niet.

Iedere variant bevat keuze, afgewezen opties, onzekerheid, herzieningssignalen en reviewdatum. Kascontrole omvat alleen t=0 en periode-einden; tussentijdse rekeningen, overige bedrijfsstromen en belastingen ontbreken. Geen volledige bedrijfswaardering of financieringsmodel.

## Diligence en besluitspoor

Vraag gericht hoe verwachte netto kas op de administratie aansluit, hoe overdraagbaar het werk is en welke integratiemiddelen ontbreken. Noteer per vraag ontbrekend bewijs, rode vlag, stopcriterium en oefenrol. Zonder echte stukken is dit een onderzoeksplan. Koppel optioneel een eerder volledig Leadership-besluit van dezelfde venture. Bewaar het werkblad; download huidige invoer als tekst en maak een volledige JSON-backup via Instellingen. Neem de memo alleen bewust over als ventureobservatie.

## Duinbrug — controle van de nieuwe examencase

Deze naslag staat buiten het examen; maak eerst je eigen reactie. Startkas 1800, eigen grens 1000, twee jaren en fictief 10%. A: `-900+550/1.1+550/1.21 = 54.5454545`; startkas 900, dus -100 onder de grens. B: `-200+180/1.1+180/1.21 = 112.3966942`; startkas 1600, ruimte 600. B-downside met nulstromen is -200, geen zekere uitkomst. A vraagt twintig opzeturen en acht per jaar; B vier en twee. C/D houden in dit model kasruimte met nul extra projectstromen.

Een beperkte B-investering kan met voldoende bewijs en uren passen; C reserveren tot dat bewijs beschikbaar is eveneens. Noem de gemiste optie, bewijsbehoefte, stop-/herzieningssignaal en reviewmoment. Een zelfscore bevestigt de waarheid van kasstromen niet.

Bronnen en claimgrenzen: [S29–S31](../docs/research/SOURCES.md). Modelcontract: [MP09](../docs/MP09-STORAGE.md).
