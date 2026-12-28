# Verificatie en release

**Cumulatieve QA-specificatie voor de gebouwde app.** MP01–MP11 zijn lokaal uitgevoerd; daadwerkelijke uitkomsten staan in [MP11-verificatie](MP11-VERIFICATION.md). De matrix hieronder beschrijft wat bij wijzigingen moet blijven werken.

## Pakketcontrole nu

`python3 scripts/verify_packet.py` controleert lokale Markdownverwijzingen, de elf MP's, 52 opeenvolgende weken, domeintoewijzing, scenarioverwijzingen en financiële verwachte uitkomsten. De controle bewijst interne samenhang, niet dat alle onderwijsinhoud inhoudelijk juist is.

## Implementatiechecks

Bij appbouw scripts voor typecheck, lint, contentvalidatie, relevante domeintests en production build vastleggen. Geen fictieve groene vinkjes in PROGRESS.md; noteer exacte opdracht en resultaat. Browserflows testen met beschikbare browsertooling; bij ontbreken expliciet beperking melden.

| Test | Verwacht resultaat |
|---|---|
| Nieuwe gebruiker zonder data | Rustige start, geen nepresultaten of onbekende scores als nul. |
| Q01 volledige route | Lezen, antwoorden, uitleg, oefening en reflectie sluiten op elkaar aan. |
| Reload na quiz | Resultaat blijft, XP telt eenmaal. |
| Zelfde quiz tweemaal halen | Beide pogingen zichtbaar, geen dubbele beloning. |
| Ongeldige/corrupte opslag | Herstelmelding; bestaande data niet stil gewist. |
| Export/import roundtrip | Gelijke betekenis en XP na import; geen duplicatie. |
| Ongeldig of te groot importbestand | Afwijzing vóór mutatie; oude data intact. |
| Future schemaVersion | Begrijpelijke incompatibiliteitsmelding. |
| Browseropslag geblokkeerd/vol | Tijdelijke sessie mogelijk, geen valse bewaarmelding. |
| Twee tabs | Geen stille overschrijving van oudere state. |
| DST en weekjaargrens | Herhaaldatums en weekreviews correct in Europe/Brussels. |
| Onbekende les-ID | Nette 404; geen lege witte pagina. |
| Draft of planned content | Niet als beschikbare les telbaar. |
| Cyclus in prerequisites | Contentvalidator faalt begrijpelijk. |
| Finance nul/negatieve noemer | Expliciet niet-berekenbaar, geen Infinity/NaN. |
| Scripttekst in notitie/import | Als tekst getoond; nooit uitgevoerd. |
| 360/768/1440px | Navigatie en kernflow zonder onbedoelde overflow. |
| Alleen toetsenbord | Alle taken uitvoerbaar, focus zichtbaar, geen focusval. |
| Geen netwerk/AI-providerfout | Beschikbare scenario's bruikbaar; invoer behouden. |

## Testdiepte

MP01: één complete browserflow + opslag/exportkern. MP02: eventdeduplicatie, kalenderplanning, importvalidatie en migratie. MP04–09: nieuwe domeinlogica en inhoudsreferenties. MP10: scenario-engine en indien gebouwd AI-contract/failure modes. MP11: complete flow en cumulatieve regressies op werkelijk veranderde delen.

Geen snapshots van elke alinea en geen nieuwe tests voor elke tekstcorrectie. Gebruik betekenisvolle referentiecases, waaronder [financiële voorbeelden](../examples/finance-fixtures.json).

## Releasepoort

Geen dataverliesblokker, geen lege 'beschikbare' lessen, geen blootgestelde keys, geen misleidende AI-claims. Kernflow en export/import moeten werken. Publiceer pas na expliciete opdracht met gekozen host, privacykeuze en projectaccount. Een lokale preview opleveren mag binnen de bouwopdracht. AA-conformiteit of externe certificering alleen claimen met passend onderzoek.

## Automatische concepten — 0.11.4

Controleer vóór een volgende release: gedeeltelijke quizkeuze op een late vraag, lesreflectie, ventureformulier, twee verschillende missies, de zes labs, capstonefases, halve arena en gedeeltelijk scenariopad na herladen. Geen events of XP vóór expliciet indienen. Een onafgewerkte examenhervatting blijft bewerkbaar en behoudt praktijktekst na kennisretry. Nieuwe backup met concepten moet via de echte download, preview en bevestigde import JSON-identiek herstellen. Quota, tabconflict en begrenzing mogen oorspronkelijke opslag niet stil overschrijven. Controleer ook een volledig lege browsercontext.
