import {
  type ConnectionEdge,
  ConnectionField,
  ConnectionNode,
} from "@/components/connections/ConnectionField";
import { chainEdges, hubEdges } from "@/components/connections/patterns";
import { Reveal, Section, SectionHeader, SystemLabel, TechImageFrame } from "@/components/hud";
import { PageHero } from "@/components/layout/PageHero";
import { ContactCtaSection } from "@/components/sections/ContactCtaSection";
import {
  type ProjectVisual,
  craftArgument,
  projectBoundary,
  projectMethod,
  projectValue,
  projectsHero,
} from "@/content/projects";

const generateIds = craftArgument.generate.steps.map((_, index) => `gen-${index}`);
const designIds = craftArgument.design.steps.map((_, index) => `des-${index}`);
const FLOW_EDGES = [
  ...chainEdges(generateIds, "structural"),
  ...chainEdges(designIds, "active"),
];
const METHOD_EDGES = chainEdges(projectMethod.steps.map((step) => `prj-${step.id}`));

/* Filtro di verifica: richiesta → tre cancelli → due esiti. */
const gateIds = projectValue.gates.map((gate) => `val-gate-${gate.id}`);
const lastGateId = gateIds[gateIds.length - 1]!;
const VALUE_EDGES: ConnectionEdge[] = [
  { from: "val-in", to: gateIds[0]!, route: "vertical", tone: "active" },
  ...chainEdges(gateIds),
  { from: lastGateId, to: `val-out-${projectValue.outcomes.build.id}`, route: "vertical", tone: "active" },
  { from: lastGateId, to: `val-out-${projectValue.outcomes.stop.id}`, route: "vertical", tone: "structural" },
];

/* Posizionamento: linea retta della fabbrica vs hub nel mezzo. */
const BOUNDARY_EDGES: ConnectionEdge[] = [
  ...chainEdges(projectBoundary.factory.steps.map((_, index) => `pos-f-${index}`), "structural"),
  ...hubEdges(
    "pos-hub",
    projectBoundary.middle.pillars.map((pillar) => `pos-${pillar.id}`),
  ),
];

function SectionVisual({ visual }: { visual: ProjectVisual }) {
  return (
    <TechImageFrame
      code={visual.code}
      label={visual.label}
      caption={visual.caption}
      src={visual.src}
      ratio="wide"
    />
  );
}

