import { ConnectionField, ConnectionNode } from "@/components/connections/ConnectionField";
import { chainEdges } from "@/components/connections/patterns";
import { BenefitTile, Reveal, Section, SectionHeader, SystemLabel, TechImageFrame } from "@/components/hud";
import { PageHero } from "@/components/layout/PageHero";
import { ContactCtaSection } from "@/components/sections/ContactCtaSection";
import {
  craftArgument,
  projectBoundary,
  projectMethod,
  projectsHero,
  whyChooseUs,
} from "@/content/projects";

const generateIds = craftArgument.generate.steps.map((_, index) => `gen-${index}`);
const designIds = craftArgument.design.steps.map((_, index) => `des-${index}`);
const FLOW_EDGES = [
  ...chainEdges(generateIds, "structural"),
  ...chainEdges(designIds, "active"),
];
const METHOD_EDGES = chainEdges(projectMethod.steps.map((step) => `prj-${step.id}`));
const WHY_EDGES = chainEdges(whyChooseUs.map((item) => `why-${item.id}`));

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
        aside={
          <TechImageFrame
            code="IMG.06"
            label="Giudizio"
            caption="L'AI accelera chi sa già leggere il problema. Non è il progetto."
            src="/visuals/page-ai-segnali.png"
            ratio="wide"
          />
        }
      />

      <Section id="mestiere" divider>
        <SectionHeader
          code="SEC.12"
          eyebrow="Strumento e mestiere"
          title={craftArgument.title}
        />

        <div className="mt-8 flex max-w-3xl flex-col gap-4">
          {craftArgument.paragraphs.map((paragraph) => (
            <Reveal key={paragraph.slice(0, 40)}>
              <p className="text-pretty text-base leading-relaxed text-hud-text-dim">{paragraph}</p>
            </Reveal>
          ))}
        </div>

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
          title="Sceglierci su un progetto significa avere qualcuno che risponde anche di ciò che non va costruito."
        />

        <ConnectionField
          edges={WHY_EDGES}
          className="mt-12 grid gap-4 md:grid-cols-2"
        >
          {whyChooseUs.map((item, index) => (
            <Reveal key={item.id} delay={index * 80} className="h-full">
              <BenefitTile
                code={item.code}
                title={item.title}
                description={item.description}
                anchorId={`why-${item.id}`}
                className="h-full"
              />
            </Reveal>
          ))}
        </ConnectionField>
      </Section>

      <Section id="confine" divider space="tight">
        <Reveal>
          <div className="hud-panel hud-panel--quiet">
            <div className="hud-panel__head">
              <SystemLabel tone="active">LIM.01</SystemLabel>
              <SystemLabel>Posizionamento</SystemLabel>
            </div>
            <div className="flex flex-col gap-3 p-5 md:p-8">
              <h2 className="max-w-[22ch] text-balance text-2xl font-semibold tracking-tight text-hud-text-strong">
                {projectBoundary.title}
              </h2>
              <p className="max-w-3xl text-pretty text-base leading-relaxed text-hud-text-dim">
                {projectBoundary.body}
              </p>
            </div>
          </div>
        </Reveal>
      </Section>

      <ContactCtaSection />
    </>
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
