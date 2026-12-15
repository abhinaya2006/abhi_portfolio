import { ArrowUpRight } from "lucide-react";
import { siteConfig } from "@/content/site";

export function ContactSection() {
  const contactItems = [
    { label: "Email", href: siteConfig.contact.links.email?.trim() },
    { label: "GitHub", href: siteConfig.contact.links.github?.trim() },
    { label: "LinkedIn", href: siteConfig.contact.links.linkedin?.trim() },
    { label: "Resume", href: siteConfig.contact.links.resume?.trim() },
  ].filter((item): item is { label: string; href: string } => Boolean(item.href));

  return (
    <section id="contact" className="border-t-[1.5px] border-ink bg-cream py-14">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="notebook-card bg-cream-card p-6 sm:p-8">
          <p className="font-mono text-xs uppercase tracking-[0.18em] text-teal">
            06 · Contact
          </p>
          <h2 className="mt-1 font-serif text-2xl font-semibold text-ink sm:text-3xl">
            {siteConfig.contact.heading}
          </h2>
          <p className="mt-3 max-w-2xl text-sm leading-relaxed text-ink-muted sm:text-base">
            {siteConfig.contact.intro}
          </p>

          {contactItems.length > 0 ? (
            <div className="mt-6 flex flex-wrap gap-3">
              {contactItems.map((item) => (
                <a
                  key={item.label}
                  href={item.href}
                  target={item.href.startsWith("mailto:") ? undefined : "_blank"}
                  rel={item.href.startsWith("mailto:") ? undefined : "noopener noreferrer"}
                  className="inline-flex items-center gap-2 border-[1.5px] border-ink bg-teal px-4 py-2.5 font-mono text-xs uppercase tracking-wider text-cream shadow-notebook-sm transition-transform hover:-translate-x-0.5 hover:-translate-y-0.5"
                >
                  <span>{item.label}</span>
                  <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                </a>
              ))}
            </div>
          ) : (
            <p className="mt-5 inline-block border border-dashed border-ink/50 bg-cream px-3.5 py-2 font-mono text-xs text-ink-muted">
              {siteConfig.contact.availabilityNote}
            </p>
          )}
        </div>
      </div>
    </section>
  );
}