/** Contenuto della sezione Progetti & Sviluppo. */
export function ProjectsView({ inWindow = false }: { inWindow?: boolean }) {
  return (
    <>
      <PageHero
        code="01"
        eyebrow="Progetti & Sviluppo"
        title={projectsHero.title}
        intro={projectsHero.intro}
        dense={inWindow}
        aside={<SectionVisual visual={projectsHero.visual} />}
      />

      <Section id="mestiere" divider>
        <SectionHeader
          code="SEC.12"
          eyebrow="Strumento e mestiere"
          title={craftArgument.title}
          intro={craftArgument.intro}
          aside={<SectionVisual visual={craftArgument.visual} />}
        />

        <ConnectionField edges={FLOW_EDGES} className="mt-12 grid gap-6 md:grid-cols-2 md:gap-8">
          <Reveal variant="slide-left" className="h-full">
            <FlowPanel
              prefix="gen"
              code={craftArgument.generate.code}
              label={craftArgument.generate.label}
              steps={craftArgument.generate.steps}
              note={craftArgument.generate.note}
              tone="muted"
            />
          </Reveal>
          <Reveal variant="slide-right" delay={120} className="h-full">
            <FlowPanel
              prefix="des"
              code={craftArgument.design.code}
              label={craftArgument.design.label}
              steps={craftArgument.design.steps}
              note={craftArgument.design.note}
              tone="active"
            />
          </Reveal>
        </ConnectionField>
      </Section>

      <Section id="metodo" divider>
        <SectionHeader
          code="SEC.13"
          eyebrow="Cosa facciamo"
          title={projectMethod.title}
          intro={projectMethod.intro}
          aside={<SectionVisual visual={projectMethod.visual} />}
        />

        <ConnectionField
          edges={METHOD_EDGES}
          className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-5"
        >
          {projectMethod.steps.map((step, index) => (
            <Reveal key={step.id} variant="boot" delay={index * 90} className="h-full">
              <article className="hud-panel hud-panel--quiet flex h-full flex-col gap-3 p-5">
                <div className="flex items-center gap-2.5">
                  <ConnectionNode id={`prj-${step.id}`} />
                  <SystemLabel tone="active" className="tabular-nums">
                    {step.code}
                  </SystemLabel>
                </div>
                <h3 className="text-base font-semibold tracking-tight text-hud-text-strong">
                  {step.title}
                </h3>
                <p className="text-sm leading-relaxed text-hud-text-dim">{step.description}</p>
              </article>
            </Reveal>
          ))}
        </ConnectionField>
      </Section>

      <Section id="perche" divider>
        <SectionHeader
          code="SEC.14"
          eyebrow="Il valore"
          title={projectValue.title}
          intro={projectValue.intro}
          aside={<SectionVisual visual={projectValue.visual} />}
        />

        <ConnectionField edges={VALUE_EDGES} className="mt-12 flex flex-col gap-6">
          <Reveal className="mx-auto w-full max-w-md">
            <div className="hud-panel flex flex-col gap-1.5 p-5 text-center">
              <div className="flex items-center justify-center gap-2.5">
                <ConnectionNode id="val-in" tone="active" />
                <span className="text-sm font-semibold tracking-tight text-hud-text-strong">
                  {projectValue.input.label}
                </span>
              </div>
              <p className="text-xs leading-relaxed text-hud-text-mute">
                {projectValue.input.note}
              </p>
            </div>
          </Reveal>

          <div className="grid gap-4 md:grid-cols-3">
            {projectValue.gates.map((gate, index) => (
              <Reveal key={gate.id} variant="boot" delay={index * 90} className="h-full">
                <article className="hud-panel hud-panel--quiet flex h-full flex-col gap-3 p-5">
                  <div className="flex items-center gap-2.5">
                    <ConnectionNode id={`val-gate-${gate.id}`} />
                    <SystemLabel tone="active" className="tabular-nums">
                      {gate.code}
                    </SystemLabel>
                  </div>
                  <h3 className="text-base font-semibold tracking-tight text-hud-text-strong">
                    {gate.title}
                  </h3>
                  <p className="text-sm leading-relaxed text-hud-text-dim">{gate.description}</p>
                </article>
              </Reveal>
            ))}
          </div>

          <div className="grid gap-4 md:grid-cols-2">
            <Reveal variant="slide-left" className="h-full">
              <OutcomePanel outcome={projectValue.outcomes.build} tone="active" />
            </Reveal>
            <Reveal variant="slide-right" delay={120} className="h-full">
              <OutcomePanel outcome={projectValue.outcomes.stop} tone="muted" />
            </Reveal>
          </div>
        </ConnectionField>

        <Reveal className="mt-6">
          <p className="mx-auto flex max-w-2xl items-baseline gap-3 text-xs leading-relaxed text-hud-text-mute">
            <SystemLabel tone="active" className="flex-none">
              AI
            </SystemLabel>
            {projectValue.aiNote}
          </p>
        </Reveal>
      </Section>

      <Section id="confine" divider>
        <SectionHeader
          code="SEC.15"
          eyebrow="Posizionamento"
          title={projectBoundary.title}
          intro={projectBoundary.intro}
          aside={<SectionVisual visual={projectBoundary.visual} />}
        />

        <ConnectionField
          edges={BOUNDARY_EDGES}
          className="mt-12 grid gap-6 md:grid-cols-2 md:gap-8"
        >
          <Reveal variant="slide-left" className="h-full">
            <FlowPanel
              prefix="pos-f"
              code={projectBoundary.factory.code}
              label={projectBoundary.factory.label}
              steps={projectBoundary.factory.steps}
              note={projectBoundary.factory.note}
              tone="muted"
            />
          </Reveal>

          <Reveal variant="slide-right" delay={120} className="h-full">
            <div className="hud-panel flex h-full flex-col">
              <div className="hud-panel__head">
                <SystemLabel tone="active" className="tabular-nums">
                  {projectBoundary.middle.code}
                </SystemLabel>
                <span className="text-sm font-medium text-hud-text-strong">
                  {projectBoundary.middle.label}
                </span>
              </div>

              <div className="flex flex-1 flex-col gap-5 p-5">
                <div className="flex items-center justify-center gap-2.5 py-1.5">
                  <ConnectionNode id="pos-hub" tone="active" />
                  <span className="text-sm font-semibold tracking-tight text-hud-text-strong">
                    {projectBoundary.middle.hub}
                  </span>
                </div>

                <div className="grid gap-3 sm:grid-cols-3">
                  {projectBoundary.middle.pillars.map((pillar) => (
                    <div
                      key={pillar.id}
                      className="flex flex-col gap-1.5 rounded-sm border border-hud-line/60 p-3.5"
                    >
                      <div className="flex items-center gap-2">
                        <ConnectionNode id={`pos-${pillar.id}`} tone="active" />
                        <span className="text-sm font-medium text-hud-text-strong">
                          {pillar.label}
                        </span>
                      </div>
                      <p className="text-xs leading-relaxed text-hud-text-mute">{pillar.note}</p>
                    </div>
                  ))}
                </div>
              </div>

              <p className="border-t border-hud-line/60 px-5 py-4 text-xs leading-relaxed text-hud-text-mute">
                {projectBoundary.middle.note}
              </p>
            </div>
          </Reveal>
        </ConnectionField>
      </Section>

      <ContactCtaSection />
    </>
  );
}

