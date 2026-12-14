# MP09 — allocatiewerkbladen en modelcontract

De key `royal-skills.progress.v1`, schemaVersion 1 en formatVersion 1 blijven behouden. Werkbladen gebruiken bestaande `reflection-saved`-events en actuele notities met gereserveerd `capital-lab:<UUID>`. Geen nieuw top-level veld, eventtype, lab-XP of externe verbinding.

## Betekenis en validatie

Strikt versie-1 JSON: recordId, ventureId, worksheet allocation/diligence, practice/real, draft/ready, context/bron, periode en renteperiode, perioderente in procenten, horizon 1–3, kas/buffer, vier alternatieven, drie diligencevragen, optionele besluitreferentie en memo/zelfreview. Volledige JSON maximaal 4000 tekens. Grote context/memovelden maximaal 180, zelfreview 160; alternatiefrisico/aannames 80, naam 40, diligencevelden 60 en eigenaar 40. Alleen geldige ISO-kalenderdatums.

Numerieke invoer maximaal twee decimalen, eindig en absoluut maximaal 1 miljard. Initieel geld, kas, buffer en uren niet-negatief; periodieke kasstromen en voet kunnen negatief. Leeg betekent null/onbekend, nul is expliciete invoer. Geen duizendtallen, exponentnotatie, NaN of Infinity. Geen verborgen financiële invoer in diligence of diligenceregels in allocatie.

Concepten mogen onvolledig zijn. Ready vraagt context, bron en onderbouwde zelfreview. Allocatie vraagt daarnaast vier benoemde alternatieven met inzet/uren, alle gekozen scenario-perioden, risico/aannames, kas/buffer, keuze, reden, afwijzingen, onzekerheid, signalen en reviewdatum. Ready weigert ongelijke perioden, voet ≤ −100% of >10000%. Diligence vraagt ieder bewijsverzoek, ontbrekend gegeven, rode vlag, stopcriterium en oefenrol. Ready is geen professionele goedkeuring.

## Rekenmodel

`NPV = -initial + som(CF_t/(1+r)^t)`, r als fractie per gekozen periode. De UI gebruikt procenten. Initiële inzet op t=0, overige extra netto kasstromen op periode-einden, EUR exclusief belastingen. Periodemix geeft onbekend, geen stille omzetting. De bestaande gecontroleerde NPV-functie wordt hergebruikt; scenario’s en referentiefixtures doorlopen dezelfde wrapper. Weergave rondt af op twee decimalen, berekening niet tussentijds.

Vier wederzijds exclusieve alternatieven, drie scenario’s per optie. NPV-band en PV-band zijn uitsluitend minimum–maximum van ingevulde scenario’s, geen kansverdeling. Eén onbekend scenario houdt de band onbekend. PV omvat uitsluitend gemodelleerde projectstromen, geen volledige bedrijfswaardering. Geen IRR of terminalwaarde; latere werkelijke waarde is daarmee niet bewezen nul. Gevoeligheid wijzigt de voet met −5/0/+5 procentpunten bij gelijkblijvende basisstromen. Eén illustratieve voet voor alle opties is geen risicokalibratie.

Kascontrole toont startkas min initiële inzet en daarna cumulatieve downside-stromen. Minimum omvat t=0 en ieder periode-einde. Een ontbrekende kasstroom maakt het minimum onbekend. Geen tussentijdse tekorten of niet-ingevoerde bedrijfsverplichtingen zichtbaar. De eigen kasgrens is een aanname, geen professionele norm. Uren staan afzonderlijk, geen verzonnen geldwaarde of automatische rangschikking.

## Historie, koppeling en export

Het actuele allocatie-/diligenceblad is wijzigbaar; iedere expliciet bewaarde versie blijft als reflection-event in de volledige backup. De UI herstelt het actuele blad, geen volledige allocatiehistorieviewer. Voor een definitieve onveranderlijke afweging gebruik je bewust het Leadership-beslislogboek; de app maakt dat besluit niet automatisch.

De optionele decisionEventId moet wijzen naar een eerder volledig Leadership-besluit van dezelfde venture: eerdere arraypositie en tijdstip, worksheet decision en ready. Een onbekende, toekomstige, andere-venture of conceptreferentie faalt vóór mutatie. De oorspronkelijke afweging blijft leesbaar. Actuele notitie moet overeenkomen met de laatste bewaarde eventtekst; venture moet bestaan.

De zelfstandige tekstdownload bevat de huidige geldige invoer: alle alternatieven, kasstromen, inzet/uren, aannames, keuze, afwijzingen, onzekerheid en herziening. Downloaden bewaart geen nieuwe eventversie en is geen herstelbestand. Instellingen exporteert alle historie als JSON, inclusief eerdere academies/labs. Nieuwe context import getest met identieke voortgang. Oudere backups blijven bruikbaar in deze app; nieuwere exports hoeven niet in oudere apps te werken.

Venture-overdracht vult alleen de open observatietekst. Kies zelf missie en fictief/werkelijk bewijs; geen automatische indiening of XP. Geen echte documenten opgevraagd, accounts benaderd, transacties of financieringsaanvragen. Invoer blijft tekst/data, zonder raw HTML of eval. Browseropslag is niet versleuteld; gebruik synthetische of geanonimiseerde gegevens.
