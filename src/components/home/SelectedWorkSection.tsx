import Link from "next/link";
import { ArrowRight } from "lucide-react";
import type { ProjectEntry } from "@/content/types";
import { IllustratedCover } from "@/components/illustrations/IllustratedCover";

interface SelectedWorkSectionProps {
  projects: ProjectEntry[];
}

export function SelectedWorkSection({ projects }: SelectedWorkSectionProps) {
  return (
    <section
      id="selected-work"
      className="border-y-[1.5px] border-ink bg-cream-dark/45 py-14"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="mb-8 flex flex-wrap items-end justify-between gap-4">
          <div>
            <p className="font-mono text-xs uppercase tracking-[0.18em] text-teal">
              02 · Selected Work
            </p>
            <h2 className="mt-1 font-serif text-2xl font-semibold text-ink sm:text-3xl">
              Case Studies in Systems &amp; Product Craft
            </h2>
          </div>
          <p className="max-w-md text-sm text-ink-muted">
            Three applied projects spanning continuity-aware storytelling, ocean-data exploration,
            and sustainable habit design.
          </p>
        </div>

        {/* All three cards remain visible on desktop (md:grid-cols-3) and stack on mobile */}
        <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
          {projects.map((project) => (
            <article
              key={project.slug}
              className="notebook-card flex flex-col justify-between overflow-hidden transition-transform hover:-translate-y-1"
            >
              <div>
                <div className="relative">
                  <IllustratedCover kind={project.coverKind} compact />
                  <span className="absolute left-3 top-3 border border-ink bg-cream px-2 py-0.5 font-mono text-[10px] uppercase tracking-wider text-ink">
                    {project.statusBadge}
                  </span>
                </div>

                <div className="p-5">
                  <p className="font-mono text-[11px] uppercase tracking-wider text-teal">
                    {project.fieldCode}
                  </p>
                  <h3 className="mt-1.5 font-serif text-xl font-semibold text-ink">
                    {project.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-ink-muted">
                    {project.summary}
                  </p>

                  <div className="mt-4 flex flex-wrap gap-1.5">
                    {project.technologies.slice(0, 4).map((tech) => (
                      <span
                        key={tech}
                        className="border border-ink/30 bg-cream px-2 py-0.5 font-mono text-[10px] text-ink-muted"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>
              </div>

              <div className="border-t border-ink/20 bg-cream px-5 py-3.5">
                <Link
                  href={`/projects/${project.slug}`}
                  className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-wider text-teal-dark underline decoration-teal/40 underline-offset-4 hover:text-teal"
                >
                  <span>Open Case Study</span>
                  <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                </Link>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
