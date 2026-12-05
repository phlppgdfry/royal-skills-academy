# MP02 — contract, opslag en herstel

## Achterwaarts compatibele uitbreiding

De sleutel blijft `royal-skills.progress.v1`, met `schemaVersion: 1` en exportformaat 1. Er zijn geen nieuwe verplichte top-levelvelden. Oude MP01-bestanden worden zonder omzetting ingelezen; laden veroorzaakt geen write. Nieuwe eventtypes voegen gedrag toe binnen dezelfde bestaande arrays.

Ondersteund: lesson-read, quiz-submitted, scenario-completed, reflection-saved, review-answered, evidence-submitted, weekly-review-submitted en het contract voor exam-submitted. Er is nog geen exameninterface gebouwd. Onbekende versies en eventtypes worden vóór schrijven afgewezen. Ondersteunde gebeurtenissen met oude onbekende content-ID's blijven bewaard, zonder punten of huidige beheersingsclaim.

## Waarheid en afgeleide gegevens

Events bewaren pogingen, tijdstip in UTC, lokale kalenderdatum en inhoudsversie. Voortgang, XP en herhaalplanning worden afgeleid. Venturevelden en bewijsstukken zijn gebruikersinvoer; het bewijs-event verwijst naar het bijbehorende record. Het record en event worden in één gevalideerde write opgeslagen.

Beloningssleutels worden afgeleid uit de geregistreerde actie en inhoud, niet vertrouwd op basis van een geïmporteerde `awardKey`. Lezen telt eenmaal per les, een geslaagde quiz eenmaal per quiz, een scenario eenmaal per scenario, een volledige missie eenmaal per missie en een weekreview eenmaal per ISO-week over alle ventures. Nieuwe event-ID's veranderen die beloningen niet.

Praktijkbewijs heeft observatie, interpretatie, volgende stap, oefening/echt en een reviewstatus. 'Door iemand nagekeken' is zelf aangegeven en blijft geen onafhankelijke verificatie. XP is geen omzet, marktvalidatie of vaardigheidsdiploma.

## Kalender en herhaling

UTC-tijdstippen en `Europe/Brussels`-kalenderdagen zijn gescheiden. Kalenderrekenen gebeurt op een neutrale representatie van de datum; er worden geen blokken van 24 uur bij een Brussels tijdstip opgeteld. De ISO-week gebruikt het weekjaar: 1 januari kan nog bij de vorige jaarweek horen.

Na lezen of een quizpoging worden de concepten vanaf de volgende kalenderdag beschikbaar voor herhaling. Correcte antwoorden plannen achtereenvolgens 1, 3, 7 en 14 dagen vooruit, daarna telkens 14. Verkeerd antwoord: terug naar de eerste stap, volgende dag opnieuw, met de andere vraagvariant. Geen XP, strafpunten of streakverlies voor herhalen. Extra oefenen kan een kaart eerder opnieuw plannen; de UI vermeldt dit.

## Imports, limieten en backups

Import: maximaal 1 MB, alleen verwacht schema, begrensde tekst/arrays en unieke IDs. Alle datums, quizscores en bekende herhaalantwoorden worden gevalideerd. Vervanging vereist preview en bevestiging; er is geen automatische merge. Een schrijffout laat bestaande gegevens staan.

App-backups gebruiken compacte JSON. Nieuwe writes worden begrensd zodat de geëxporteerde voortgang binnen de importlimiet past. Een te grote wijziging wordt geweigerd met een melding; eerdere data blijven staan. Er worden geen oude verslagen stil verwijderd. Bewaar bestaande bestanden altijd vóór handmatige herstelwerkzaamheden.

## Twee tabbladen

De provider heeft één `storage`-listener met cleanup. Een externe wijziging geeft direct een sessiemelding. De huidige werkversie en formuliertekst blijven in het tabblad; verdere wijzigingen schrijven niet over de externe versie. Ook vóór een write wordt de bewaarde baseline vergeleken.

Ga via de interne link naar Instellingen, exporteer de tijdelijke werkversie en bevestig daarna 'Laad de bewaarde versie'. Deze actie leest en valideert opnieuw zonder de bron te overschrijven. Niet opgeslagen formuliertekst staat niet in een export. Een volledige paginaherlaadbeurt gooit tijdelijk geheugen weg; de waarschuwing vraagt daarom eerst te exporteren. Dit is bescherming tegen conflicten, geen synchronisatiedienst of automatisch samenvoegsysteem.

## Toekomstige migratie

Voor deze uitbreiding is geen herschrijvende migratie nodig. Bij een latere incompatibele versie: oude raw data intact houden, in geheugen valideren/migreren, preview en backup bieden, opnieuw valideren en pas daarna de nieuwe versie opslaan. Future versions mogen nooit als lege voortgang worden geïnterpreteerd.