function OutcomePanel({
  outcome,
  tone,
}: {
  outcome: { id: string; code: string; title: string; description: string };
  tone: "muted" | "active";
}) {
  return (
    <article
      className={`hud-panel ${tone === "muted" ? "hud-panel--quiet" : ""} flex h-full flex-col gap-3 p-5`}
    >
      <div className="flex items-center gap-2.5">
        <ConnectionNode id={`val-out-${outcome.id}`} tone={tone === "active" ? "active" : "muted"} />
        <SystemLabel tone={tone === "active" ? "active" : "default"} className="tabular-nums">
          {outcome.code}
        </SystemLabel>
      </div>
      <h3 className="text-base font-semibold tracking-tight text-hud-text-strong">
        {outcome.title}
      </h3>
      <p className="text-sm leading-relaxed text-hud-text-dim">{outcome.description}</p>
    </article>
  );
}

function FlowPanel({
  prefix,
  code,
  label,
  steps,
  note,
  tone,
}: {
  prefix: string;
  code: string;
  label: string;
  steps: readonly string[];
  note: string;
  tone: "muted" | "active";
}) {
  return (
    <div className={`hud-panel ${tone === "muted" ? "hud-panel--quiet" : ""} flex h-full flex-col`}>
      <div className="hud-panel__head">
        <SystemLabel tone={tone === "active" ? "active" : "default"} className="tabular-nums">
          {code}
        </SystemLabel>
        <span className="text-sm font-medium text-hud-text-strong">{label}</span>
      </div>

      <ol className="flex flex-1 flex-col gap-0 p-5">
        {steps.map((step, index) => (
          <li key={step} className="flex items-center gap-3.5 py-2.5">
            <ConnectionNode id={`${prefix}-${index}`} tone={tone === "active" ? "active" : "muted"} />
            <SystemLabel className="w-6 tabular-nums">
              {String(index + 1).padStart(2, "0")}
            </SystemLabel>
            <span
              className={
                tone === "active"
                  ? "text-sm font-medium text-hud-text-strong"
                  : "text-sm text-hud-text-dim"
              }
            >
              {step}
            </span>
          </li>
        ))}
      </ol>

      <p className="border-t border-hud-line/60 px-5 py-4 text-xs leading-relaxed text-hud-text-mute">
        {note}
      </p>
    </div>
  );
}
