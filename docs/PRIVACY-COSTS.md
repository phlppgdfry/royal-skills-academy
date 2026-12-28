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
| Hosting | GitHub Pages, publieke projectrepository onder phlppgdfry; geen nieuwe betaalde dienst aangeschaft | Bestaande accountvoorwaarden en gebruikslimieten blijven van toepassing. |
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

## Hostingafwerking 0.11.3

GitHub Pages serveert de publieke website en ontvangt gewone HTTP-verzoeken; onder meer IP-adressen worden voor beveiliging gelogd. De app verstuurt geen leerinvoer of voortgang naar GitHub. Browseropslag blijft per origin; github.io-projecten onder dezelfde accountnaam delen die origin. Geen padscheiding, automatische sync of serverbackup. Voor de verhuizing is expliciete JSON-export/import nodig. Zie [hosting en bewaren](GITHUB-PAGES.md) en de [hostdocumentatie](https://docs.github.com/en/pages/getting-started-with-github-pages/what-is-github-pages#data-collection).

## Automatische concepten — 0.11.4

Ook onafgewerkte tekst staat nu in lokale browseropslag en de JSON-backup. Verwerk daarom dezelfde privacyzorg als bij ingediende notities. Concepten zijn niet versleuteld, worden niet extern verstuurd en kunnen in Instellingen afzonderlijk worden gewist. De bestaande 1 MB-herstelgrens geldt inclusief concepten; zie [conceptopslag](DRAFTS-0.11.4.md).
