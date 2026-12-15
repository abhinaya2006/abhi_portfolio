import Link from "next/link";
import { ArrowRight } from "lucide-react";
import type { ProjectEntry } from "@/content/types";
import { AssetFrame } from "@/components/shared/AssetFrame";
import { OptionalLinkButtons } from "@/components/shared/OptionalLinkButtons";

interface FeaturedResearchSectionProps {
  project: ProjectEntry;
  additionalResearch: ProjectEntry[];
}

export function FeaturedResearchSection({ project, additionalResearch }: FeaturedResearchSectionProps) {
  return (
    <section id="featured-research" className="mx-auto max-w-6xl px-4 py-14 sm:px-6 lg:px-8">
      <div className="mb-6 flex flex-wrap items-end justify-between gap-4">
        <div>
          <p className="font-mono text-xs uppercase tracking-[0.18em] text-teal">
            01 · Featured Solo Research
          </p>
          <h2 className="mt-1 font-serif text-2xl font-semibold text-ink sm:text-3xl">
            Lead Investigation
          </h2>
        </div>
        <span className="notebook-pill bg-ochre-light text-ink">
          {project.teamContext}
        </span>
      </div>

      <article className="notebook-card grid grid-cols-1 overflow-hidden lg:grid-cols-12">
        <div className="border-b-[1.5px] border-ink bg-cream-dark/50 p-4 sm:p-6 lg:col-span-5 lg:border-b-0 lg:border-r-[1.5px]">
          <AssetFrame asset={project.asset} coverKind={project.coverKind} compact />
          <div className="mt-4 flex flex-wrap gap-1.5">
            {project.technologies.map((tech) => (
              <span
                key={tech}
                className="border border-ink/40 bg-cream px-2 py-0.5 font-mono text-[11px] text-ink"
              >
                {tech}
              </span>
            ))}
          </div>
        </div>

        <div className="flex flex-col justify-between p-6 sm:p-8 lg:col-span-7">
          <div>
            <div className="flex flex-wrap items-center gap-2">
              <span className="font-mono text-xs uppercase tracking-wider text-teal">
                {project.fieldCode}
              </span>
              <span className="text-ink-subtle">·</span>
              <span className="font-mono text-xs text-ink-muted">{project.role}</span>
            </div>

            <h3 className="mt-3 font-serif text-2xl font-semibold text-ink sm:text-3xl">
              {project.title}
            </h3>

            <p className="mt-2 text-base font-medium text-ink-muted">{project.subtitle}</p>
            <p className="mt-4 text-sm leading-relaxed text-ink-muted sm:text-base">
              {project.summary}
            </p>

            <ul className="mt-5 space-y-2 border-l-2 border-teal pl-4 text-sm text-ink">
              {project.highlights.map((highlight) => (
                <li key={highlight}>{highlight}</li>
              ))}
            </ul>
          </div>

          <div className="mt-7 flex flex-wrap items-center gap-3">
            <Link
              href={`/projects/${project.slug}`}
              className="inline-flex items-center gap-2 border-[1.5px] border-ink bg-teal px-4 py-2.5 font-mono text-xs uppercase tracking-wider text-cream shadow-notebook-sm transition-transform hover:-translate-x-0.5 hover:-translate-y-0.5"
            >
              <span>Read Case Study &amp; Walkthrough</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>

            <OptionalLinkButtons links={project.links} />
          </div>
        </div>
      </article>

      {additionalResearch.map((entry) => (
        <article key={entry.slug} className="notebook-card-sm mt-5 flex flex-wrap items-center justify-between gap-4 p-5">
          <div>
            <p className="font-mono text-xs uppercase tracking-wider text-teal">{entry.fieldCode}</p>
            <h3 className="mt-1 font-serif text-xl font-semibold text-ink">{entry.title}</h3>
            <p className="mt-1 text-sm text-ink-muted">{entry.subtitle}</p>
          </div>
          <Link
            href={`/projects/${entry.slug}`}
            className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-wider text-teal underline underline-offset-4"
          >
            Read the {entry.title} case study
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        </article>
      ))}
    </section>
  );
}
