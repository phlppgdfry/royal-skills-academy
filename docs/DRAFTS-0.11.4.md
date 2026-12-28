# Automatische concepten — 0.11.4

28 december 2026. De bestaande v1-opslag krijgt één optioneel veld `drafts`. Oude voortgang en oude JSON-backups worden zonder invullen of extra leeracties ingelezen. Bestaande les-, vraag-, antwoord-, venture- en event-ID’s blijven gelijk.

## Gedrag

Invoer wordt bij iedere wijziging synchroon bewaard via dezelfde beveiligde voortgangsstore. Geen debouncevenster waarin een laatste wijziging nog op een timer wacht. Hydratatie en het bezoeken van een pagina schrijven niets. Een lege app blijft leeg, met nul resultaten en nul XP.

Gedekt: lesquizzen en les-/casereflecties; examenkennis, retries en praktijkzelfreview; scenario-voorbereiding, gekozen pad en onafgewerkte zelfreview; halve arenaronden; capstone per fase en venture; de zes labs, rekeninvoer en werkbladselecties; ventureprofiel/baseline, missiegebonden bewijs, weekreview en weekbrief; begeleide reflectie en herhaalantwoord. Zoekfilters zijn geen leerconcepten. Bestanden, portfolio-privacytoestemming en import-/weekbriefbevestigingen worden niet automatisch aangevinkt.

Concepten geven geen events, notities, scores, beoordeling, afgeronde fasen of XP. Alleen bestaande knoppen voor bewust indienen doen dat. Een bevestigde vastlegging ruimt de bijbehorende conceptvelden op. Een kennisretry wist een onafgewerkte praktijktekst niet. Scenario’s herstellen uitsluitend een pad langs geldige randen van de betreffende scenario-engine; herstel voert geen nieuwe keuze of voltooiing uit.

Scopes scheiden lessen, werkbladen, ventures, missies, weken en capstonefasen. Bij wisselen worden de passende conceptvelden hersteld. Een bewust nieuw werkblad/reset mag na bevestiging een huidig concept vervangen. Instellingen kan uitsluitend automatische concepten wissen; ingediende resultaten en bewijs blijven behouden.

## Opslag en backup

Iedere context bevat `scope`, `updatedAt` en maximaal 32 JSON-gecodeerde velden. De JSON-waarden hebben begrensde lengte, diepte en collectieomvang; prototypevelden, ongeldige JSON en dubbele scopes worden geweigerd. Maximaal 512 contexten en dezelfde totale herstelbackupgrens van 1 MB. Tekst blijft inert en wordt nooit als HTML of code uitgevoerd.

De bestaande transactie bevat nu ook de concepten: één browseropslagsleutel, één gevalideerde vervangingsimport, één preview en één bevestiging. Geen tweede opslag die bij een gedeeltelijke import achter kan blijven. Concepten worden nooit automatisch verlopen of geruisloos verwijderd. Bij een import zonder concepten wordt bewust de volledige huidige voortgang vervangen, zoals vermeld in de preview.

Oude backups blijven leesbaar. Een nieuwe backup met `drafts` vraagt versie 0.11.4 of nieuwer; oudere appversies met een strikt oud schema kunnen die weigeren. Er is geen cloudsync, versleuteling of serverbackup. Alle projecten op dezelfde github.io-origin delen browseropslag; een mappad is geen afzonderlijke beveiligingsgrens.

Bij quota-, toegangs- of tabconflicten houdt de bestaande store het werk in het tabblad en toont een herstelmelding. Exporteer vóór sluiten. Als de 1 MB-grens een extra wijziging weigert, blijft de nieuwe invoer in het formulier met verlaatwaarschuwing; kopieer die tekst afzonderlijk en download ook je bestaande backup. Verlaat de pagina dan pas bewust. De app kan browserbeleid, gewiste sitegegevens of ontbrekende schijfruimte niet ongedaan maken.

## Controle

Negen aanvullende regressietests controleren herstel zonder XP, contextscheriding, oude/nieuwe backups, wissen zonder verlies van resultaten, behoud van praktijktekst bij kennisretry, quota, tabconflict, ongeldige concepten en veilige gedeeltelijke scenariopaden. De bestaande 124 tests blijven gelden. Werkelijke browserflows en reikwijdte staan in [de releasecontrole](RELEASE-0.11.4.md).
