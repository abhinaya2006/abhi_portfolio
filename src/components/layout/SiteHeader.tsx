"use client";

import Link from "next/link";
import { Menu, X } from "lucide-react";
import { useState } from "react";
import { siteConfig } from "@/content/site";

export function SiteHeader() {
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 border-b-[1.5px] border-ink bg-cream/95 backdrop-blur-sm">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-3.5 sm:px-6 lg:px-8">
        <Link
          href="/"
          className="group flex items-center gap-3 focus:outline-none focus-visible:ring-2 focus-visible:ring-teal"
        >
          <span className="flex h-9 w-9 items-center justify-center border-[1.5px] border-ink bg-teal font-mono text-xs font-semibold text-cream shadow-notebook-sm transition-transform group-hover:-translate-x-0.5 group-hover:-translate-y-0.5">
            FN
          </span>
          <div>
            <span className="block font-serif text-base font-semibold leading-tight text-ink">
              {siteConfig.authorName}&rsquo;s Field Notebook
            </span>
            <span className="block font-mono text-[10px] uppercase tracking-[0.18em] text-ink-muted">
              {siteConfig.notebookStamp}
            </span>
          </div>
        </Link>

        <nav aria-label="Primary" className="hidden items-center gap-1 md:flex">
          {siteConfig.navItems.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="rounded-sm px-3 py-1.5 font-mono text-xs uppercase tracking-wider text-ink transition-colors hover:bg-teal-light hover:text-teal-dark focus:outline-none focus-visible:ring-2 focus-visible:ring-teal"
            >
              {item.label}
            </Link>
          ))}
        </nav>

        <button
          type="button"
          onClick={() => setMobileOpen((prev) => !prev)}
          aria-expanded={mobileOpen}
          aria-controls="mobile-nav-menu"
          aria-label={mobileOpen ? "Close navigation menu" : "Open navigation menu"}
          className="inline-flex h-10 w-10 items-center justify-center border-[1.5px] border-ink bg-cream-card text-ink shadow-notebook-sm md:hidden"
        >
          {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      {mobileOpen && (
        <nav
          id="mobile-nav-menu"
          aria-label="Mobile navigation"
          className="border-t-[1.5px] border-ink bg-cream-card px-4 py-4 md:hidden"
        >
          <ul className="flex flex-col gap-2">
            {siteConfig.navItems.map((item) => (
              <li key={item.href}>
                <Link
                  href={item.href}
                  onClick={() => setMobileOpen(false)}
                  className="block border border-ink/25 bg-cream px-3 py-2 font-mono text-xs uppercase tracking-wider text-ink hover:border-ink hover:bg-teal-light"
                >
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
      )}
    </header>
  );
}
