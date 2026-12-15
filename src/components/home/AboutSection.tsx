import Link from "next/link";
import type { TechGroup } from "@/content/types";
import { siteConfig } from "@/content/site";

interface AboutSectionProps {
  techGroups: TechGroup[];
}

export function AboutSection({ techGroups }: AboutSectionProps) {
  return (
    <section
      id="about"
      className="border-t-[1.5px] border-ink bg-cream-dark/45 py-14"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <p className="font-mono text-xs uppercase tracking-[0.18em] text-teal">
              05 · About
            </p>
            <h2 className="mt-1 font-serif text-2xl font-semibold text-ink sm:text-3xl">
              {siteConfig.about.heading}
            </h2>

            <div className="mt-4 space-y-4 text-sm leading-relaxed text-ink-muted sm:text-base">
              {siteConfig.about.paragraphs.map((paragraph) => (
                <p key={paragraph}>{paragraph}</p>
              ))}
            </div>

            <div className="mt-6 border-[1.5px] border-ink bg-cream-card p-4 shadow-notebook-sm">
              <p className="font-mono text-xs uppercase tracking-wider text-teal">
                Working Principles
              </p>
              <ul className="mt-2.5 space-y-2 text-sm text-ink">
                {siteConfig.about.principles.map((principle) => (
                  <li key={principle} className="flex gap-2">
                    <span className="font-mono text-teal" aria-hidden="true">
                      +
                    </span>
                    <span>{principle}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <div className="lg:col-span-7">
            <p className="font-mono text-xs uppercase tracking-[0.18em] text-teal">
              Grouped Technology Map
            </p>
            <h3 className="mt-1 font-serif text-xl font-semibold text-ink sm:text-2xl">
              Tools Tied Directly to Projects
            </h3>

            <div className="mt-5 space-y-4">
              {techGroups.map((group) => (
                <div key={group.id} className="notebook-card-sm p-5">
                  <div className="flex flex-wrap items-baseline justify-between gap-2 border-b border-ink/15 pb-2.5">
                    <h4 className="font-serif text-lg font-semibold text-ink">
                      {group.category}
                    </h4>
                    <span className="text-xs text-ink-muted">{group.description}</span>
                  </div>

                  <ul className="mt-3 space-y-3">
                    {group.items.map((item) => (
                      <li
                        key={item.name}
                        className="flex flex-col justify-between gap-2 sm:flex-row sm:items-center"
                      >
                        <span className="text-sm font-medium text-ink">{item.name}</span>
                        <div className="flex flex-wrap gap-1.5">
                          {item.linkedProjects.map((projectLink) => (
                            <Link
                              key={`${item.name}-${projectLink.href}`}
                              href={projectLink.href}
                              className="border border-ink bg-teal-light px-2.5 py-0.5 font-mono text-[11px] text-teal-dark transition-colors hover:bg-teal hover:text-cream"
                            >
                              {projectLink.label}
                            </Link>
                          ))}
                        </div>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
