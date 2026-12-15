import Link from "next/link";
import { ArrowRight, Sparkles } from "lucide-react";
import type { ProjectEntry } from "@/content/types";
import { IllustratedCover } from "@/components/illustrations/IllustratedCover";

interface MorrowPreviewSectionProps {
  project: ProjectEntry;
}

export function MorrowPreviewSection({ project }: MorrowPreviewSectionProps) {
  return (
    <section className="mx-auto max-w-6xl px-4 py-14 sm:px-6 lg:px-8">
      <div className="notebook-card overflow-hidden bg-ochre-light/45">
        <div className="grid grid-cols-1 lg:grid-cols-12">
          <div className="p-6 sm:p-8 lg:col-span-7">
            <div className="inline-flex items-center gap-2 border border-ink bg-ochre-light px-2.5 py-1 font-mono text-[11px] uppercase tracking-wider text-ink">
              <Sparkles className="h-3.5 w-3.5 text-ochre" aria-hidden="true" />
              <span>{project.statusBadge} · Concept Preview</span>
            </div>

            <h2 className="mt-4 font-serif text-2xl font-semibold text-ink sm:text-3xl">
              {project.title}
            </h2>
            <p className="mt-2 text-base font-medium text-ink-muted">{project.subtitle}</p>
            <p className="mt-4 text-sm leading-relaxed text-ink-muted sm:text-base">
              {project.summary}
            </p>

            <div className="mt-6 flex flex-wrap items-center gap-3">
              <Link
                href={`/projects/${project.slug}`}
                className="inline-flex items-center gap-2 border-[1.5px] border-ink bg-ink px-4 py-2.5 font-mono text-xs uppercase tracking-wider text-cream shadow-notebook-sm transition-transform hover:-translate-x-0.5 hover:-translate-y-0.5"
              >
                <span>Open Build Journal &amp; Concept Carousel</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </div>
          </div>

          <div className="border-t-[1.5px] border-ink lg:col-span-5 lg:border-l-[1.5px] lg:border-t-0">
            <IllustratedCover kind={project.coverKind} compact />
            <div className="bg-cream-card p-4 font-mono text-xs text-ink-muted">
              Includes Café Spending &amp; Town Ledger concept panels inside the project page.
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
