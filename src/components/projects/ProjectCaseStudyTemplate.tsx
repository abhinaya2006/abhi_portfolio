import Link from "next/link";
import { ArrowLeft, ArrowRight } from "lucide-react";
import type { ProjectEntry } from "@/content/types";
import { AnalogyWalkthrough } from "@/components/projects/AnalogyWalkthrough";
import { ContinuityExamplePanel } from "@/components/projects/ContinuityExamplePanel";
import { MorrowCarouselSection } from "@/components/projects/MorrowCarouselSection";
import { OceanQueryDemoPanel } from "@/components/projects/OceanQueryDemoPanel";
import { PlatformOverviewPanel } from "@/components/projects/PlatformOverviewPanel";
import { AssetFrame } from "@/components/shared/AssetFrame";
import { OptionalLinkButtons } from "@/components/shared/OptionalLinkButtons";

interface ProjectCaseStudyTemplateProps {
  project: ProjectEntry;
  otherProjects: ProjectEntry[];
}

export function ProjectCaseStudyTemplate({
  project,
  otherProjects,
}: ProjectCaseStudyTemplateProps) {
  const showTopCover = project.showcase?.kind !== "ocean-query-demo";

  return (
    <article className="mx-auto max-w-6xl px-4 py-10 sm:px-6 sm:py-14 lg:px-8">
      <div className="mb-6 flex flex-wrap items-center justify-between gap-3">
        <Link
          href="/"
          className="inline-flex items-center gap-2 border border-ink bg-cream-card px-3 py-1.5 font-mono text-xs uppercase tracking-wider text-ink shadow-notebook-sm transition-transform hover:-translate-x-0.5 hover:-translate-y-0.5"
        >
          <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
          <span>Back to Desk &amp; Index</span>
        </Link>

        <span className="font-mono text-xs uppercase tracking-[0.16em] text-teal">
          {project.fieldCode}
        </span>
      </div>

      {/* Case study header */}
      <header className="notebook-card bg-cream-card p-6 sm:p-8">
        <div className="flex flex-wrap items-center gap-2.5">
          <span className="notebook-pill border-teal bg-teal-light text-teal-dark">
            {project.statusBadge}
          </span>
          <span className="notebook-pill bg-cream text-ink-muted">
            {project.teamContext}
          </span>
        </div>

        <h1 className="mt-4 font-serif text-3xl font-semibold leading-tight text-ink sm:text-4xl lg:text-5xl">
          {project.title}
        </h1>
        <p className="mt-3 max-w-3xl text-base font-medium leading-relaxed text-ink-muted sm:text-lg">
          {project.subtitle}
        </p>

        <dl className="mt-6 grid grid-cols-1 gap-4 border-y border-ink/20 py-4 sm:grid-cols-3">
          <div>
            <dt className="font-mono text-[11px] uppercase tracking-wider text-ink-muted">
              Role
            </dt>
            <dd className="mt-1 text-sm font-medium text-ink">{project.role}</dd>
          </div>
          <div>
            <dt className="font-mono text-[11px] uppercase tracking-wider text-ink-muted">
              Scope
            </dt>
            <dd className="mt-1 text-sm font-medium text-ink">{project.timeline}</dd>
          </div>
          <div>
            <dt className="font-mono text-[11px] uppercase tracking-wider text-ink-muted">
              Key Stack
            </dt>
            <dd className="mt-1 flex flex-wrap gap-1.5">
              {project.technologies.map((tech) => (
                <span
                  key={tech}
                  className="border border-ink/35 bg-cream px-2 py-0.5 font-mono text-[11px] text-ink"
                >
                  {tech}
                </span>
              ))}
            </dd>
          </div>
        </dl>

        <p className="mt-5 max-w-3xl text-sm leading-relaxed text-ink sm:text-base">
          {project.summary}
        </p>

        <OptionalLinkButtons links={project.links} className="mt-6" />
      </header>

      {/* Primary visual cover / placeholder frame (FloatChat embeds its screenshot frame beside its demo) */}
      {showTopCover && (
        <div className="mt-8">
          <AssetFrame asset={project.asset} coverKind={project.coverKind} />
        </div>
      )}

      {/* Project-specific interactive or visual module */}
      {project.showcase && (
        <div className="mt-8">
          {project.showcase.kind === "analogy-walkthrough" && (
            <AnalogyWalkthrough
              title={project.showcase.sectionTitle}
              subtitle={project.showcase.sectionSubtitle}
              steps={project.showcase.steps}
            />
          )}

          {project.showcase.kind === "continuity-compare" && (
            <ContinuityExamplePanel
              title={project.showcase.sectionTitle}
              subtitle={project.showcase.sectionSubtitle}
              example={project.showcase.example}
            />
          )}

          {project.showcase.kind === "ocean-query-demo" && (
            <OceanQueryDemoPanel
              title={project.showcase.sectionTitle}
              subtitle={project.showcase.sectionSubtitle}
              demo={project.showcase.demo}
              asset={project.asset}
            />
          )}

          {project.showcase.kind === "platform-overview" && (
            <PlatformOverviewPanel
              title={project.showcase.sectionTitle}
              subtitle={project.showcase.sectionSubtitle}
              overview={project.showcase.overview}
            />
          )}

          {project.showcase.kind === "morrow-concept-journal" && (
            <MorrowCarouselSection
              title={project.showcase.sectionTitle}
              subtitle={project.showcase.sectionSubtitle}
              showcase={project.showcase.showcase}
            />
          )}
        </div>
      )}

      {/* Narrative field notes + highlights */}
      <div className="mt-8 grid grid-cols-1 gap-6 lg:grid-cols-12">
        <div className="space-y-6 lg:col-span-8">
          {project.sections.map((section) => (
            <section key={section.heading} className="notebook-card-sm bg-cream-card p-6">
              <h2 className="font-serif text-xl font-semibold text-ink sm:text-2xl">
                {section.heading}
              </h2>
              <div className="mt-3 space-y-3 text-sm leading-relaxed text-ink-muted sm:text-base">
                {section.body.map((paragraph) => (
                  <p key={paragraph}>{paragraph}</p>
                ))}
              </div>
            </section>
          ))}
        </div>

        <aside className="lg:col-span-4">
          <div className="notebook-card-sm bg-teal-light/45 p-6">
            <p className="font-mono text-xs uppercase tracking-[0.16em] text-teal-dark">
              Field Highlights
            </p>
            <ul className="mt-4 space-y-3 text-sm leading-relaxed text-ink">
              {project.highlights.map((highlight) => (
                <li key={highlight} className="flex gap-2.5">
                  <span className="font-mono text-teal" aria-hidden="true">
                    →
                  </span>
                  <span>{highlight}</span>
                </li>
              ))}
            </ul>
          </div>
        </aside>
      </div>

      {/* Grid navigation to other case studies */}
      <nav
        aria-label="Other projects"
        className="mt-12 border-t-[1.5px] border-ink pt-8"
      >
        <div className="mb-4 flex flex-wrap items-center justify-between gap-2">
          <h2 className="font-serif text-xl font-semibold text-ink">
            Explore Other Notebook Entries
          </h2>
          <Link
            href="/#selected-work"
            className="font-mono text-xs uppercase tracking-wider text-teal underline underline-offset-4"
          >
            View All on Homepage
          </Link>
        </div>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {otherProjects.map((other) => (
            <Link
              key={other.slug}
              href={`/projects/${other.slug}`}
              className="notebook-card-sm flex flex-col justify-between p-4 transition-colors hover:bg-teal-light"
            >
              <div>
                <span className="font-mono text-[10px] uppercase tracking-wider text-teal">
                  {other.statusBadge}
                </span>
                <p className="mt-1 font-serif text-base font-semibold text-ink">
                  {other.title}
                </p>
              </div>
              <span className="mt-3 inline-flex items-center gap-1 font-mono text-[11px] uppercase tracking-wider text-ink-muted">
                <span>Read</span>
                <ArrowRight className="h-3 w-3" aria-hidden="true" />
              </span>
            </Link>
          ))}
        </div>
      </nav>
    </article>
  );
}
