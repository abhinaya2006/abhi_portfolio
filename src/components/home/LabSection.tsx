import type { LabExperiment } from "@/content/types";
import { OptionalLinkButtons } from "@/components/shared/OptionalLinkButtons";

interface LabSectionProps {
  experiments: LabExperiment[];
}

export function LabSection({ experiments }: LabSectionProps) {
  return (
    <section id="lab" className="border-t-[1.5px] border-ink bg-cream py-14">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="mb-8 flex flex-wrap items-end justify-between gap-4">
          <div>
            <p className="font-mono text-xs uppercase tracking-[0.18em] text-teal">
              04 · Field Lab
            </p>
            <h2 className="mt-1 font-serif text-2xl font-semibold text-ink sm:text-3xl">
              Compact Studies &amp; Experiments
            </h2>
          </div>
          <p className="max-w-md text-sm text-ink-muted">
            Focused technical sketches kept compact alongside the main case studies.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
          {experiments.map((experiment) => (
            <article key={experiment.id} className="notebook-card-sm flex flex-col justify-between p-5">
              <div>
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="font-mono text-xs uppercase tracking-wider text-teal">
                    {experiment.fieldCode} · {experiment.focusArea}
                  </span>
                  <span className="border border-ink bg-cream-dark px-2 py-0.5 font-mono text-[10px] uppercase tracking-wider text-ink">
                    {experiment.statusBadge}
                  </span>
                </div>

                <h3 className="mt-2.5 font-serif text-xl font-semibold text-ink">
                  {experiment.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-ink-muted">
                  {experiment.summary}
                </p>
              </div>

              <div className="mt-4">
                <div className="flex flex-wrap gap-1.5">
                  {experiment.technologies.map((tech) => (
                    <span
                      key={tech}
                      className="border border-ink/30 bg-cream-card px-2 py-0.5 font-mono text-[10px] text-ink-muted"
                    >
                      {tech}
                    </span>
                  ))}
                </div>

                <OptionalLinkButtons links={experiment.links} className="mt-4" />
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
