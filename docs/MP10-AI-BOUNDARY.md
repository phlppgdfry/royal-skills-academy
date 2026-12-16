# MP10 — optionele AI-grens

Status: niet gebouwd, optioneel. De verplichte lokale scope gebruikt uitsluitend vaste scenario’s, regels en zelfreview. Geen provider of budget gekozen; geen sleutel, endpoint, modelcall, kosten of AI-evaluatieresultaat toegevoegd. Static export blijft de hostingkeuze; publicatie is niet uitgevoerd.

Een toekomstige serveradapter scheidt respondAsBuyer(scenarioFacts, turns) van evaluateAttempt(rubric, transcript). Feedbackcontract: mode, scenarioId, rubricVersion, criteria[{id,score|null,evidenceQuote,explanation}], strengths, nextPractice, uncertainty, needsHumanReview. Evidencequotes moeten letterlijk in het transcript staan; onvoldoende bewijs geeft null. Invoer en modeltekst zijn onbetrouwbare data, zonder toolrechten voor berichten, betalingen of projectwijzigingen.

Voor activering: expliciete provider/budgetkeuze, actuele officiële documentatie, serverruntime in plaats van alleen statische export, schemavalidatie, maximum beurten/tokens, timeout, serverrate limits, maandquota en harde uitschakelaar. Een browsercounter is geen kostenbeveiliging. Toon welke tekst naar welke provider gaat; beperk logs en behoud invoer bij fouten. Beoordeel retentie/voorwaarden dan opnieuw.

De tien synthetische evalgesprekken uit SIMULATIONS.md moeten pas tegen die werkelijke adapter worden uitgevoerd. Nu niet uitgevoerd en dus niet geslaagd verklaard. Geen objectieve soft-skillcertificering uit modeloutput afleiden.
