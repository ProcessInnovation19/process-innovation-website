import type { Metadata } from "next";

import { ContactView } from "@/components/views/ContactView";

export const metadata: Metadata = {
  title: "Analisi & Contatti",
  description:
    "Inizia con noi: una prima analisi di come lavori oggi. Non è il canale ticket di chi è già in presidio.",
};

export default function ContactPage() {
  return <ContactView />;
}
