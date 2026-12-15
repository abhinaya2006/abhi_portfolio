"use client";

import { useState } from "react";
import type { ContinuityExample } from "@/content/types";

interface ContinuityExamplePanelProps {
  title: string;
  subtitle: string;
  example: ContinuityExample;
}

type ViewMode = "split" | "before" | "after";

export function ContinuityExamplePanel({
  title,
  subtitle,
  example,
}: ContinuityExamplePanelProps) {
  const [viewMode, setViewMode] = useState<ViewMode>("split");

  return (
    <section className="notebook-card bg-cream-card p-6 sm:p-8">
      <div className="flex flex-wrap items-start justify-between gap-4 border-b border-ink/20 pb-5">
        <div>
          <span className="notebook-pill bg-ochre-light text-ink">
            {example.sampleBadge}
          </span>
          <h2 className="mt-3 font-serif text-2xl font-semibold text-ink sm:text-3xl">
            {title}
          </h2>
          <p className="mt-2 max-w-2xl text-sm text-ink-muted">{subtitle}</p>
        </div>

        <div className="flex items-center gap-1 border-[1.5px] border-ink bg-cream p-1">
          {(
            [
              { id: "split", label: "Side-by-Side" },
              { id: "before", label: "Before" },
              { id: "after", label: "After" },
            ] as const
          ).map((mode) => (
            <button
              key={mode.id}
              type="button"
              onClick={() => setViewMode(mode.id)}
              aria-pressed={viewMode === mode.id}
              className={`px-2.5 py-1 font-mono text-xs uppercase tracking-wider transition-colors ${
                viewMode === mode.id
                  ? "bg-teal text-cream"
                  : "text-ink hover:bg-teal-light"
              }`}
            >
              {mode.label}
            </button>
          ))}
        </div>
      </div>

      <div className="mt-5 border border-ink/25 bg-cream p-4">
        <p className="font-mono text-xs font-semibold uppercase tracking-wider text-ink">
          {example.sceneHeading}
        </p>
        <p className="mt-1 text-sm text-ink-muted">{example.issueSummary}</p>
      </div>

      <div
        className={`mt-5 grid gap-5 ${
          viewMode === "split" ? "grid-cols-1 md:grid-cols-2" : "grid-cols-1"
        }`}
      >
        {(viewMode === "split" || viewMode === "before") && (
          <div className="border-[1.5px] border-ink bg-ochre-light/40 p-5">
            <span className="inline-block border border-ink bg-cream px-2 py-0.5 font-mono text-[11px] uppercase tracking-wider text-ochre">
              {example.beforeLabel}
            </span>
            <pre className="mt-4 whitespace-pre-wrap font-mono text-xs leading-relaxed text-ink sm:text-sm">
              {example.beforeLines.join("\n")}
            </pre>
          </div>
        )}

        {(viewMode === "split" || viewMode === "after") && (
          <div className="border-[1.5px] border-ink bg-teal-light/60 p-5">
            <span className="inline-block border border-ink bg-cream px-2 py-0.5 font-mono text-[11px] uppercase tracking-wider text-teal-dark">
              {example.afterLabel}
            </span>
            <pre className="mt-4 whitespace-pre-wrap font-mono text-xs leading-relaxed text-ink sm:text-sm">
              {example.afterLines.join("\n")}
            </pre>
          </div>
        )}
      </div>

      <div className="mt-5 border-[1.5px] border-ink bg-cream p-4">
        <p className="font-mono text-xs uppercase tracking-wider text-teal">
          Tracked Scene-State Ledger
        </p>
        <dl className="mt-3 grid gap-3 sm:grid-cols-3">
          {example.trackedState.map((entry) => (
            <div key={entry.key} className="border border-ink/20 bg-cream-card p-3">
              <dt className="font-mono text-[11px] uppercase tracking-wider text-ink-muted">
                {entry.key}
              </dt>
              <dd className="mt-1 text-xs font-medium text-ink sm:text-sm">
                {entry.value}
              </dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}
