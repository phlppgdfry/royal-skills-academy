# Privacy, opslag en kosten

**Aanbeveling voor de persoonlijke MVP.** Geen volledige juridische analyse of financieel advies.

## Gegevens

Curriculum en generieke oefencases mogen in de repo. Persoonlijke reflecties, namen, omzet en klantinformatie blijven in browseropslag of een aparte privémap. Browseropslag is niet versleuteld; iemand met toegang tot hetzelfde browserprofiel kan die gegevens mogelijk lezen. Wisgedrag, privémodus, domeinverandering en browserproblemen kunnen data verwijderen of onbereikbaar maken. Exporteer regelmatig.

Geen externe analytics, account of automatische sync. Een lokaal opgeslagen les betekent niet dat alle websitebestanden offline gecachet zijn. Vul geen medische of andere gevoelige klantgegevens in. Gebruik fictieve namen en samenvattingen.

Imports zijn tekstdata met limieten; geen scripts, executable MDX of raw HTML verwerken. Inhoud uit de repo is vertrouwd, maar nieuwe externe teksten worden inhoudelijk en technisch gecontroleerd.

## AI later

Laat vóór een server-AI-call zien welk tekstdeel wordt verstuurd en naar welke provider. Minimaliseer persoonsgegevens. Geen API-secret in de browser. Providerretentie en gebruiksvoorwaarden opnieuw controleren na providerkeuze; dit dossier claimt geen specifieke retentieregel. Bewaar standaard geen volledige gesprekstekst in serverlogs.

## Kostenmodel

| Onderdeel | MVP | Latere trigger |
|---|---|---|
| Lokaal ontwikkelen/leren | Geen verplichte nieuwe betaalde service | Eigen computer, internet en bestaande tooling hebben wel kosten. |
| Hosting | Optioneel, geen aanbieder of tarief vastgelegd | Kies actuele voorwaarden bij publicatie. |
| AI | Uit | Activeren na nuttigheidstest en budgetkeuze. |
| Database/auth | Uit | Werkelijk benodigde sync of meerdere gebruikers. |
| Menselijke feedback | Optioneel | Bij inhoud die externe expertise nodig heeft. |

Modelkosten = inputtokens/1.000.000 × inputtarief + outputtokens/1.000.000 × outputtarief; tel eventuele andere providerkosten apart. Tarieven zijn variabel en worden pas bij keuze opgehaald. Aanbevolen eerste AI-maandlimiet: €10 als voorlopige voorkeur, **niet** een door gebruiker goedgekeurde uitgave. Een harde limiet vereist serverquota/administratie, niet alleen een melding op het dashboard.

## Reset en herstel

Export vóór reset aanbieden, bevestiging voor lokaal wissen. Corrupte opslag nooit automatisch vervangen door leegte. Een nieuwe hostingorigin heeft eigen browseropslag; importeer expliciet. De app mag geen persoonlijke exportbestanden committen of publiceren.

## MP10 — gerealiseerde lokale scope

Scenario’s, begeleide reflectie en weekbrief werken lokaal. Nieuwe optionele practice-payload en gereserveerde guidance-notities behouden bestaande data; geen extra mentor-/weekbrief-XP. Alleen expliciete venturekoppelingen worden gebundeld. Hosting blijft statische export, geen provider/dataverzending of nieuwe servicekosten. Zie [opslagcontract](MP10-STORAGE.md), [verificatie](MP10-VERIFICATION.md) en [optionele AI-grens](MP10-AI-BOUNDARY.md).

## MP11

Zoeken doorzoekt alleen gepubliceerde inhoud. Portfolio-download begint zonder venturenamen/private tekst en vereist een preview; bewuste opt-in kan eigen bronnen, bewijs en memo’s uit alle ventures opnemen. Geen automatische anonimisering. JSON-backup blijft nodig voor herstel. Geen nieuwe betaalde dienst, dataverzending of AI-runtime.
