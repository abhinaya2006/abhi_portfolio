import type { ProjectLinks } from "@/content/types";

export interface ResolvedLink {
  key: keyof ProjectLinks;
  label: string;
  href: string;
}

const LINK_LABELS: Record<keyof ProjectLinks, string> = {
  live: "Visit Live Site",
  demo: "Open Interactive Demo",
  paper: "Read Research Notes",
  repo: "View Repository",
};

/**
 * Filters optional project link fields so buttons stay hidden until real URLs are supplied.
 */
export function getValidLinks(links?: ProjectLinks): ResolvedLink[] {
  if (!links) {
    return [];
  }

  const orderedKeys: Array<keyof ProjectLinks> = ["live", "demo", "paper", "repo"];
  const resolved: ResolvedLink[] = [];

  for (const key of orderedKeys) {
    const rawHref = links[key]?.trim();
    if (rawHref) {
      resolved.push({
        key,
        label: LINK_LABELS[key],
        href: rawHref,
      });
    }
  }

  return resolved;
}

export function isExternalHref(href: string): boolean {
  return href.startsWith("http://") || href.startsWith("https://") || href.startsWith("mailto:");
}
