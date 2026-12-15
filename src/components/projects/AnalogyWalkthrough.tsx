"use client";

import { ArrowLeft, ArrowRight } from "lucide-react";
import { useState } from "react";
import type { AnalogyStep } from "@/content/types";

interface AnalogyWalkthroughProps {
  title: string;
  subtitle: string;
  steps: AnalogyStep[];
}

export function AnalogyWalkthrough({ title, subtitle, steps }: AnalogyWalkthroughProps) {
  const [activeIndex, setActiveIndex] = useState(0);
  const currentStep = steps[activeIndex] ?? steps[0];

  if (!currentStep) {
    return null;
  }

  return (
    <section
      aria-labelledby="analogy-walkthrough-heading"
      className="notebook-card bg-cream-card p-6 sm:p-8"
    >
      <div className="flex flex-wrap items-start justify-between gap-4 border-b border-ink/20 pb-5">
        <div>
          <span className="notebook-pill border-teal bg-teal-light text-teal-dark">
            Reading Order · 3-Step Walkthrough
          </span>
          <h2
            id="analogy-walkthrough-heading"
            className="mt-3 font-serif text-2xl font-semibold text-ink sm:text-3xl"
          >
            {title}
          </h2>
          <p className="mt-2 max-w-2xl text-sm leading-relaxed text-ink-muted">
            {subtitle}
          </p>
        </div>

        <span className="font-mono text-xs uppercase tracking-wider text-ink-muted">
          Step {activeIndex + 1} of {steps.length}
        </span>
      </div>

      {/* Ordered step selector */}
      <div
        role="tablist"
        aria-label="Analogy walkthrough reading order"
        className="mt-6 grid grid-cols-1 gap-3 md:grid-cols-3"
      >
        {steps.map((step, index) => {
          const isActive = index === activeIndex;
          return (
            <button
              key={step.stepNumber}
              type="button"
              role="tab"
              aria-selected={isActive}
              onClick={() => setActiveIndex(index)}
              className={`border-[1.5px] border-ink p-3.5 text-left transition-all focus:outline-none focus-visible:ring-2 focus-visible:ring-teal ${
                isActive
                  ? "bg-teal text-cream shadow-notebook-sm"
                  : "bg-cream text-ink hover:bg-teal-light"
              }`}
            >
              <span
                className={`block font-mono text-[11px] uppercase tracking-wider ${
                  isActive ? "text-cream/85" : "text-teal"
                }`}
              >
                {step.label}
              </span>
              <span className="mt-1 block font-serif text-base font-semibold">
                {step.title}
              </span>
            </button>
          );
        })}
      </div>

      {/* Active step panel */}
      <div
        role="tabpanel"
        aria-label={currentStep.title}
        className="mt-6 border-[1.5px] border-ink bg-cream p-5 sm:p-6"
      >
        <div className="flex flex-wrap items-center justify-between gap-2">
          <span className="border border-ink bg-ochre-light px-2.5 py-0.5 font-mono text-xs text-ink">
            {currentStep.domainTag}
          </span>
          <span className="font-mono text-xs text-ink-muted">
            Step 0{currentStep.stepNumber}
          </span>
        </div>

        <h3 className="mt-4 font-serif text-xl font-semibold text-ink">
          {currentStep.title}
        </h3>
        <p className="mt-2 text-sm leading-relaxed text-ink-muted">
          {currentStep.summary}
        </p>

        <div className="mt-4 border-l-4 border-teal bg-cream-card p-4 font-mono text-xs leading-relaxed text-ink sm:text-sm">
          {currentStep.artifactText}
        </div>

        <p className="mt-4 text-sm font-medium text-teal-dark">
          Key takeaway: <span className="font-normal text-ink">{currentStep.takeaway}</span>
        </p>

        <div className="mt-6 flex flex-wrap items-center justify-between gap-3 border-t border-ink/15 pt-4">
          <button
            type="button"
            disabled={activeIndex === 0}
            onClick={() => setActiveIndex((prev) => Math.max(0, prev - 1))}
            className="inline-flex items-center gap-2 border-[1.5px] border-ink bg-cream-card px-3.5 py-2 font-mono text-xs uppercase tracking-wider text-ink disabled:cursor-not-allowed disabled:opacity-40"
          >
            <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Previous Step</span>
          </button>

          <button
            type="button"
            disabled={activeIndex === steps.length - 1}
            onClick={() => setActiveIndex((prev) => Math.min(steps.length - 1, prev + 1))}
            className="inline-flex items-center gap-2 border-[1.5px] border-ink bg-teal px-3.5 py-2 font-mono text-xs uppercase tracking-wider text-cream disabled:cursor-not-allowed disabled:opacity-40"
          >
            <span>Next Step</span>
            <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
          </button>
        </div>
      </div>
    </section>
  );
}
