/**
 * Analisi & Contatti — «inizia con noi».
 * Fonte: docs/05_SITE_ARCHITECTURE_AND_COPY.md §"ANALISI & CONTATTI".
 *
 * Non è il canale ticket di chi è già in presidio.
 *
 * PUNTO APERTO (docs/08 §"Conversione"): i recapiti pubblici definitivi e la
 * destinazione del form non sono ancora stati decisi. Nessun recapito viene
 * inventato: `publicContacts` resta vuoto e la UI mostra uno slot placeholder
 * esplicito. Per pubblicare, aggiungere qui le voci definitive.
 */

export const contact = {
  code: "CTA",
  title: "Raccontaci come lavori oggi.",
  body: "Qui inizia il confronto, non l'assistenza quotidiana. Partiamo da una breve analisi di sedi, rete, dispositivi, servizi e criticità — o da un progetto da capire. Chi è già in presidio usa il canale operativo già concordato.",
} as const;

export const contactIntents = [
  {
    id: "aep",
    code: "AVV.01",
    title: "Analisi A&P",
    body: "Prima lettura dell'ambiente: sedi, rete, dispositivi, servizi, criticità. Da lì un piano di gestione continuativa, se ha senso.",
  },
  {
    id: "progetto",
    code: "AVV.02",
    title: "Un progetto",
    body: "Capire cosa serve sviluppare e se è sostenibile a trecentosessanta gradi. Non una lista da eseguire alla cieca.",
  },
] as const;

export type PublicContact = {
  label: string;
  value: string;
  href?: string;
};

/** Vuoto finché i recapiti pubblici non sono confermati (docs/08). */
export const publicContacts: PublicContact[] = [];

export const contactPlaceholderNote =
  "Recapiti pubblici in fase di definizione. Nel frattempo il modulo raccoglie quanto serve alla prima analisi.";

export type ContactField = {
  name: string;
  label: string;
  type: "text" | "email" | "tel" | "number" | "textarea" | "radio";
  required: boolean;
  autoComplete?: string;
  placeholder?: string;
  options?: readonly { value: string; label: string }[];
};

/** Campi minimi da docs/05: avvio, non ticket. */
export const contactFields: ContactField[] = [
  {
    name: "tipo",
    label: "Da dove partiamo",
    type: "radio",
    required: true,
    options: [
      { value: "aep", label: "Analisi Assistenza & Prevenzione" },
      { value: "progetto", label: "Un progetto da valutare" },
      { value: "altro", label: "Altro confronto" },
    ],
  },
  { name: "nome", label: "Nome e cognome", type: "text", required: true, autoComplete: "name" },
  { name: "azienda", label: "Azienda", type: "text", required: true, autoComplete: "organization" },
  { name: "email", label: "Email", type: "email", required: true, autoComplete: "email" },
  { name: "telefono", label: "Telefono (opzionale)", type: "tel", required: false, autoComplete: "tel" },
  { name: "sedi", label: "Numero indicativo di sedi", type: "number", required: false },
  { name: "postazioni", label: "Numero indicativo di postazioni", type: "number", required: false },
  {
    name: "messaggio",
    label: "Come lavorate oggi?",
    type: "textarea",
    required: true,
    placeholder: "Processi, rete, dispositivi, vincoli, cosa vorresti mettere sotto controllo o sviluppare.",
  },
];
