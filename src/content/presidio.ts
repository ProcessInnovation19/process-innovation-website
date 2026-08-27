/**
 * Livelli di presidio tecnico.
 * Fonte: tabella ufficiale del committente «I livelli di presidio tecnico»,
 *        docs/02_AEP_SERVICE_MODEL.md §"Livelli di presidio tecnico",
 *        docs/05_SITE_ARCHITECTURE_AND_COPY.md §"Presidio tecnico".
 *
 * Asse distinto dai livelli di gestione rete (profondità di controllo).
 * I canoni di presidio e la tariffa ordinaria sono pubblicabili.
 * Le tariffe puntuali degli interventi prioritari extra-orario non sono in
 * tabella: non inventarle.
 */

export const presidio = {
  title: "Cinque livelli di presidio. Il canone compra priorità e conoscenza, non la risoluzione al minuto.",
  body: "Il presidio mantiene nel tempo la conoscenza dell'ambiente, la disponibilità del team e la priorità di gestione. Non è un pacchetto di ore da scalare quando qualcosa si rompe.",
  hours: "Lunedì–venerdì, 09:00–18:00, esclusi i festivi. I tempi si calcolano in ore lavorative. Una richiesta arrivata nel weekend o in un giorno festivo si considera ricevuta all'inizio del primo giorno lavorativo successivo.",
  intake:
    "Presa in carico non è risoluzione: è la valutazione iniziale, la classificazione del ticket e la pianificazione della gestione.",
  ordinaryRate: "Tariffa attività ordinaria: 75 €/ora per tutti i livelli, per attività svolte in orario di operatività.",
  priorityNote:
    "Gli interventi prioritari — richieste fuori dalla programmazione ordinaria — comportano una riorganizzazione del team. Le tariffe variano in funzione del livello e della fascia oraria (orario di operatività oppure notturni e weekend) e si definiscono in proposta.",
} as const;

export const presidioLevels = [
  {
    id: "su-richiesta",
    code: "PR.00",
    level: 0,
    name: "Assistenza su richiesta",
    fee: "0 €/mese",
    response: "Nessun tempo garantito",
    priority: "Nessuna",
    priorityDepth: 0,
    intervention: "Solo su accettazione",
    notes: [
      "Nessun presidio attivo.",
      "Gestione in base alla disponibilità.",
      "Pianificazione non prioritaria.",
      "Interventi in orario di operatività.",
    ],
  },
  {
    id: "base",
    code: "PR.01",
    level: 1,
    name: "Presidio Base",
    fee: "100 €/mese",
    response: "Entro 72 ore lavorative",
    priority: "Base",
    priorityDepth: 1,
    intervention: "Richiedibile in base alla disponibilità",
    notes: [
      "Presidio e disponibilità del team di base.",
      "Pianificazione a priorità base.",
      "Interventi prioritari in orario di operatività.",
    ],
  },
  {
    id: "operativo",
    code: "PR.02",
    level: 2,
    name: "Presidio Operativo",
    fee: "250 €/mese",
    response: "Entro 48 ore lavorative",
    priority: "Media",
    priorityDepth: 2,
    intervention: "Priorità sulle attività ordinarie",
    notes: [
      "Presidio operativo con referente stabile.",
      "Accesso prioritario, se necessario, in orario di operatività.",
      "Possibile intervento extra-orario in base alla disponibilità.",
    ],
  },
  {
    id: "prioritario",
    code: "PR.03",
    level: 3,
    name: "Presidio Prioritario",
    fee: "600 €/mese",
    response: "Entro 24 ore lavorative",
    priority: "Alta",
    priorityDepth: 3,
    intervention: "Alta priorità",
    notes: [
      "Presidio prioritario con referente stabile e backup.",
      "Pianificazione ad alta priorità.",
      "Accesso prioritario anche extra-orario e nel weekend, in base alla disponibilità.",
    ],
  },
  {
    id: "dedicato",
    code: "PR.04",
    level: 4,
    name: "Presidio Dedicato",
    fee: "1.350 €/mese",
    response: "Entro 4 ore lavorative",
    priority: "Massima",
    priorityDepth: 4,
    intervention: "Priorità massima",
    notes: [
      "Risorsa dedicata e team di supporto.",
      "Priorità massima su tutte le richieste.",
      "Canale dedicato; interventi prioritari sempre disponibili, anche extra-orario, rispetto alla programmazione ordinaria.",
    ],
  },
] as const;

export const PRESIDIO_MAX_PRIORITY = 4;
