import type { PlatformOverview } from "@/content/types";

interface PlatformOverviewPanelProps {
  title: string;
  subtitle: string;
  overview: PlatformOverview;
}

export function PlatformOverviewPanel({
  title,
  subtitle,
  overview,
}: PlatformOverviewPanelProps) {
  return (
    <section className="notebook-card bg-cream-card p-6 sm:p-8">
      <div className="border-b border-ink/20 pb-5">
        <span className="notebook-pill bg-ochre-light text-ink">
          {overview.sampleBadge}
        </span>
        <h2 className="mt-3 font-serif text-2xl font-semibold text-ink sm:text-3xl">
          {title}
        </h2>
        <p className="mt-2 max-w-2xl text-sm text-ink-muted">{subtitle}</p>
      </div>

      <div className="mt-6 border-[1.5px] border-ink bg-cream p-5">
        <p className="font-mono text-xs uppercase tracking-wider text-teal">
          Platform Architecture Flow
        </p>
        <p className="mt-2 text-sm leading-relaxed text-ink-muted">
          {overview.architectureSummary}
        </p>

        <div className="mt-4 grid grid-cols-1 gap-2.5 sm:grid-cols-2 lg:grid-cols-4">
          {overview.modules.map((mod, index) => (
            <div
              key={mod}
              className="border border-ink bg-cream-card px-3 py-2.5 font-mono text-xs text-ink"
            >
              <span className="mr-2 text-teal">0{index + 1}</span>
              {mod}
            </div>
          ))}
        </div>
      </div>

      <div className="mt-6 grid grid-cols-1 gap-4 md:grid-cols-2">
        {overview.features.map((feature) => (
          <article
            key={feature.id}
            className="flex flex-col justify-between border-[1.5px] border-ink bg-cream p-5"
          >
            <div>
              <h3 className="font-serif text-lg font-semibold text-ink">
                {feature.title}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-ink-muted">
                {feature.summary}
              </p>
            </div>

            <div className="mt-4 flex items-center justify-between border-t border-ink/15 pt-3 font-mono text-xs">
              <span className="text-ink-muted">{feature.metricLabel}</span>
              <span className="border border-ink bg-teal-light px-2 py-0.5 font-semibold text-teal-dark">
                {feature.metricValue}
              </span>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
