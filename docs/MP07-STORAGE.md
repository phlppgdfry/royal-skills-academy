# MP07 — systemenwerkplaats en opslagcontract

De bestaande key `royal-skills.progress.v1`, schemaVersion 1 en exportformatVersion 1 blijven behouden. Elk van de zeven werkbladen gebruikt een `reflection-saved` en actuele notitie met gereserveerde entity-ID `systems-lab:<UUID>`. Geen nieuw eventtype, database of lab-XP. Bestaande cursus-, finance- en productgegevens blijven behouden.

Het strikte JSON-object bevat version 1, recordId, ventureId, worksheet, kind (practice/real), status (draft/ready), passende tekstvelden, zelfreview, tien evaluatierijen en numerieke verbeterinvoer. Onbekende velden, versies, werkbladtypen en verkeerde veldlijsten worden geweigerd. Evaluatie- of rekeninvoer mag niet verborgen in andere werkbladtypen zitten. Actuele notitie moet overeenkomen met het laatste reflection-event en een bestaande venture.

De interface houdt één actuele notitie per werkblad/venture aan. Bewaar vóór wisselen, navigeren of herladen; geen autosavebelofte. Eerdere events blijven in backups, maar er is geen apart UI-versielog. Fictieve voorbeeldinvoer vervangt alleen open velden en wordt pas door de bewaaractie opgeslagen. Oude backups blijven bruikbaar in deze app; nieuwe exports hoeven niet door oude appversies te worden ondersteund.

## Concept, zelfreview en evaluatie

Concept kan onvolledig zijn. Ready betekent uitsluitend “zelfreview ingevuld”: alle tekstvelden en review zijn aanwezig; bij evaluatie hebben alle tien rijen invoer, verwacht gedrag en ernstige-foutbeschrijving. Resultaten mogen nog niet-uitgevoerd zijn. Een beoordeling pass/fail/critical vereist een beschreven resultaat. Alleen een oordeel mét resultaat telt mee in het overzicht. Kritieke fouten blijven afzonderlijk zichtbaar; geen algemene geschiktheidsscore of certificering.

Tekstvelden maximaal 220 tekens, zelfreview 160; evaluatievelden 60 per cel. Precies tien korte voorbeeldrijen als minimale oefenset. Gehele JSON maximaal 4000 tekens zodat één bestaande notitie past. De maximale 1 MB-backupgrens en conflict-/sessiecontroles blijven actief. Import en vrije tekst zijn data, geen uitvoerbare code of HTML.

## Rekenmodel

Numerieke verbeterinvoer maximaal 1 miljoen per veld, niet-negatief, maximaal twee decimalen; volume is een geheel aantal. Komma of punt als decimaal, geen duizendtalseparatoren of exponenten. Leeg blijft null. Gelijke periode en taakdefinitie expliciet vastleggen.

Netto minuten per periode = volume × (tijd vóór − uitvoering ná − controle ná − verwacht herstel ná) − onderhoud per periode. Netto geschatte waarde = netto minuten/60 × uurwaarde − overige terugkerende kosten. Eenmalige opzetwaarde = opzetminuten/60 × uurwaarde + overige opzetkosten. Terugverdientijd alleen bij positieve netto periodewaarde; anders geen eindige duur. Ontbrekende vereiste invoer maakt de betrokken uitkomst onbekend. Afronden op twee decimalen alleen voor weergave.

Voorbeeld: 4×(8−2−3−1)−20=−12 minuten; −12/60×30−5=−11 EUR per maand; opzet 120/60×30=60 EUR. Uurwaarde is geen kasontvangst en verwachte herstelminuten zijn een aanname. Geen volledige financiële ROI of belastingberekening. Veranderde kwaliteit, risico en bevoegdheid blijven aparte beslisvragen.

## Droge proef en bewijs

Vijf vaste paden: normaal, dubbele trigger, timeout, gedeeltelijk succes, handmatige stop. Eigenaar Noor, bron/statuscontrole en handmatige terugval zijn expliciet. De proef interpreteert je tekst niet, maakt geen verzoek aan een dienst en bewijst geen idempotentie. Trace is tijdelijk; leg een gewenste observatie zelf in het plan vast vóór bewaren.

Overdracht naar het venturelogboek vult bewust alleen de open observatietekst. Kies zelf missie en fictief/werkelijk soort bewijs; geen automatische indiening of beloning. Complete werkbladen, evaluatieset en numerieke invoer exporteren via Instellingen mee. Zie [voorbeeld-SOP](../examples/systems-sop.md) en [evaluatieset](../examples/systems-evaluation.json).
