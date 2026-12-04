# UX en visuele richting

**Aanbeveling:** een rustige persoonlijke studiewerkplek met navy, warm papier en bescheiden goudaccenten. Goud dient als accent, niet als kleine slecht leesbare tekst. De koninklijke metafoor blijft licht; inhoud en volgende actie domineren.

## Informatiearchitectuur

| Route | Hoofdtaak | Eerste MP |
|---|---|---|
| `/` | Vandaag en verder leren | 01 |
| `/academies` | Zeven domeinen en status | 01 |
| `/academies/[academyId]` | Modules en lessen | 01 |
| `/learn/[lessonId]` | Leren, quiz, reflectie | 01 |
| `/practice/[scenarioId]` | Keuzeoefening | 01 |
| `/progress` | Voortgang en later skill tree | 02 |
| `/ventures` | Focusventure en praktijkverslagen | 02 |
| `/settings` | Export, import en lokale opslag | 01 |
| `/sources` | Herkomst en bronverwijzingen | 01 |
| `/labs/marketing`, `/labs/product`, `/labs/finance` | Toepassen en rekenen | 04, 05, 06 |
| `/cases`, `/exams`, `/vault` | Cases, examens, begrippen | 11 |
| `/mentor` | Optionele begeleiding met eerlijke modus | 10 |

Alleen gebouwde routes komen in de hoofdnav. Een geplande route wordt als tekst met status getoond, zonder kapotte knop.

## Vandaag-scherm

Desktop: smalle navigatiekolom, hoofdvlak met begroeting en weekfocus, één opvallende knop 'Verder met …', eronder herhaling en weekmissie. Rechterkolom uitsluitend als die de leertaak helpt. Mobiel: compacte kop, uitklapmenu, volgende actie bovenaan. Geen zeven even grote knoppen die met elkaar concurreren.

Les: rustige leesbreedte 65–75 tekens, zichtbare schatting van lestijd, leerdoel, voorbeeld, oefenvraag en bronnen. Antwoordverklaring verschijnt na antwoord. Vorige/volgende les blijft eenvoudig. Een les is beschikbaar om te raadplegen, ook als een aanbevolen voorwaarde nog ontbreekt.

## Componenten en toestanden

- AcademyCard: titel, competentie, beschikbare lessen, geplande omvang en status apart.
- LessonHeader: doel, duur en voortgang; geen score voordat er een poging is.
- Quiz: radiogroep, label, bevestigen, uitleg, opnieuw proberen.
- EvidenceEditor: context, observatie, interpretatie, volgende stap, bewaarmelding.
- ProgressPanel: kennis/oefening/praktijk gescheiden; ontbrekende meting heet 'nog niet beoordeeld'.
- ImportDialog: validatie → preview → bewuste vervanging → resultaat. Geen stille overschrijving.
- ScenarioPanel: rol, doel, context, keuzes, feedback en reset.
- EmptyState: wat ontbreekt en een uitvoerbare eerste actie.
- StorageError: lokale beperking + exportmogelijkheid, geen valse melding 'opgeslagen'.

## Ontwerptokens als startpunt

Navy `#102033`, papier `#F7F5EF`, tekst `#172334`, goud `#B28A39`, rand `#D8DDE3`. Toets combinaties in de echte UI. Licht leesthema eerst; donker thema later. Lokaal aanwezige/system fonts, één duidelijke tekstfamilie, eventueel een ingetogen serif voor koppen. Spacing op 4/8px-ritme, consistente radius en één knophiërarchie.

## Toegankelijkheid en responsiviteit

Doel: WCAG 2.2 AA zonder vooraf conformiteit te claimen. Richtwaarde 4.5:1 voor gewone tekst en 3:1 voor grote tekst; test toepasselijke componentcriteria apart. Zichtbare focus, skiplink, semantische landmarks, labels, statusberichten en fouten in tekst. Kleur is nooit de enige statusdrager. Klikdoelen bij voorkeur 44px, geen verplichte hover, geen slepen als enige bediening. Reduced motion respecteren, geen streakverliesanimaties of strafmechaniek.

Controleer minimaal 360px, 768px en 1440px. Geen horizontale scroll voor gewone lesinhoud. Tabellen krijgen een begrijpelijke mobiele weergave. [W3C WCAG 2.2](https://www.w3.org/TR/WCAG22/) is de referentie.
