import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { siteConfig } from "@/content/site";
import { IllustratedDesk } from "@/components/home/IllustratedDesk";

export function HeroDeskSection() {
  return (
    <section className="border-b-[1.5px] border-ink bg-cream/60">
      <div className="mx-auto grid max-w-6xl grid-cols-1 items-center gap-10 px-4 py-12 sm:px-6 sm:py-16 lg:grid-cols-12 lg:gap-12 lg:px-8">
        {/* Introduction comes first in DOM order so mobile stacks Intro -> Desk */}
        <div className="lg:col-span-6">
          <span className="notebook-pill border-teal bg-teal-light text-teal-dark">
            {siteConfig.notebookStamp}
          </span>

          <h1 className="mt-5 font-serif text-3xl font-semibold leading-[1.14] tracking-tight text-ink sm:text-4xl lg:text-5xl">
            {siteConfig.introHeadline}
          </h1>

          <p className="mt-5 max-w-xl text-base leading-relaxed text-ink-muted sm:text-lg">
            {siteConfig.introLead}
          </p>

          <div className="mt-8 flex flex-wrap items-center gap-3.5">
            <Link
              href={siteConfig.heroPrimaryCta.href}
              className="inline-flex items-center gap-2 border-[1.5px] border-ink bg-teal px-5 py-3 font-mono text-xs uppercase tracking-wider text-cream shadow-notebook-sm transition-transform hover:-translate-x-0.5 hover:-translate-y-0.5"
            >
              <span>{siteConfig.heroPrimaryCta.label}</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>

            <Link
              href={siteConfig.heroSecondaryCta.href}
              className="inline-flex items-center gap-2 border-[1.5px] border-ink bg-cream-card px-5 py-3 font-mono text-xs uppercase tracking-wider text-ink shadow-notebook-sm transition-transform hover:-translate-x-0.5 hover:-translate-y-0.5 hover:bg-teal-light"
            >
              <span>{siteConfig.heroSecondaryCta.label}</span>
            </Link>
          </div>
        </div>

        <div className="lg:col-span-6">
          <IllustratedDesk />
        </div>
      </div>
    </section>
  );
}
