# Instructies voor uitvoering

## Scope en bron van waarheid

- Dit is Royal Skills Academy. Lees eerst README.md, PROGRESS.md en de gevraagde masterprompt.
- Voer één MP tegelijk uit. Ga verder met wat al bestaat; maak geen tweede app of nieuwe architectuur zonder concrete reden.
- Documentatie is voorbereiding; markeer geplande functionaliteit nooit als gerealiseerd.
- Alle zeven academies zijn zichtbaar als curriculum, maar alleen daadwerkelijk beschikbare inhoud krijgt de status beschikbaar.
- MP-bestanden zijn het uitvoeringsplan. PRODUCT.md bepaalt de MVP-grenzen, DATA-CONTRACTS.md de vaste IDs en gegevensbetekenis. Los conflicten expliciet op in docs/DECISIONS.md.
- Gebruikerstaal is Nederlands. Gebruik fictieve, gemarkeerde data als er geen echte input is.

## Werkgedrag

- Inspecteer git-status en bestaande projectbestanden voordat je wijzigt. Behoud werk van de gebruiker.
- Voor actuele library/API/CLI-documentatie: eerst `npx ctx7@latest library "Officiële Naam" "specifieke vraag"`, dan `docs /org/project "specifieke vraag"`; maximaal drie calls per vraag. Voer buiten de standaard sandbox uit. Bij quota: meld fout en verwijs naar `npx ctx7@latest login` of CONTEXT7_API_KEY.
- Gebruik bestaande geïnstalleerde capabilities. Geen onnodige dependencies of services.
- Geen delegatie vereist; werk in één agent tenzij de gebruiker anders vraagt.
- Lokaal bouwen en testen valt binnen de opdracht. Externe publicatie, uitgaven en berichten zijn geen automatisch gevolg van het uitvoeren van een MP.

## Productkwaliteit

- Eén zichtbare volgende actie; lezen → ophalen → oefenen → praktijkbewijs → reflectie.
- Geen nep-AI, nepklanten, neprecensies, ongefundeerde opbrengstclaims of misleidende schaarste.
- Deterministische keuzeoefeningen heten scenario-oefeningen. Vrije tekst krijgt aanvankelijk een zelfbeoordeling.
- Geen voortgang of XP voor paginaweergaven, scrollen of herhaald klikken.
- Bestaande IDs blijven stabiel. Maak wijzigingen aan opgeslagen data migreerbaar en test export/import voor je een schema wijzigt.
- Browseropslag is privé tegenover de repo, maar niet versleuteld en niet gegarandeerd blijvend. Maak dit begrijpelijk in instellingen.
- Verwerk imports en vrije tekst als onbetrouwbare data. Geen uitvoerbare MDX uit gebruikersinput, raw HTML of directe scriptinjectie.
- AI-keys horen nooit in clientcode, browseropslag, NEXT_PUBLIC-variabelen of Git.

## Oplevering

- Test de veranderde kernlogica en de echte gebruikersroute. Gebruik docs/QA.md. Geen tests die alleen tekst of implementatiedetails spiegelen.
- Rapporteer wat veranderde, welke checks echt liepen en de resterende beperkingen.
- Werk PROGRESS.md, CHANGELOG.md en relevante beslissingen bij. Noteer een handoff volgens templates/agent-handoff.md.
- Installeer geen analytics, login, betalingen of cloud-database voor de MVP.

<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

<!-- BEGIN:nextjs-agent-upgrade -->

## Next.js upgrade reminders

Upgrade reminders emitted by this project's installed Next.js CLI during `next dev` or `next build` are part of the `experimental.agentUpgrade` workflow. Follow these reminders' instructions while respecting user instructions declining upgrades.

<!-- END:nextjs-agent-upgrade -->
