# Verificatieoverzicht

**Actuele apprelease: [MP11-verificatie](MP11-VERIFICATION.md).** MP01–MP11 zijn lokaal uitgevoerd; de oorspronkelijke pakketcontrole hieronder blijft historische evidence.

# Historische verificatie van het voorbereidingspakket

**Datum: 4 december 2026.** Onderwerp: de oorspronkelijke controle van het voorbereidingsdossier en de voorbeelddata. De app is daarna als MP01 gebouwd en getest; zie [het actuele MP01-verslag](MP01-VERIFICATION.md).

## Uitgevoerde controles

- `python3 scripts/verify_packet.py`: lokale Markdownverwijzingen, elf opeenvolgende MP-bestanden, acceptatie-/verificatieonderdelen, curriculumstructuur en bron-ID's.
- Jaarplan: 52 opeenvolgende weken, drie lesbriefs per week, 156 briefs en 52 missies. Verdeling over zeven academies plus integratie/eindproject klopt.
- Vier fictieve scenarioseeds: unieke IDs, geldige overgangen, feedback en bereikbare nodes.
- Twaalf financiële referentiegevallen: bijdrage, break-even, runway, CAC, payback en NPV, inclusief enkele niet-berekenbare gevallen. Onafhankelijke pakketberekening controleert de opgegeven uitkomsten; dit test geen toekomstige UI-calculator.
- `python3 scripts/build_packet.py`: zelfstandige HTML-leesversie en gebundelde MP's genereren; ZIP sluit ruwe researchcache, `.git`, privémap en omgevingsbestanden uit.
- Dossier via lokale HTTP-server in Playwright geopend. Alle 57 interne secties en navigatiedoelen aanwezig; alle interne HTML-ankers bestaan. Desktopweergave visueel bekeken. Documentbreedte op 360px, 768px en 1440px gecontroleerd: geen onbedoelde paginabrede overflow. Na een cachevrije herlaadtest geen consolefouten.
- ZIP met `zipfile.testzip()` gecontroleerd: archief intact, elf MP-bestanden aanwezig, geen `.git`, `.firecrawl`, privémap of omgevingsbestanden.

## Opgeloste bevindingen

Een ontbrekende expliciete verificatiekop in MP11 is toegevoegd. Het weekly-review-event is gelijkgetrokken met de XP-specificatie. De inhoudsnavigatie is op mobiel in hoogte begrensd. De enige aangetroffen consolemelding was een ontbrekend favicon; een ingebouwd icoon voorkomt dat verzoek.

## Grenzen

Geen volledige toegankelijkheidsaudit, geen gebruikersstudie en geen onafhankelijke controle van alle toekomstige 156 lessen. Slechts Q01 is nu een volledige les. Bronnen zijn gericht onderzocht, niet elk boek of curriculumonderwerp. Er is geen AI-provider, live marketingcampagne, GitHub-publicatie of deployment uitgevoerd.

Deze historische status is opgevolgd door MP01–MP11; Zie PROGRESS.md in de repositoryroot voor de actuele status. De oorspronkelijke controles hierboven blijven als historiek bewaard.
