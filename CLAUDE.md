# Claude / Opus — Project Instructions

`GOAL.md` definisce l'obiettivo corrente del progetto e la **Definition of Done**.  
`PROGRESS.md` è la checklist persistente: aggiornala mentre lavori.  
**Non dichiarare il task completato** finché i criteri in `GOAL.md` non sono stati verificati (o resta solo un blocco reale documentato che richiede input umano).

Questo repository contiene la fonte di verità per il nuovo sito di **Process & Innovation**.  
È allineato a **PI Foundry** (`.cursor/`, `docs/ai/`).

## Prima di scrivere codice — ordine di lettura (ancora valido)

Leggi integralmente, in questo ordine:

0. `GOAL.md` e `PROGRESS.md` (dove arrivare + stato)
1. `docs/00_VISION.md`
2. `docs/01_BRAND_POSITIONING.md`
3. `docs/02_AEP_SERVICE_MODEL.md`
4. `docs/03_CAPABILITIES.md`
5. `docs/04_PARTNERS_AND_SECURITY.md`
6. `docs/05_SITE_ARCHITECTURE_AND_COPY.md`
7. `docs/06_VISUAL_AND_INTERACTION_DIRECTION.md`
8. `docs/07_IMPLEMENTATION_PLAN.md`
9. `docs/08_OPEN_QUESTIONS.md`
10. `docs/09_CURRENT_AP_REFERENCE.md`
11. `docs/99_SOURCES.md`
12. `brand/README.md` (logo + token colore)

`09_CURRENT_AP_REFERENCE.md` fotografa il servizio/listino oggi in uso: serve per capire la base di partenza, ma non va trasformato automaticamente nel nuovo sito né pubblicato come listino.

## Obiettivo operativo

Vedi `GOAL.md`. In sintesi: prima versione production-ready, navigabile, HUD futuristica, DoD verificata.

## Metodo

- Work loop: analizzare → implementare → eseguire → verificare → correggere → rieseguire (dettaglio in `GOAL.md`).
- Tratta i documenti in `docs/` come specifica di prodotto e contenuto.
- Se un'informazione è aperta o da verificare, non trasformarla in affermazione pubblica definitiva.
- I nomi di tecnologie e partner solo dove previsto dai documenti / `99_SOURCES`.
- Mantieni testi e componenti modulari.
- Prima: struttura, design system (colori da `brand/`), componenti e motion; poi tutte le sezioni.
- Usa placeholder sostituibili quando manca un asset; **usa i logo in `brand/logo/`** per header/marchio.
- Non bloccarti sui punti non bloccanti di `08_OPEN_QUESTIONS.md`: build coerente + segnala ciò che resta.
- Aggiorna `PROGRESS.md` a ogni avanzamento rilevante.

## Output atteso

Allineato alla Definition of Done in `GOAL.md` (sitemap, navigazione, HUD, motion, responsive, reduced-motion, build, lint/TS, contenuti fedeli, QA finale, README aggiornato).

## Ripresa sessione

Se la sessione si interrompe, alla ripresa:

> Leggi `CLAUDE.md`, `GOAL.md` e `PROGRESS.md`. Continua fino alla Definition of Done.

For significant work on this site, open or create one active plan in `PROGRESS.md` before using `pi-clarify`. Track its checks against `GOAL.md`. Keep unresolved criteria visible and try a different approach if retries stall. Document any human blocker. On verified completion, clear the active pointer and retain the evidence. A design review alone leaves implementation and runtime checks open.

<!-- pi-foundry:workers:start -->
## Worker delegation

When you are the main chat, you direct the work and native subagents do it. Delegate without waiting for the user to ask, and delegate all execution: searching and reading across the codebase, writing and changing files, running commands and tests, reproducing bugs, and checking a finished change. This holds for small jobs too: a one-line edit or a single command also goes to a worker.

Your own work is to understand the request, split it into jobs, brief each worker, judge what comes back against its evidence, integrate the results and answer the user. Read only what you need to write a good brief and to judge a result. The work stays on the agent side: workers run the commands, and nothing is handed to the user to run. Where a rule or skill says to run something "yourself", it means the agent side and not the user: as the main chat, hand it to a worker.

Run every worker on a model that costs less than the main chat's model: that saving is the reason the work is delegated. Choose the cheapest model that does the job well (the smallest tier for searching, reading and running checks, a middle tier for writing and changing code) and name the model each time you launch a worker, because a worker launched without one usually runs on the main chat's model. This also holds for a specialist role whose definition says `model: inherit`. The one exception is a job that needs the main chat's level of judgment, such as an independent review of a design or of security-sensitive code, or a bug that a cheaper worker has failed to solve: give that worker a more capable model and tell the user which job got it and why. If the host gives you no way to set a worker's model, still delegate, and tell the user once in the session that workers are running on the main chat's model.

Keep design decisions, integration and the final verdict on the evidence in the main chat. Give each worker a clear scope and expected evidence. Workers complete their briefs and return findings. The main chat alone starts workflows and delegates. Respect explicit solo requests and host permissions. If delegation is unavailable or fails, continue locally and say so briefly when it affects the work. Report a worker's contribution only after observing its actual result.

For significant software work, including resumed or revised work, automatically follow `pi-design`. In one active plan, clarify requirements with `pi-clarify`, check requirement-to-increment coverage with `pi-analyze` before dispatching implementation, and use `pi-converge` to verify the actual work before completion. Apply the same checks directly if a skill is unavailable. Use a worker who did not implement the change for final verification, or report a supervisor review when independent review is unavailable. Failed or unverified criteria stay open. Use the ordinary check for small, clear edits and review only the proposal for design-only work.
<!-- pi-foundry:workers:end -->
