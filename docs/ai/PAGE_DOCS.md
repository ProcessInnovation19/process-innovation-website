# Page / section docs

Mappa sezioni del sito. La copy/architettura canonica resta nei docs numerati (`docs/05` in particolare); qui c'è la corrispondenza con il codice.

## Route

| Route | Vista | Blocchi | Source docs |
|-------|-------|---------|-------------|
| `/` — **home = mappa** | `BriefingMap` | payoff (`site.tagline`) + briefing delle cinque sezioni; all'apertura velo di boot in `layout.tsx` | `docs/05`, `docs/06` |
| `/progetti-e-sviluppo` | `ProjectsView` | ogni blocco: titolo + descrizione + immagine a destra + infografica HUD dedicata sotto (SEC.12 due flussi contrapposti; SEC.13 catena in 5 passi; SEC.14 filtro richiesta → 3 verifiche → 2 esiti; SEC.15 fabbrica-di-software vs hub processo/infrastruttura/sviluppo); placeholder sostituibili in `projects.ts` `visual.src` | `docs/00`, `docs/05` |
| `/assistenza-e-prevenzione` | `AepView` | ModelComparison, WhatWeManage, HowItWorks, **Presidio**, Levels (rete), Outcomes, HardwareModes, ContactCta | `docs/02`, `docs/03`, `docs/05` |
| `/soluzioni-e-partner` | `PartnersView` | quadro soluzioni, EndpointSecurity, AiSupervision, Connectivity, ContactCta | `docs/04`, `docs/99` |
| `/identita-e-mission` | `CompanyView` | mission, identità, risultati percepiti, nota di ambito, Company, ContactCta | `docs/00`, `docs/01`, `docs/05` |
| `/analisi-e-contatti` | `ContactView` | intenti di avvio (analisi A&P / progetto), ContactForm + riferimenti | `docs/05`, `docs/08` |

Redirect 301: `/cosa-gestiamo` → `/assistenza-e-prevenzione`; `/contatti` e `/ticket-e-contatti` → `/analisi-e-contatti`; `/process-innovation` → `/identita-e-mission`.

Ogni vista è renderizzata da due route: la pagina intera (`src/app/<slug>/page.tsx`) e la finestra (`src/app/@modal/(.)<slug>/page.tsx`). Il contenuto non è duplicato.

**Dove sono finiti i blocchi della vecchia home.** L'hero di `docs/05` è l'intestazione della mappa; il blocco «modello a guasto vs A&P» e i «quattro risultati» aprono la sezione Assistenza & Prevenzione, di cui sono contenuto proprio. «Cosa gestiamo» è fuso in A&P. Nessun blocco di `docs/05` è stato eliminato.

I blocchi vivono in `src/components/sections/` e sono riusabili fra viste.

## Navigazione

Non c'è un menu nell'intestazione. Le route si raggiungono da:

- la **mappa** (`/`), tramite il comando **«Scopri di più»** nel pannello di dettaglio — le voci al centro selezionano soltanto;
- le CTA in fondo a ogni sezione.

Per aggiungere una sezione servono quattro cose: una voce in `sections` (`src/content/site.ts`, con `code`, `short`, `descriptor`, `highlights`, `visual`), una vista in `src/components/views/`, la pagina intera in `src/app/<slug>/` e la route intercettata in `src/app/@modal/(.)<slug>/`.

## Identificatori di sistema

I codici `SEC.xx` sono **identificatori stabili di sezione**, non un indice progressivo: la stessa sezione porta lo stesso codice su ogni route. Per questo su una singola pagina la numerazione può presentare salti.

| Codice | Sezione |
|--------|---------|
| `SEC.01` | Modello a guasto vs A&P |
| `SEC.02` | Quattro risultati |
| `SEC.03` | Come funziona A&P |
| `SEC.04` | Livelli di gestione rete |
| `SEC.05` | Due modalità hardware |
| `SEC.06` | Cosa gestiamo (dentro A&P) |
| `SEC.07` | AI supervision |
| `SEC.08` | Sicurezza endpoint |
| `SEC.09` | Comunicazioni & connettività |
| `SEC.10` | Identità & Mission |
| `SEC.11` | Presidio tecnico |
| `SEC.12` | Progetti — strumento e mestiere |
| `SEC.13` | Progetti — metodo |
| `SEC.14` | Progetti — perché sceglierci |
| `SEC.15` | Progetti — confine |
| `CTA` | Blocco Analisi & Contatti |

## Vincoli di contenuto per sezione

| Sezione | Vincolo | Fonte |
|---------|---------|-------|
| Due modalità hardware | Mai “noleggio operativo”, “leasing”, “comodato”. Solo modello operativo: infrastruttura fornita e gestita nell'ambito del servizio. | `docs/02`, `docs/99` |
| Livelli di gestione rete | Nessun prezzo dei piani rete. Solo progressione di profondità del controllo. Distinti dal presidio. | `docs/02`, `docs/08` |
| Presidio tecnico | Canoni e tariffa ordinaria pubblicabili dalla tabella ufficiale. Nessuna tariffa inventata per interventi prioritari extra-orario. Presa in carico ≠ risoluzione. | `docs/02`, `docs/05` |
| Dati & Backup | Nessun prodotto specifico, nessun tempo di ripristino universale. | `docs/03` §1–2 |
| AI supervision | “AI supervisionata” / “analisi assistita da AI”. Email marcata *in evoluzione*. | `docs/03` §4–5, `docs/05` |
| Sicurezza endpoint | Solo funzioni verificate; nessuna invulnerabilità; nessun EDR/MDR/XDR. | `docs/04`, `docs/99` |
| Comunicazioni & connettività | Voxloud come soluzione partner. Nessun riferimento a IP pubblico fisso/statico. | `docs/04`, `docs/08`, `docs/99` |
| Progetti & Sviluppo | Non software house. Nessuno stack, tempo di consegna, case study o prezzo di progetto. | `docs/00`, `docs/05` |
| Nota di ambito | Stampanti professionali seguite da fornitori dedicati: nota secondaria, non messaggio principale. | `docs/01`, `docs/05` |
| Identità & Mission | Brand Process & Innovation nei testi; la voce di mappa non è il nome dell'azienda. | `docs/01`, `docs/05` |
| Analisi & Contatti | Nessun recapito inventato. Non è il canale ticket di chi è già in presidio. | `docs/08` |
