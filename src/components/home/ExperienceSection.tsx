import type { ExperienceItem } from "@/content/types";

interface ExperienceSectionProps {
  items: ExperienceItem[];
}

export function ExperienceSection({ items }: ExperienceSectionProps) {
  return (
    <section
      id="experience"
      className="border-t-[1.5px] border-ink bg-cream-card/70 py-14"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="mb-8">
          <p className="font-mono text-xs uppercase tracking-[0.18em] text-teal">
            03 · Experience Timeline
          </p>
          <h2 className="mt-1 font-serif text-2xl font-semibold text-ink sm:text-3xl">
            How the Work Connects
          </h2>
        </div>

        <ol className="relative space-y-6 border-l-[1.5px] border-ink pl-6 sm:pl-8">
          {items.map((item) => (
            <li key={item.id} className="relative">
              <span
                className="absolute -left-[31px] top-1.5 h-3.5 w-3.5 border-[1.5px] border-ink bg-teal sm:-left-[39px]"
                aria-hidden="true"
              />
              <div className="notebook-card-sm p-5">
                <div className="flex flex-wrap items-baseline justify-between gap-2">
                  <h3 className="font-serif text-lg font-semibold text-ink">{item.role}</h3>
                  <span className="font-mono text-xs uppercase tracking-wider text-teal">
                    {item.period}
                  </span>
                </div>
                <p className="mt-0.5 font-mono text-xs text-ink-muted">{item.organization}</p>
                <p className="mt-3 text-sm leading-relaxed text-ink-muted">{item.summary}</p>
                <div className="mt-3 flex flex-wrap gap-1.5">
                  {item.tags.map((tag) => (
                    <span
                      key={tag}
                      className="border border-ink/30 bg-cream px-2 py-0.5 font-mono text-[10px] uppercase tracking-wider text-ink"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
