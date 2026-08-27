import { ConnectionField, ConnectionNode } from "@/components/connections/ConnectionField";
import { chainEdges } from "@/components/connections/patterns";
import { Reveal, Section, SectionHeader, SystemLabel } from "@/components/hud";
import { PRESIDIO_MAX_PRIORITY, presidio, presidioLevels } from "@/content/presidio";

const EDGES = chainEdges(presidioLevels.map((level) => `presidio-${level.id}`));

/**
 * Livelli di presidio tecnico: priorità e presa in carico.
 * Distinto dai livelli di gestione rete (profondità di controllo).
 */
export function PresidioSection() {
  return (
    <Section id="presidio" divider>
      <SectionHeader
        code="SEC.11"
        eyebrow="Presidio tecnico"
        title={presidio.title}
        intro={presidio.body}
      />

      <div className="mt-10 grid gap-4 md:grid-cols-3">
        <Reveal>
          <div className="hud-panel hud-panel--quiet h-full p-5">
            <SystemLabel>Orari di operatività</SystemLabel>
            <p className="mt-2 text-sm leading-relaxed text-hud-text-dim">{presidio.hours}</p>
          </div>
        </Reveal>
        <Reveal delay={80}>
          <div className="hud-panel hud-panel--quiet h-full p-5">
            <SystemLabel>Presa in carico</SystemLabel>
            <p className="mt-2 text-sm leading-relaxed text-hud-text-dim">{presidio.intake}</p>
          </div>
        </Reveal>
        <Reveal delay={160}>
          <div className="hud-panel hud-panel--quiet h-full p-5">
            <SystemLabel>Cosa compra il canone</SystemLabel>
            <p className="mt-2 text-sm leading-relaxed text-hud-text-dim">
              Conoscenza dell&apos;ambiente, disponibilità del team, priorità di gestione secondo il
              livello scelto.
            </p>
          </div>
        </Reveal>
      </div>

      <ConnectionField
        edges={EDGES}
        className="mt-12 grid gap-4 sm:grid-cols-2 xl:grid-cols-5"
      >
        {presidioLevels.map((level, index) => (
          <Reveal key={level.id} delay={index * 70} className="h-full">
            <article
              className={
                level.level === 0
                  ? "hud-panel hud-panel--quiet flex h-full flex-col"
                  : "hud-panel flex h-full flex-col"
              }
            >
              <div className="hud-panel__head">
                <ConnectionNode id={`presidio-${level.id}`} />
                <SystemLabel tone="active" className="tabular-nums">
                  {level.code}
                </SystemLabel>
              </div>

              <div className="flex flex-1 flex-col gap-3 p-5">
                <p className="font-mono text-[0.6875rem] tracking-[0.14em] text-hud-text-mute uppercase">
                  Livello {level.level}
                </p>
                <h3 className="text-base font-semibold tracking-tight text-hud-text-strong">
                  {level.name}
                </h3>
                <p className="font-mono text-sm tabular-nums text-hud-text">{level.fee}</p>

                <dl className="flex flex-col gap-2 text-sm">
                  <div>
                    <dt>
                      <SystemLabel>Presa in carico</SystemLabel>
                    </dt>
                    <dd className="mt-1 text-hud-text-dim">{level.response}</dd>
                  </div>
                  <div>
                    <dt>
                      <SystemLabel>Intervento</SystemLabel>
                    </dt>
                    <dd className="mt-1 text-hud-text-dim">{level.intervention}</dd>
                  </div>
                </dl>

                <ul className="flex flex-col gap-1.5">
                  {level.notes.map((note) => (
                    <li key={note} className="flex gap-2 text-xs leading-relaxed text-hud-text-mute">
                      <span
                        aria-hidden="true"
                        className="mt-[0.4rem] h-1 w-1 flex-none bg-hud-accent"
                      />
                      {note}
                    </li>
                  ))}
                </ul>

                <div className="mt-auto flex flex-col gap-2 pt-3">
                  <SystemLabel>Priorità</SystemLabel>
                  <div
                    className="flex gap-1"
                    role="img"
                    aria-label={`Priorità: ${level.priority}, ${level.priorityDepth} di ${PRESIDIO_MAX_PRIORITY}`}
                  >
                    {Array.from({ length: PRESIDIO_MAX_PRIORITY }).map((_, step) => (
                      <span
                        key={step}
                        className={
                          step < level.priorityDepth
                            ? "h-1.5 flex-1 bg-hud-accent"
                            : "h-1.5 flex-1 bg-hud-line"
                        }
                      />
                    ))}
                  </div>
                  <p className="font-mono text-[0.625rem] tracking-[0.12em] text-hud-text-mute uppercase">
                    {level.priority}
                  </p>
                </div>
              </div>
            </article>
          </Reveal>
        ))}
      </ConnectionField>

      <Reveal delay={150}>
        <div className="mt-8 grid gap-4 md:grid-cols-2">
          <p className="border-l border-hud-line-strong/70 pl-4 text-sm leading-relaxed text-hud-text-mute">
            {presidio.ordinaryRate}
          </p>
          <p className="border-l border-hud-line-strong/70 pl-4 text-sm leading-relaxed text-hud-text-mute">
            {presidio.priorityNote}
          </p>
        </div>
      </Reveal>
    </Section>
  );
}
