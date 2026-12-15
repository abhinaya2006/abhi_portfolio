import Link from "next/link";
import { projects } from "@/content/projects";
import { siteConfig } from "@/content/site";

export function SiteFooter() {
  return (
    <footer className="border-t-[1.5px] border-ink bg-cream-dark/70">
      <div className="mx-auto max-w-6xl px-4 py-10 sm:px-6 lg:px-8">
        <div className="grid gap-8 md:grid-cols-3">
          <div>
            <p className="font-mono text-xs uppercase tracking-[0.18em] text-teal">
              {siteConfig.notebookStamp}
            </p>
            <p className="mt-2 font-serif text-lg font-semibold text-ink">
              {siteConfig.authorName}&rsquo;s Field Notebook
            </p>
            <p className="mt-2 text-sm leading-relaxed text-ink-muted">
              {siteConfig.tagline}
            </p>
          </div>

          <div>
            <p className="font-mono text-xs uppercase tracking-[0.16em] text-ink-muted">
              Case Studies
            </p>
            <ul className="mt-3 space-y-1.5 text-sm">
              {projects.map((project) => (
                <li key={project.slug}>
                  <Link
                    href={`/projects/${project.slug}`}
                    className="text-ink underline decoration-ink/30 underline-offset-4 transition-colors hover:text-teal hover:decoration-teal"
                  >
                    {project.title}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <p className="font-mono text-xs uppercase tracking-[0.16em] text-ink-muted">
              Notebook Sections
            </p>
            <ul className="mt-3 space-y-1.5 text-sm">
              {siteConfig.navItems.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className="text-ink underline decoration-ink/30 underline-offset-4 transition-colors hover:text-teal hover:decoration-teal"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="mt-8 flex flex-col justify-between gap-3 border-t border-ink/20 pt-5 font-mono text-xs text-ink-muted sm:flex-row sm:items-center">
          <span>Phase 1 · Editable content stored in src/content/</span>
          <span>Warm cream, ink-black, and deep teal field-notebook edition</span>
        </div>
      </div>
    </footer>
  );
}
