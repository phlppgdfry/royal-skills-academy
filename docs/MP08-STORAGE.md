# MP08 — onveranderlijke besluiten en reviewcontract

De key `royal-skills.progress.v1`, schemaVersion 1 en formatVersion 1 blijven behouden. Elk leiderschapswerkblad gebruikt `reflection-saved` plus een actuele notitie, gereserveerd `leadership-lab:<UUID>`. Geen nieuw eventtype, database, externe notificatie of lab-XP.

Strikt versie-1 JSON: recordId, ventureId, worksheet, practice/real, draft/ready, passende tekstvelden, zelfreview, referenceEventId, maximaal drie evidenceEventIds en vijf kwalitatieve risicoregels. Tekst maximaal 220 tekens, zelfreview 160; risico per tekstveld 80 en eigenaar 60. Volledige JSON maximaal 4000 tekens. Datumvelden zijn geldige ISO-kalenderdatums. Onbekende structuur, versie, verborgen risico's in andere bladen en dubbele bewijsreferenties worden geweigerd.

## Bewaren zonder stil herschrijven

Ieder bewaard leiderschapswerkblad is onveranderlijk, ook een concept of doel-/rollenblad. Een tweede event met dezelfde entity-ID mag de tekst niet veranderen. De UI blokkeert de invoer na bewaren en biedt een nieuw werkblad. Concepten mogen onvolledig zijn; ready controleert alleen beschreven velden en zelfreview, geen inhoudelijke kwaliteit of uitvoering. Een onvolledig concept kan niet stil worden opgewaardeerd: maak een nieuw volledig besluit.

Een review verwijst naar één eerder volledig bewaard besluit van dezelfde venture en bewijssoort. Een onbekende, toekomstige, latere-in-de-array, andere-venture of conceptreferentie faalt vóór mutatie. De reviewdatum kan niet vóór de lokale vastleggingsdatum van het besluit liggen. Een vroege review vóór de geplande reviewdatum mag bij een nieuw signaal. De reviewdatum blijft zelfgerapporteerd; de app bewijst niet wanneer een echte gebeurtenis plaatsvond.

Oorspronkelijk bewijs, aannames, trade-off en geplande review blijven leesbaar in de geschiedenis. De review bewaart proceskwaliteit, uitkomst, gewijzigde aannames, invloed van geluk/pech en volgende stap afzonderlijk. Een nieuw besluit krijgt een nieuwe identiteit. De geschiedenis is een lokale leermethode, geen onafhankelijk auditlog.

## Eerder venturebewijs

Maximaal drie verwijzingen naar eerder bewaarde marketing-, product- of finance-reflection-events van dezelfde venture. Identiteit verwijst naar het oorspronkelijke event, niet de veranderlijke actuele notitie. De geschiedenis toont datum/type en een leesbare samenvatting van die oorspronkelijke versie, ook als het bronwerkblad later is gewijzigd. Een koppeling maakt fictieve brongegevens geen echt resultaat en bewijst geen uitvoering. Imports controleren dat verwijzingen bestaan, chronologisch voorafgaan en bij dezelfde venture horen.

## Werkbladen en oefeningen

Vijf werkbladen: besluit, review, kwartaaldoel, rollen/overdracht en premortem. De premortem heeft vijf concrete regels met foutscenario, kans (onbekend/laag/middel/hoog), impact, vroeg signaal, maatregel en eigenaar. Geen optelling of vermenigvuldiging tot risicoscore. Solo-rollen zijn expliciet mogelijk.

Vier tijdelijke keuzeoefeningen: feedback, prioritering, belangen en capaciteit. Meerdere keuzes hebben voorwaardelijke onderbouwing; vrije reflectie krijgt geen keywordscore, AI of XP. Oefenkeuze/reflectie zijn niet automatisch bewaard. Neem een relevante observatie bewust over in je werkblad. Een bereikte reviewdatum toont alleen lokaal een label, zonder melding of ingeplande taak.

## Herstel en bewijs

De volledige geschiedenis en koppelingen exporteren via Instellingen mee. Imports moeten actuele notitie en laatste eventtekst laten overeenkomen en venturebestaan respecteren. Bestaande MP01–MP07-backups blijven bruikbaar in deze app. Nieuwere exports hoeven niet door oude apps te worden ondersteund. De bestaande backupgrens, sessiemodus en tabconflictcontrole blijven actief.

Vrije tekst en JSON worden als data verwerkt; React escaped uitvoer, geen eval/raw HTML. Overdracht naar het venturelogboek vult alleen de open observatietekst. Kies zelf missie en fictief/werkelijk soort bewijs. Geen automatische berichten, afspraken of zakelijke uitvoering.
