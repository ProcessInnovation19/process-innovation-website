/**
 * Progetti & Sviluppo.
 * Fonte: docs/05_SITE_ARCHITECTURE_AND_COPY.md §"PROGETTI & SVILUPPO",
 *        docs/00_VISION.md (non software house generica),
 *        docs/01_BRAND_POSITIONING.md (processo prima della tecnologia).
 *
 * Vincoli: nessun stack, nessun tempo di consegna, nessun case study,
 * nessun prezzo di progetto. L'AI è ausilio, non sostituto del giudizio.
 */

export const projectsHero = {
  title: "Progettare non è generare. È decidere cosa merita di esistere.",
  intro:
    "Oggi chiunque può produrre una prima versione di qualcosa. Pochi sanno dire se quella versione regge al lavoro reale: processi, costi, integrazioni, manutenzione nel tempo. Noi partiamo da lì. Sviluppiamo solo dopo aver verificato che il progetto sia sostenibile a trecentosessanta gradi.",
} as const;

export const craftArgument = {
  title: "Lo strumento non sostituisce il mestiere.",
  paragraphs: [
    "L'intelligenza artificiale ha abbassato la soglia per iniziare: un'interfaccia, un'automazione, una prima versione di un processo. Ha anche creato l'illusione che iniziare e consegnare siano la stessa cosa.",
    "Imbiancare una stanza da soli è possibile. Si copre, si procede, e poi emergono i bordi, le colature, il tempo che si credeva risparmiato, il lavoro da rifare. Un professionista non porta solo il rullo: porta preparazione, gli strumenti giusti e la capacità di vedere prima ciò che dopo diventa un problema.",
    "Con un progetto digitale o infrastrutturale accade lo stesso. L'AI, in mano a chi conosce il dominio, accelera analisi, verifiche, prototipi. Da sola produce risultati plausibili, che ancora non sanno se reggono al modo in cui l'azienda lavora davvero.",
    "Avere solo lo strumento è come presentarsi a una gara con un'auto di serie contro una preparata: la cilindrata c'è; manca setup, lettura delle condizioni, giudizio su quando non spingere.",
  ],
  generate: {
    code: "FLOW.G",
    label: "Generare",
    steps: ["Prompt", "Output", "Sembra fatto", "Ritocchi", "Debito"],
    note: "Il risultato è plausibile. Non è detto che sia sostenibile.",
  },
  design: {
    code: "FLOW.P",
    label: "Progettare",
    steps: ["Processo", "Sostenibilità", "Scelte", "Sviluppo", "Sistema vivibile"],
    note: "Il valore è dire anche cosa non va costruito.",
  },
} as const;

export const projectMethod = {
  title: "Non eseguiamo una lista. Verifichiamo se quella lista ha senso.",
  intro:
    "Ci dedichiamo a capire cosa serve sviluppare — e, a trecentosessanta gradi, se il progetto regge. Non ci limitiamo a fare ciò che viene detto.",
  steps: [
    {
      id: "processo",
      code: "PRJ.01",
      title: "Capire il processo",
      description:
        "Come lavorate oggi, dove si inceppa, cosa serve davvero: non cosa è di moda costruire.",
    },
    {
      id: "sostenibilita",
      code: "PRJ.02",
      title: "Valutare la sostenibilità",
      description:
        "Tecnica, operativa, economica, manutenibilità. Se il progetto non regge a 360°, lo diciamo prima.",
    },
    {
      id: "progettare",
      code: "PRJ.03",
      title: "Progettare",
      description:
        "Architettura, vincoli, integrazioni con ciò che già c'è. Scelte esplicite, non accumulo di funzioni.",
    },
    {
      id: "sviluppare",
      code: "PRJ.04",
      title: "Sviluppare",
      description: "Solo ciò che merita di esistere, con l'ambiente reale in mente.",
    },
    {
      id: "consegnare",
      code: "PRJ.05",
      title: "Consegnare in un sistema",
      description:
        "Un progetto ha senso se poi può vivere: gestione, responsabilità, evoluzione. Non un artefatto isolato.",
    },
  ],
} as const;

export const whyChooseUs = [
  {
    id: "verifica",
    code: "WHY.01",
    title: "Prima se va fatto",
    description:
      "Non ci limitiamo a fare ciò che viene chiesto. Prima capiamo se va fatto, con quale perimetro, e a quale costo reale nel tempo.",
  },
  {
    id: "processo",
    code: "WHY.02",
    title: "Il processo, non il catalogo",
    description: "Partiamo dal modo in cui lavorate, non da un elenco di tecnologie da vendere.",
  },
  {
    id: "continuita",
    code: "WHY.03",
    title: "Poi deve poter vivere",
    description:
      "Un progetto dialoga con l'infrastruttura. Se serve, può entrare sotto Assistenza & Prevenzione invece di restare un oggetto a sé.",
  },
  {
    id: "giudizio",
    code: "WHY.04",
    title: "L'AI è un ausilio",
    description:
      "Accelera chi sa già leggere il problema. Non è il progetto, e non sostituisce il giudizio su ciò che regge.",
  },
] as const;

export const projectBoundary = {
  title: "Non siamo una fabbrica di software.",
  body: "Process & Innovation non traduce un capitolato in codice e basta. Stiamo nel mezzo: processo, infrastruttura, sviluppo. Se viene chiesto di «fare quello che è stato detto» senza verificare se regge, il lavoro vero è quella verifica — anche quando la risposta è non farlo, o farlo in un altro modo.",
} as const;
