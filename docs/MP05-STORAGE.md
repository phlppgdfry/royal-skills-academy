# MP05 — productwerk, criteria en besluiten

De bestaande v1-storagekey, het document en de exportversie blijven behouden. Productwerk gebruikt bestaande `reflection-saved`-events en actuele `notes`, zonder nieuwe verplichte top-levelvelden of herschrijvende migratie. Oude Queen- en King-data behouden hun betekenis.

## Zes strikt getypeerde werkvormen

Gereserveerde entity-ID: `product-lab:<recordId>:<worksheet>`. Een stabiele UUID houdt de ID kort; venture-ID staat afzonderlijk in de payload. De JSON-tekst bevat versie 1, identiteit, venture, practice/real-label en zelfreview. Varianten: problem, assumptions, experiment, pricing, retention en decision.

Velden zijn begrensd tot 180 tekens; de volledige JSON past binnen de bestaande 4000-tekensnotitie. Onbekende getallen zijn null; geobserveerde nul blijft nul. Schema's weigeren onbekende velden, ongeldige versies, datums en getallen. De bestaande exportlimiet van 1 MB en bescherming tegen tabconflicten blijven gelden.

## Vooraf bewaren en geschiedenis

Een volledig proefplan bevat hypothese, populatie/context, teststap, periode, primaire uitkomst, minimaal bruikbaar bewijs, stopcriteria, ethische grenzen en andere verklaringen. Concepten mogen nog leeg zijn, maar een resultaatbesluit kan alleen naar een eerder volledig bewaarde proefversie verwijzen.

Bij wijziging van deze criteria vraagt de validatie een reden. De UI maakt de reden leeg zodra een criterium wordt bewerkt, zodat je de nieuwe wijziging bewust motiveert. Bewaarmoment en reden staan bij iedere versie. Eerdere events blijven intact en het versielog toont de oorspronkelijke criteria. De actuele notitie moet overeenkomen met het laatste event voor die werkbladidentiteit; een los herschreven importnotitie wordt geweigerd.

Dit is een lokaal, zelfgerapporteerd log. Het toont de bewaarvolgorde binnen de gegevens en verifieert geen echte uitvoering buiten de app. Een gebruiker kan een eigen export handmatig wijzigen; er is geen cryptografisch auditlog of onafhankelijke tijdregistratie. Presenteer de historie niet als extern bewijs van preregistratie.

## Besluit en resultaat

Een besluit koppelt aan één specifieke eerdere experiment-event-ID van dezelfde venture, zodat een latere criteriumwijziging de oude beoordeling niet verandert. Voor een als uitgevoerd gemarkeerde proef zijn resultaat, tegenbewijs, interpretatie, keuze en vervolgstap nodig. Doorgaan, aanpassen en stoppen zijn gelijkwaardige keuzes. Een niet-uitgevoerde proef blijft plan met nog geen besluit.

Een fictieve uitgevoerde oefenproef blijft practice. De gunstige en ontkrachtende voorbeelden zijn alternatieve scenario's, geen twee echte uitkomsten van dezelfde proef. Eigen uitvoering is expliciet zelfgerapporteerd, niet door de Academy gecontroleerd. De app beoordeelt niet de semantische kwaliteit van vrije tekst.

## Modellen en grenzen

- Assumptiemap: drie compacte aannames, elk belang 1–3, bewijssterkte 0–3, feitelijk bewijs en eerstvolgende test. Prioriteit = belang × (3 − bewijssterkte). Dit is een eigen ordenhulp, geen kans of fitpercentage.
- Prijsopties: drie afgebakende leveringen met prijs, directe kosten, uren en aannames. Alleen prijs minus bekende directe kosten wordt berekend; geen nettowinst of optimale prijs.
- Retentie: vast startcohort, één waardeactie, twee gelijke niet-overlappende vervolgvensters en een waarnemingsgrens. Onvoltooide of onbekende vensters zijn niet-berekenbaar. Nul in de noemer geeft geen ratio. Latere terugkeer mag door heractivatie hoger zijn; geen teller mag groter zijn dan het vaste cohort. Geen marktfitclaim of statistische toets.

## Praktijk en compatibiliteit

Met een expliciete klik kan één bewaard werkblad naar observatietekst in het venturebewijs worden overgenomen. Een besluit noemt daar de leesbare proefversie en datum. Missie, type, interpretatie en vervolgstap blijven gebruikerskeuzes. Overnemen zelf dient geen bewijs in en geeft geen XP. Alle labwerk gebruikt dezelfde opslag; er is geen tweede scoresysteem.

Alleen bewaarde invoer overleeft navigatie/reload. Tabwisseling binnen dezelfde labpagina en venture behoudt open invoer. Productnotities en historie worden bij import samen gevalideerd. Voor bewerking en historiecontrole is MP05 of later nodig; oudere apps kennen de Product Lab-interface niet. Er is geen cloud, mail, betaalverzoek, advertentie of nieuw ventureproduct toegevoegd.
