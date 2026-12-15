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

            <div className="mt-4 overflow-x-auto border border-ink/30 bg-cream-card">
              <table className="w-full text-left font-mono text-xs">
                <thead className="border-b border-ink/20 bg-cream-dark/60 text-ink-muted">
                  <tr>
                    <th className="px-3 py-2">Float ID</th>
                    <th className="px-3 py-2">Position</th>
                    <th className="px-3 py-2">Depth</th>
                    <th className="px-3 py-2">Sample Reading</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-ink/15 text-ink">
                  {demo.sampleReadings.map((row) => (
                    <tr key={row.floatId}>
                      <td className="px-3 py-2 font-semibold text-teal-dark">{row.floatId}</td>
                      <td className="px-3 py-2">{row.region}</td>
                      <td className="px-3 py-2">{row.depth}</td>
                      <td className="px-3 py-2">{row.reading}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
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
