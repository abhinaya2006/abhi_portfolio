import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import type { ProjectLinks } from "@/content/types";
import { getValidLinks, isExternalHref } from "@/lib/links";

interface OptionalLinkButtonsProps {
  links?: ProjectLinks;
  labels?: Partial<Record<keyof ProjectLinks, string>>;
  className?: string;
}

/**
 * Renders action buttons only for populated destinations; hides empty optional links.
 */
export function OptionalLinkButtons({ links, labels, className = "" }: OptionalLinkButtonsProps) {
  const validLinks = getValidLinks(links);

  if (validLinks.length === 0) {
    return null;
  }

  return (
    <div className={`flex flex-wrap gap-3 ${className}`}>
      {validLinks.map((item, idx) => {
        const external = isExternalHref(item.href);
        const label = labels?.[item.key] ?? item.label;
        const classes =
          idx === 0
            ? "inline-flex items-center gap-2 border-[1.5px] border-ink bg-teal px-4 py-2 font-mono text-xs uppercase tracking-wider text-cream shadow-notebook-sm transition-transform hover:-translate-x-0.5 hover:-translate-y-0.5"
            : "inline-flex items-center gap-2 border-[1.5px] border-ink bg-cream-card px-4 py-2 font-mono text-xs uppercase tracking-wider text-ink shadow-notebook-sm transition-transform hover:-translate-x-0.5 hover:-translate-y-0.5 hover:bg-teal-light";

        if (external) {
          return (
            <a
              key={item.key}
              href={item.href}
              target="_blank"
              rel="noopener noreferrer"
              className={classes}
            >
              <span>{label}</span>
              <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
            </a>
          );
        }

        return (
          <Link key={item.key} href={item.href} className={classes}>
            <span>{label}</span>
            <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
          </Link>
        );
      })}
    </div>
  );
}
