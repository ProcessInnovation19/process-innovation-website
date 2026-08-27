import type { Metadata } from "next";

import { CompanyView } from "@/components/views/CompanyView";

export const metadata: Metadata = {
  title: "Identità & Mission",
  description:
    "Chi siamo e perché partiamo dal processo di lavoro, prima della tecnologia. Process & Innovation è il brand di FL Solving System S.r.l.",
};

export default function CompanyPage() {
  return <CompanyView />;
}
