# Startbacklog voor repository-issues

**Gepland, geen aangemaakte GitHub-issues.** Gebruik [issue-template](../templates/issue.md). Deze lijst splitst het masterpromptplan in reviewbare eenheden; de MP blijft de volledige opdracht.

| ID | MP | Werkpakket | Afhankelijkheid | Bewijs van gereed |
|---|---|---|---|---|
| RSA-001 | 01 | Appconfig en navigatie | — | Build zonder secrets, geldige routes |
| RSA-002 | 01 | Q01-lesson/quiz/scenario | 001 | Eerste volledige leersessie |
| RSA-003 | 01 | Lokale opslag en export/import | 002 | Reload en roundtrip zonder dataverlies |
| RSA-004 | 02 | Registry en contentvalidator | 001 | Foute referentie faalt met duidelijke fout |
| RSA-005 | 02 | Events, awardKeys en planning | 003 | Idempotentie en kalendergrenzen getest |
| RSA-006 | 02 | Progress, skill tree en venturelog | 004,005 | Praktijk/oefening/kennis apart zichtbaar |
| RSA-007 | 03 | Queen modules 1–2 | 006 | Zes complete lessen en missies |
| RSA-008 | 03 | Queen modules 3–4 en examen | 007 | Twaalf lessen en salesexamen |
| RSA-009 | 04 | King-inhoud en Marketing Lab | 008 | Volledig bewaard experimentplan |
| RSA-010 | 05 | Emperor en Product Lab | 008 | Criteria vooraf, besluit achteraf |
| RSA-011 | 06 | Financefuncties en fixtures | 005 | Referentiegevallen en randgevallen juist |
| RSA-012 | 06 | Financial-inhoud en kasplan | 011 | Zes modules en examen |
| RSA-013 | 07 | Leverage en SOP/evaluatiewerkplaats | 008,012 | Eén foutbestendig procesplan |
| RSA-014 | 08 | Leadership en besluitreview | 010,013 | Originele keuze plus latere review |
| RSA-015 | 09 | Capital en allocatiememo | 012,014 | Scenario's en opportuniteitskosten |
| RSA-016 | 10 | Scenario-engine en bibliotheek | 008 | Veertien unieke scenario's |
| RSA-017 | 10 | Mentorreflectie en venture-overzicht | 006,016 | Bruikbaar zonder AI |
| RSA-018 | 10 | Optionele server-AI | 017 + expliciete keuze | Contract, dataminimalisatie en budget getest |
| RSA-019 | 11 | Integratiecases en Business Arena | 009–017 | Zeven cases en begeleide beslisronden |
| RSA-020 | 11 | Vault, examens en capstone | 019 | Portfolio-export met rubric |
| RSA-021 | 11 | Volledige QA en releasevoorbereiding | 020 | Werkelijke dekking, checks en beperkingen |

Maak issues pas extern aan als die repo-actie is opgedragen. Lokaal mag de coding agent deze lijst bijhouden. Geen groen label zonder het in de laatste kolom genoemde bewijs.
