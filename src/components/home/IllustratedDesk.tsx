import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { siteConfig } from "@/content/site";

export function IllustratedDesk() {
  return (
    <div className="notebook-card bg-cream-card p-3 sm:p-4">
      <div className="mb-2.5 flex items-center justify-between border-b border-ink/20 pb-2">
        <span className="font-mono text-[11px] uppercase tracking-[0.16em] text-ink-muted">
          Desk Surface · Interactive Objects
        </span>
        <span className="font-mono text-[11px] text-teal">Select an object</span>
      </div>

      <div className="relative aspect-[600/420] w-full overflow-hidden border-[1.5px] border-ink bg-cream">
        <svg
          viewBox="0 0 600 420"
          className="block h-full w-full"
          role="img"
          aria-label="Illustrated study desk with a field notebook, ocean chart, and miniature café"
        >
          {/* Desk background & drafting mat */}
          <rect width="600" height="420" fill="#FBF7EE" />
          <rect x="24" y="24" width="552" height="372" fill="#F2E9D8" stroke="#181816" strokeWidth="2" />
          <rect x="44" y="44" width="512" height="332" fill="#FFFDF8" stroke="#181816" strokeWidth="1.5" strokeDasharray="5 5" />

          {/* Ruler & pencil accents */}
          <rect x="58" y="324" width="176" height="22" fill="#F8ECDA" stroke="#181816" strokeWidth="1.75" />
          <path d="M74 324V334M94 324V331M114 324V334M134 324V331M154 324V334M174 324V331M194 324V334M214 324V331" stroke="#181816" strokeWidth="1.4" />
          <path d="M254 332L356 332L368 338L356 344L254 344Z" fill="#0F5C5B" stroke="#181816" strokeWidth="1.75" />
          <polygon points="368,338 356,333 356,343" fill="#F8ECDA" stroke="#181816" strokeWidth="1.2" />

          {/* Coffee mug */}
          <circle cx="508" cy="316" r="28" fill="#FFFDF8" stroke="#181816" strokeWidth="2" />
          <circle cx="508" cy="316" r="20" fill="#0F5C5B" stroke="#181816" strokeWidth="1.5" />
          <path d="M536 308H548C553 308 553 324 548 324H536" stroke="#181816" strokeWidth="2" fill="none" />

          {/* 1. Field Notebook -> Cognitive Cross-Pollination */}
          <g>
            <rect
              x="62"
              y="70"
              width="206"
              height="228"
              rx="4"
              fill="#FFFDF8"
              stroke="#181816"
              strokeWidth="2.5"
            />
            <rect x="62" y="70" width="22" height="228" fill="#0F5C5B" stroke="#181816" strokeWidth="2.5" />
            <line x1="100" y1="108" x2="244" y2="108" stroke="#181816" strokeWidth="2" />
            <line x1="100" y1="132" x2="232" y2="132" stroke="#181816" strokeOpacity="0.45" strokeWidth="1.75" />
            <circle cx="136" cy="186" r="18" fill="#F8ECDA" stroke="#181816" strokeWidth="2" />
            <rect x="196" y="168" width="34" height="34" fill="#E3F0EE" stroke="#0F5C5B" strokeWidth="2" />
            <path d="M154 186H194" stroke="#0F5C5B" strokeWidth="2.2" strokeDasharray="4 3" />
            <rect x="98" y="238" width="150" height="32" fill="#E3F0EE" stroke="#181816" strokeWidth="1.75" />
            <text x="173" y="258" textAnchor="middle" fill="#181816" fontSize="11" fontFamily="monospace" fontWeight="700">
              FIELD NOTEBOOK
            </text>
          </g>

          {/* 2. Ocean Map -> FloatChat */}
          <g>
            <rect
              x="298"
              y="58"
              width="242"
              height="154"
              fill="#E3F0EE"
              stroke="#181816"
              strokeWidth="2.5"
            />
            <path
              d="M312 104C346 88 386 120 426 104C466 88 494 118 528 102"
              stroke="#0F5C5B"
              strokeWidth="2.2"
              fill="none"
            />
            <path
              d="M312 142C350 128 392 156 436 140C476 126 502 150 528 138"
              stroke="#0F5C5B"
              strokeOpacity="0.5"
              strokeWidth="1.75"
              strokeDasharray="5 4"
              fill="none"
            />
            <circle cx="358" cy="112" r="7" fill="#B56E1D" stroke="#181816" strokeWidth="1.75" />
            <circle cx="432" cy="134" r="7" fill="#FFFDF8" stroke="#181816" strokeWidth="1.75" />
            <circle cx="486" cy="96" r="7" fill="#0F5C5B" stroke="#181816" strokeWidth="1.75" />
            <rect x="314" y="168" width="150" height="30" fill="#FFFDF8" stroke="#181816" strokeWidth="1.75" />
            <text x="389" y="187" textAnchor="middle" fill="#181816" fontSize="11" fontFamily="monospace" fontWeight="700">
              OCEAN CHART
            </text>
          </g>

          {/* 3. Miniature Café -> Morrow & Mint */}
          <g>
            <rect
              x="306"
              y="232"
              width="164"
              height="118"
              fill="#FFFDF8"
              stroke="#181816"
              strokeWidth="2.5"
            />
            <path d="M298 250H478L466 274H310L298 250Z" fill="#0F5C5B" stroke="#181816" strokeWidth="2.2" />
            <path d="M332 250L338 274M366 250L370 274M402 250L398 274M438 250L432 274" stroke="#FFFDF8" strokeWidth="3" />
            <rect x="322" y="286" width="66" height="44" fill="#F8ECDA" stroke="#181816" strokeWidth="1.75" />
            <rect x="404" y="286" width="46" height="64" fill="#E3F0EE" stroke="#181816" strokeWidth="1.75" />
            <rect x="314" y="216" width="148" height="22" fill="#F8ECDA" stroke="#181816" strokeWidth="1.75" />
            <text x="388" y="231" textAnchor="middle" fill="#181816" fontSize="10" fontFamily="monospace" fontWeight="700">
              MINIATURE CAFÉ
            </text>
          </g>
        </svg>

        {/* Positioned HTML Link overlays aligned to the 3 SVG objects */}
        <Link
          href="/projects/cognitive-cross-pollination"
          aria-label="Open Cognitive Cross-Pollination from the field notebook"
          className="absolute left-[10.3%] top-[16.6%] h-[54.3%] w-[34.3%] rounded-sm transition-colors hover:bg-teal/10 focus:outline-none focus-visible:ring-2 focus-visible:ring-teal"
        />
        <Link
          href="/projects/floatchat"
          aria-label="Open FloatChat from the ocean chart"
          className="absolute left-[49.6%] top-[13.8%] h-[36.7%] w-[40.3%] rounded-sm transition-colors hover:bg-teal/10 focus:outline-none focus-visible:ring-2 focus-visible:ring-teal"
        />
        <Link
          href="/projects/morrow-and-mint"
          aria-label="Open Morrow and Mint from the miniature café"
          className="absolute left-[49.6%] top-[51.4%] h-[31.9%] w-[30.0%] rounded-sm transition-colors hover:bg-ochre/10 focus:outline-none focus-visible:ring-2 focus-visible:ring-teal"
        />
      </div>

      {/* Accessible interactive legend linking directly to the 3 desk items */}
      <div className="mt-3 grid gap-2 sm:grid-cols-3">
        {siteConfig.deskHotspots.map((hotspot) => (
          <Link
            key={hotspot.id}
            href={hotspot.href}
            className="group flex flex-col justify-between border border-ink bg-cream p-2.5 transition-colors hover:bg-teal-light focus:outline-none focus-visible:ring-2 focus-visible:ring-teal"
          >
            <div className="flex items-center justify-between gap-1">
              <span className="font-mono text-[10px] uppercase tracking-wider text-teal">
                {hotspot.objectName}
              </span>
              <ArrowUpRight
                className="h-3.5 w-3.5 text-ink transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                aria-hidden="true"
              />
            </div>
            <span className="mt-1 font-serif text-sm font-semibold text-ink">
              {hotspot.label}
            </span>
          </Link>
        ))}
      </div>
    </div>
  );
}
