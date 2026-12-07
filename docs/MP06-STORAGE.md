# MP06 — financiële data en rekencontract

Eén bewaarbaar rekenblad per venture in de huidige interface. Geen nieuwe database, opslagkey, top-level voortgangsvelden of eventtype. `royal-skills.progress.v1`, `schemaVersion: 1` en `formatVersion: 1` blijven behouden.

Een `reflection-saved` met entity-ID `finance-lab:<recordId>` bewaart een strikt versie-1 JSON-object. De record-ID is een UUID; de actuele notitie gebruikt dezelfde identiteit. Een bestaande notitie wordt bij herbewaren vervangen; bewaarde events blijven in de export. De interface toont geen apart historisch versielog zoals Product Lab. Import controleert actuele notitie tegen laatste eventtekst en venturebestaan. Onbekende velden, versies, valutawijzigingen en ongeldige aantallen worden geweigerd. Vrije tekst is data; React escaped uitvoer, geen raw HTML of eval.

Velden: venture, fictief/eigen-invoerlabel, EUR, exclusief-belastingen-leermodel, periode met begin/einde, kostenafbakening, bron/cohort/onzekerheid, drie scenario's, beginsaldo en startdatum van dertien kasweken, optionele NPV-oefening en besluitmemo. Geldvelden zijn finite getallen tot 1 miljard met maximaal twee decimalen, of null. Aantallen zijn gehele getallen tot één miljoen; LTV-duur maximaal 120 perioden. NPV modelleert 1–3 kasstromen. Blank is onbekend en blijft null. Een onvolledig concept mag worden bewaard; een ongeschikte periode geeft geen berekende scenario-uitkomst.

Nederlandse komma en decimale punt toegestaan zonder groepering. `1234,56` en `1234.56` zijn gelijk; `1,000`, `1.000`, gemengde separatoren, exponenten en interne spaties zijn ongeldig. Alleen bijdrage per klant, NPV-kasstromen en rente kunnen negatief worden ingevoerd. Perioderente moet voor berekening groter zijn dan −100%; de opslag mag een onberekenbaar concept met precies −100 bewaren.

## Formules en precisie

- Eenheidsbijdrage = prijs − COGS/eenheid − andere variabele kosten/eenheid.
- Brutowinst = omzet − COGS; brutomarge = brutowinst/omzet. Contributie = omzet − alle variabele kosten; contributiemarge = contributie/omzet. Bij nulomzet geen percentage.
- Resultaat = contributie − genoemde vaste resultaatkosten. Acquisitie is een gekozen deel van reeds opgenomen kosten, niet nogmaals afgetrokken. Kostenafbakening en uitgesloten posten zichtbaar.
- Break-even = vaste kosten / positieve eenheidsbijdrage, opwaarts naar gehele producten. Niet-positieve bijdrage: geen eindig punt.
- Netto burn = betalingen − ontvangsten per gekozen periode. Runway = beschikbaar startgeld / positieve burn. Nul/negatieve burn: geen eindige formuleduur. Geen automatische omzetting tussen week/maand/jaar.
- CAC = gekozen acquisitiekosten / nieuwe klanten uit dezelfde gekozen periode/cohortbasis; nul noemer geeft null. Payback = CAC / positieve bijdrage per klant per periode vóór acquisitie. CAC-ratio niet tussentijds op centen afronden.
- Optioneel levensduurscenario = periodebijdrage × aangenomen perioden. Constante bijdrage, blijven én betalen worden verondersteld; geen zekere LTV.
- Kasweek: beginsaldo + ontvangsten − betalingen. Dertien datumvensters van zeven dagen. Onbekende invoer maakt volgende doorlopende saldi onbekend. Negatieve saldi blijven zichtbaar.
- NPV = −investering op t=0 + som(einde-periodekasstroom/(1+rente)^t). Geen berekening bij ontbrekende kasstromen, rente ≤ −100% of buiten veilig bereik.

Geldsommen en ondeelbare break-even gebruiken integercenten met BigInt. Uitkomsten buiten veilig representabele centen worden null. Ratio's en NPV blijven ongerond tot weergave; geld en percentage worden in UI op twee decimalen weergegeven. De twaalf referentiegevallen worden met absolute tolerantie 1e-8 tegen de echte TypeScript-functies getest. Zie [fictieve handcontrole](../examples/finance-administration.md).

## Bewaren en herstel

Tabs delen open invoer. Bewaren vóór navigatie, herladen of venturewisseling; geen automatische opslagbelofte. De geladen fictie is pas na bewaren opgeslagen. Bekende opslaglimieten, conflictcontrole en sessiemodus blijven van toepassing. Labwerk geeft geen XP. Instellingen exporteert/importeert het hele rekenblad naast bestaande cursusdata. Expliciete overdracht naar venturebewijs vult alleen de open observatietekst, zonder automatische indiening, missie- of bewijssoortwijziging. Niet alle nieuwe exports zijn met oudere apps leesbaar; oude MP01–MP05-backups blijven in deze app bruikbaar.
