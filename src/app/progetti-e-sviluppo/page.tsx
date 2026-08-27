import type { Metadata } from "next";

import { ProjectsView } from "@/components/views/ProjectsView";

export const metadata: Metadata = {
  title: "Progetti & Sviluppo",
  description:
    "Progettazione e sviluppo a partire dal processo: verifichiamo se il progetto è sostenibile a 360°, poi sviluppiamo solo ciò che merita di esistere.",
};

export default function ProjectsPage() {
  return <ProjectsView />;
}
