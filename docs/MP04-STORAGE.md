# MP04 — marketingwerk zonder tweede opslag

Het bestaande v1-document, de storagekey en exportversie blijven behouden. Oude Queen-backups blijven inleesbaar. Er zijn geen nieuwe verplichte top-levelvelden en geen herschrijvende migratie. De nieuwe werkbladen gebruiken het bestaande `reflection-saved`-event en `notes`.

## Gestructureerde notities

Een gereserveerde entity-ID `marketing-lab:<recordId>:<worksheet>` verwijst naar één bewaarbaar werkblad. `recordId` is een stabiele UUID; de venture-ID staat afzonderlijk in de payload zodat ook lange bestaande venture-ID's binnen het oude ID-contract passen. De payloadtext bevat begrensde JSON-data met versie 1, recordId, ventureId, worksheet, practice/real-label en zelfreview.

Vier expliciete varianten: positioning, messages, channels en experiment. Iedere variant heeft een strikt schema; geen onbekende velden, uitvoerbare code of vrij geïnterpreteerde objecten. Drie boodschapvarianten en drie kanaalopties hebben vaste velden. Dezelfde validatie geldt bij bewaren en import. Een bestaande venture is vereist. Onbekende labversies worden geweigerd zonder huidige gegevens te wissen. Een verkeerde recordverwijzing of ongeldige datum/getalcombinatie wordt niet bewaard.

Tekstvelden zijn compact, maximaal 180 tekens; een volledig JSON-werkblad moet binnen de bestaande notitielimiet van 4000 tekens vallen. Een te lange invoer geeft een melding en blijft open in het formulier. De totale backupgrens van 1 MB en conflictbescherming tussen tabbladen blijven gelden.

## Bewaarbetekenis

De actuele notitie bevat de laatste bewaarde versie. Eerdere `reflection-saved`-events behouden de eerdere JSON-tekst. Alleen bewaarde versies komen in de export. Open invoer blijft op de labpagina bestaan bij wisselen tussen vier werkbladen; bij navigatie, venturewisseling of herladen moet ze eerst bewaard zijn. Labwerk verdient geen XP.

Een opgeslagen plan met alle velden is nog geen inhoudelijk goedgekeurd of uitgevoerd experiment. Lege velden zijn toegestaan in een concept en worden als open velden getoond. Onbekende aantallen/budgetten zijn `null`; nul is een expliciete waarde. Zelfreview is vrije tekst zonder modelscore.

De funnelcalculator rekent uitsluitend met open invoer en bewaart die niet automatisch. Per stap zijn definitie en periode zichtbaar. Ongelijke perioden, onmogelijke geneste cohorten, ongeldige datums en getallen geven geen gezamenlijke ratios. Bekende vergelijkbare tellers/noemers kunnen wel worden berekend wanneer een tussenstap onbekend is. Nul in de noemer geeft niet-berekenbaar. De melding bij een klein aantal gebruikt een eenvoudige productheuristiek (een bekende stap onder 30), geen statistische toets of betrouwbaarheidsinterval.

## Praktijkbewijs

De gebruiker kan één bewaard werkblad als leesbare observatietekst overnemen in het bestaande bewijsformulier, voor dezelfde venture. Dit is een expliciete klik die de open observatietekst vervangt. Missie, practice/real-label, interpretatie en vervolgstap worden door de gebruiker gekozen. Overnemen start geen campagne en kent geen XP toe; alleen de bestaande volledige missieactie heeft haar unieke beloning. Een plan blijft een plan, ook als het als eigen gegevens wordt gemarkeerd.

## Compatibiliteit

Oude v1-exports blijven ongewijzigd bruikbaar. De nieuwe structuur zit als tekst in bestaande notities; de MP03-app kan die tekst bewaren maar kent de labinterface en strikte labvalidatie niet. Gebruik MP04 of later om het labwerk te bewerken. Er is geen cloud, provider, externe sync, mail- of advertentie-integratie toegevoegd.
