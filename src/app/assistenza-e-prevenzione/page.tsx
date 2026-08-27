import type { Metadata } from "next";

import { AepView } from "@/components/views/AepView";

export const metadata: Metadata = {
  title: "Assistenza & Prevenzione",
  description:
    "A&P è gestione IT continuativa: ambiente sotto controllo, moduli gestiti, presidio tecnico e intervento su ciò che già conosciamo.",
};

export default function AepPage() {
  return <AepView />;
}
