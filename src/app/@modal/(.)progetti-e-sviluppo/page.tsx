import { SectionWindow } from "@/components/nav/SectionWindow";
import { ProjectsView } from "@/components/views/ProjectsView";

/** Apertura in finestra dalla mappa. Il link diretto rende la pagina intera. */
export default function ProjectsWindow() {
  return (
    <SectionWindow code="01" label="Progetti & Sviluppo">
      <ProjectsView inWindow />
    </SectionWindow>
  );
}
