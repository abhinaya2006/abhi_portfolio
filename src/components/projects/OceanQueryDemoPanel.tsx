import type { OceanQueryDemo, ProjectAsset } from "@/content/types";
import { AssetFrame } from "@/components/shared/AssetFrame";

interface OceanQueryDemoPanelProps {
  title: string;
  subtitle: string;
  demo: OceanQueryDemo;
  asset: ProjectAsset;
}

export function OceanQueryDemoPanel({
  title,
  subtitle,
  demo,
  asset,
}: OceanQueryDemoPanelProps) {
  return (
    <section className="notebook-card bg-cream-card p-6 sm:p-8">
      <div className="border-b border-ink/20 pb-5">
        <span className="notebook-pill bg-teal-light text-teal-dark">
          {demo.sampleBadge}
        </span>
        <h2 className="mt-3 font-serif text-2xl font-semibold text-ink sm:text-3xl">
          {title}
        </h2>
        <p className="mt-2 max-w-2xl text-sm text-ink-muted">{subtitle}</p>
      </div>

      <div className="mt-6 grid grid-cols-1 gap-6 lg:grid-cols-12">
        <div className="space-y-5 lg:col-span-7">
          <div className="border-[1.5px] border-ink bg-cream p-4">
            <p className="font-mono text-[11px] uppercase tracking-wider text-teal">
              Ocean-Data Question
            </p>
            <p className="mt-2 font-serif text-lg font-medium text-ink">
              &ldquo;{demo.question}&rdquo;
            </p>
            <div className="mt-3 flex flex-wrap gap-1.5">
              {demo.filtersApplied.map((filter) => (
                <span
                  key={filter}
                  className="border border-ink/40 bg-cream-card px-2 py-0.5 font-mono text-[11px] text-ink-muted"
                >
                  {filter}
                </span>
              ))}
            </div>
          </div>

          <div className="border-[1.5px] border-ink bg-teal-light/45 p-4">
            <p className="font-mono text-[11px] uppercase tracking-wider text-teal-dark">
              System Response · Sample Output
            </p>
            <h3 className="mt-2 font-serif text-lg font-semibold text-ink">
              {demo.responseHeadline}
            </h3>
            <p className="mt-2 text-sm leading-relaxed text-ink-muted">
              {demo.responseBody}
            </p>

            <h4 className="mt-4 font-mono text-xs font-semibold uppercase tracking-wider text-teal-dark">
              Provenance Trail
            </h4>
            <ol className="mt-2 list-decimal space-y-1.5 pl-5 text-sm text-ink-muted">
              {demo.provenanceSteps.map((step) => (
                <li key={step}>{step}</li>
              ))}
            </ol>
          </div>
        </div>

        <div className="lg:col-span-5">
          <p className="mb-2 font-mono text-[11px] uppercase tracking-wider text-ink-muted">
            Screenshot Frame
          </p>
          <AssetFrame asset={asset} coverKind="ocean-floats" />
        </div>
      </div>
    </section>
  );
}
