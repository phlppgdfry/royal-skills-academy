# Eindredactie — 0.11.4

28 december 2026. Scope: alle 156 gepubliceerde lessen en hun 468 lesvragen. De zeven academy-examens en herhaalvarianten behouden hun bestaande inhoud; ze worden wel door de bestaande registry- en beoordelingstests gecontroleerd.

## Werkwijze en dekking

De volledige gepubliceerde corpus is via de echte registry gecontroleerd op lesonderdelen, leerdoelen, vraagdekking, antwoordopties, bronverwijzingen, herhaling, verklaringen en overeenstemming tussen website en leesversie. Vraagstellingen en antwoordverklaringen zijn per domein nagekeken op de sprong van gegeven naar conclusie, onduidelijke verwijzingen, eenheden, onterechte zekerheid en uitleg van de afleiders. Algemene standaardtekst en gevonden onduidelijkheden zijn gericht herschreven. Dit is een redactionele controle met geautomatiseerde ondersteuning, geen onafhankelijke vakexpertaudit of herbeoordeling van iedere externe bronclaim.

[Het controleoverzicht](CONTENT-REVIEW-0.11.4.json) bevat per les de titel, bron-ID’s, vraag-ID’s, woordenaantal en inhoudscontrolesom. `npm run review:content` controleert de huidige publicatie opnieuw. Samen met `validate:content` worden alle 156 lessen en 468 vragen afgedekt. `npm run review:content -- --write` vernieuwt het overzicht na bewuste redactie.

## Werkelijk gewijzigd

- 257 antwoordverklaringen aangescherpt, waarvan 252 in Financial, Leverage, Leadership en Capital. De uitleg noemt nu het rekenpad, de concrete afweging of de ontbrekende onderbouwing. Zij herhaalt niet slechts de juiste optie met een algemene afwijzing van de rest.
- 66 lesgebonden valkuilen geschreven voor Leverage, Leadership en Capital, ter vervanging van dezelfde algemene alinea in iedere les.
- Herhaalde algemene adviezen ingekort waar de specifieke les al dezelfde grens uitlegt. Gedeelde weekcases, modelgegevens en bronbeperkingen blijven bewust herhaald om afzonderlijke lessen begrijpelijk te houden.
- Twaalf vraagstellingen verduidelijkt, onder meer met de concrete financiële invoer en renteperiode. Drie sets antwoordopties scherper gemaakt, waaronder het beste haalbare alternatief en een gesprekspartner wiens reactie je niet zelf kunt bepalen.
- De herstelvraag over 80 minuten benoemt nu expliciet het foutpatroon uit de case; gelijke producten kunnen immers hetzelfde getal maar een ander mechanisme beschrijven.
- Rekenkundige tussenstappen en eenheden verduidelijkt: onder meer contributie, break-even, cash versus resultaat, NPV, uurwaarde en scenario’s. Dubbele eindpunten en de spelling van ‘modelleren’ gecorrigeerd.

Bestaande vraag-ID’s, optie-ID’s en correcte antwoord-ID’s zijn tegen de vorige release vergeleken en ongewijzigd. Scores, drempels, XP en eerdere resultaten behouden daarmee hun betekenis. De Q01-catalogus is ongewijzigd; zijn originele leeseditie gebruikt dezelfde redenering in iets andere formulering. Alle overige quizverklaringen komen exact overeen tussen registry en Markdown.

## Grenzen

Een inhoudscontrolesom bewijst welke tekst is gecontroleerd, niet dat ieder pedagogisch oordeel objectief juist is. De corpuscontrole sluit niet alle mogelijke onduidelijkheid of onderwerpelijke fout uit. Cases en bedragen blijven fictief; genoemde drempels zijn onderwijskeuzes. Er is geen accreditatie, onafhankelijke financiële of juridische goedkeuring, marktvalidatie of echte gebruikersprestatie toegekend. Bronbereikbaarheid is iets anders dan geldigheid van iedere lesclaim.
