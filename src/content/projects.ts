/**
 * Progetti & Sviluppo.
 * Fonte: docs/05_SITE_ARCHITECTURE_AND_COPY.md §"PROGETTI & SVILUPPO",
 *        docs/00_VISION.md (non software house generica),
 *        docs/01_BRAND_POSITIONING.md (processo prima della tecnologia).
 *
 * Vincoli: nessun stack, nessun tempo di consegna, nessun case study,
 * nessun prezzo di progetto. L'AI è ausilio, non sostituto del giudizio.
 */

export type ProjectVisual = {
  code: string;
  label: string;
  caption: string;
  /** assente = placeholder HUD, sostituibile senza toccare il layout */
  src?: string;
};

export const projectsHero = {
  title: "Progettare non è generare. È decidere cosa merita di esistere.",
  intro:
    "Oggi chiunque può produrre una prima versione di qualcosa. Pochi sanno dire se quella versione regge al lavoro reale: processi, costi, integrazioni, manutenzione nel tempo. Noi partiamo da lì. Sviluppiamo solo dopo aver verificato che il progetto sia sostenibile a trecentosessanta gradi.",
  visual: {
    code: "IMG.01",
    label: "Giudizio",
    caption: "L'AI accelera chi sa già leggere il problema. Non è il progetto.",
    src: "/visuals/page-ai-segnali.png",
  } satisfies ProjectVisual,
} as const;

export const craftArgument = {
  title: "Lo strumento non sostituisce il mestiere.",
  intro:
    "L'AI ha abbassato la soglia per iniziare, non quella della responsabilità. Imbiancare da soli è possibile: si copre, poi emergono i bordi. Lo stesso vale per un progetto: lo strumento accelera chi conosce il mestiere; da solo produce qualcosa di plausibile, non di sostenibile.",
  visual: {
    code: "IMG.02",
    label: "Mestiere",
    caption: "Illustrazione — strumento e mestiere. Sostituibile senza cambiare il layout.",
  } satisfies ProjectVisual,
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
  visual: {
    code: "IMG.03",
    label: "Metodo",
    caption: "Illustrazione — il metodo di progetto. Sostituibile senza cambiare il layout.",
  } satisfies ProjectVisual,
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

/**
 * Il valore, reso come filtro di verifica: la richiesta attraversa tre
 * cancelli e può uscire in due modi. Anche il "no" è un risultato pagato.
 */
export const projectValue = {
  title: "Sceglierci significa rispondere anche di ciò che non va costruito.",
  intro:
    "Non eseguiamo un capitolato. Verifichiamo perimetro, sostenibilità e se il progetto può vivere nel tempo — anche quando la risposta è non farlo.",
  visual: {
    code: "IMG.04",
    label: "Valore",
    caption: "Illustrazione — perché sceglierci. Sostituibile senza cambiare il layout.",
  } satisfies ProjectVisual,
  input: {
    id: "richiesta",
    label: "La vostra richiesta",
    note: "Un'idea, un capitolato, un processo che non regge più.",
  },
  gates: [
    {
      id: "perimetro",
      code: "VER.01",
      title: "Va fatto?",
      description:
        "Non ci limitiamo a fare ciò che viene chiesto. Prima capiamo se va fatto, con quale perimetro, e a quale costo reale nel tempo.",
    },
    {
      id: "processo",
      code: "VER.02",
      title: "Regge al lavoro reale?",
      description:
        "Partiamo dal modo in cui lavorate, non da un elenco di tecnologie da vendere.",
    },
    {
      id: "vita",
      code: "VER.03",
      title: "Può vivere nel tempo?",
      description:
        "Un progetto dialoga con l'infrastruttura. Se serve, può entrare sotto Assistenza & Prevenzione invece di restare un oggetto a sé.",
    },
  ],
  outcomes: {
    build: {
      id: "si",
      code: "ESITO.A",
      title: "Si costruisce",
      description: "Solo ciò che ha superato la verifica: perimetro chiaro, scelte esplicite.",
    },
    stop: {
      id: "no",
      code: "ESITO.B",
      title: "Non si costruisce",
      description:
        "Ve lo diciamo prima, con il perché e le alternative. Anche questo è il lavoro per cui ci scegliete.",
    },
  },
  aiNote:
    "In ogni passaggio l'AI è un ausilio: accelera chi sa già leggere il problema. Non è il progetto, e non sostituisce il giudizio su ciò che regge.",
} as const;

/**
 * Confine di posizionamento, reso come contrasto: la linea retta
 * capitolato→codice contro il nostro punto nel mezzo.
 */
export const projectBoundary = {
  title: "Non siamo una fabbrica di software.",
  intro:
    "Process & Innovation non traduce un capitolato in codice e basta. Stiamo nel mezzo: processo, infrastruttura, sviluppo. Se viene chiesto di «fare quello che è stato detto» senza verificare se regge, il lavoro vero è quella verifica — anche quando la risposta è non farlo, o farlo in un altro modo.",
  visual: {
    code: "IMG.05",
    label: "Confine",
    caption: "Illustrazione — non una fabbrica di software. Sostituibile senza cambiare il layout.",
  } satisfies ProjectVisual,
  factory: {
    code: "POS.A",
    label: "La fabbrica di software",
    steps: ["Capitolato", "Codice", "Consegna"],
    note: "Esegue quello che è stato detto. Se regge al lavoro reale, non lo sa nessuno.",
  },
  middle: {
    code: "POS.B",
    label: "Dove stiamo noi",
    hub: "Process & Innovation",
    pillars: [
      { id: "processo", label: "Processo", note: "come lavorate davvero" },
      { id: "infrastruttura", label: "Infrastruttura", note: "dove il progetto vive" },
      { id: "sviluppo", label: "Sviluppo", note: "solo ciò che regge" },
    ],
    note: "Il progetto nasce dal processo e resta collegato all'infrastruttura che lo farà vivere.",
  },
} as const;
