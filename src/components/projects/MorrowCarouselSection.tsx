"use client";

import { ChevronLeft, ChevronRight } from "lucide-react";
import { useState, type KeyboardEvent } from "react";
import type { MorrowShowcase } from "@/content/types";

interface MorrowCarouselSectionProps {
  title: string;
  subtitle: string;
  showcase: MorrowShowcase;
}

export function MorrowCarouselSection({
  title,
  subtitle,
  showcase,
}: MorrowCarouselSectionProps) {
  const [slideIndex, setSlideIndex] = useState(0);
  const slides = showcase.conceptSlides;
  const activeSlide = slides[slideIndex] ?? slides[0];

  function goToPrevious() {
    setSlideIndex((prev) => (prev - 1 + slides.length) % slides.length);
  }

  function goToNext() {
    setSlideIndex((prev) => (prev + 1) % slides.length);
  }

  function handleCarouselKeyDown(event: KeyboardEvent<HTMLDivElement>) {
    if (event.key === "ArrowLeft") {
      event.preventDefault();
      goToPrevious();
    } else if (event.key === "ArrowRight") {
      event.preventDefault();
      goToNext();
    } else if (event.key === "Home") {
      event.preventDefault();
      setSlideIndex(0);
    } else if (event.key === "End") {
      event.preventDefault();
      setSlideIndex(slides.length - 1);
    }
  }

  return (
    <div className="space-y-8">
      {/* Manual Concept Preview Carousel (autoplay disabled) */}
      <section
        aria-roledescription="carousel"
        aria-label="Morrow and Mint concept previews"
        tabIndex={0}
        onKeyDown={handleCarouselKeyDown}
        className="notebook-card bg-cream-card p-6 focus:outline-none focus-visible:ring-2 focus-visible:ring-teal sm:p-8"
      >
        <div className="flex flex-wrap items-start justify-between gap-4 border-b border-ink/20 pb-5">
          <div>
            <span className="notebook-pill bg-ochre-light text-ink">
              {showcase.statusLabel}
            </span>
            <h2 className="mt-3 font-serif text-2xl font-semibold text-ink sm:text-3xl">
              {title}
            </h2>
            <p className="mt-2 max-w-2xl text-sm text-ink-muted">{subtitle}</p>
          </div>

          <div className="text-right">
            <span
              aria-live="polite"
              className="inline-block border border-ink bg-cream px-3 py-1 font-mono text-xs uppercase tracking-wider text-ink"
            >
              Slide {slideIndex + 1} of {slides.length}
            </span>
          </div>
        </div>

        {/* Controls + direct panel indicator tabs */}
        <div className="mt-5 flex flex-wrap items-center justify-between gap-3">
          <div className="flex flex-wrap items-center gap-2" role="tablist" aria-label="Concept preview panels">
            {slides.map((slide, idx) => {
              const selected = idx === slideIndex;
              return (
                <button
                  key={slide.id}
                  type="button"
                  role="tab"
                  aria-selected={selected}
                  onClick={() => setSlideIndex(idx)}
                  className={`border-[1.5px] border-ink px-3 py-1.5 font-mono text-xs uppercase tracking-wider transition-colors ${
                    selected
                      ? "bg-teal text-cream"
                      : "bg-cream text-ink hover:bg-teal-light"
                  }`}
                >
                  {idx + 1}. {slide.tabLabel}
                </button>
              );
            })}
          </div>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={goToPrevious}
              aria-label="Previous concept preview"
              className="inline-flex items-center gap-1.5 border-[1.5px] border-ink bg-cream px-3 py-1.5 font-mono text-xs uppercase tracking-wider text-ink shadow-notebook-sm transition-transform hover:-translate-x-0.5 hover:-translate-y-0.5 hover:bg-teal-light"
            >
              <ChevronLeft className="h-4 w-4" aria-hidden="true" />
              <span>Previous</span>
            </button>

            <button
              type="button"
              onClick={goToNext}
              aria-label="Next concept preview"
              className="inline-flex items-center gap-1.5 border-[1.5px] border-ink bg-teal px-3 py-1.5 font-mono text-xs uppercase tracking-wider text-cream shadow-notebook-sm transition-transform hover:-translate-x-0.5 hover:-translate-y-0.5"
            >
              <span>Next</span>
              <ChevronRight className="h-4 w-4" aria-hidden="true" />
            </button>
          </div>
        </div>

        {/* Active slide panel */}
        {activeSlide && (
          <div
            role="tabpanel"
            aria-label={activeSlide.title}
            aria-live="polite"
            className="mt-5 border-[1.5px] border-ink bg-cream p-5 sm:p-6"
          >
            <div className="flex flex-wrap items-center justify-between gap-2">
              <span className="border border-ink bg-ochre-light px-2.5 py-0.5 font-mono text-[11px] uppercase tracking-wider text-ink">
                {activeSlide.previewBadge}
              </span>
              <span className="font-mono text-xs text-ink-muted">
                {activeSlide.tabLabel}
              </span>
            </div>

            <div className="mt-4 grid grid-cols-1 gap-6 lg:grid-cols-12">
              <div className="lg:col-span-5">
                <div className="border-[1.5px] border-ink bg-cream-card p-4">
                  <p className="font-mono text-[10px] uppercase tracking-wider text-teal">
                    Concept Sketch · {activeSlide.tabLabel}
                  </p>
                  {activeSlide.illustrationKind === "cafe-spending" ? (
                    <svg viewBox="0 0 320 200" className="mt-2 h-auto w-full" fill="none" aria-hidden="true">
                      <rect width="320" height="200" fill="#FBF7EE" />
                      <rect x="28" y="24" width="264" height="152" fill="#FFFDF8" stroke="#181816" strokeWidth="2" />
                      <path d="M22 46H298L286 70H34L22 46Z" fill="#0F5C5B" stroke="#181816" strokeWidth="2" />
                      <rect x="48" y="88" width="120" height="68" fill="#F8ECDA" stroke="#181816" strokeWidth="1.5" />
                      <text x="60" y="114" fill="#181816" fontSize="11" fontFamily="monospace">
                        MINT &amp; LOAVES
                      </text>
                      <text x="60" y="136" fill="#0F5C5B" fontSize="13" fontFamily="monospace" fontWeight="700">
                        +28 COINS
                      </text>
                      <circle cx="232" cy="122" r="30" fill="#E3F0EE" stroke="#181816" strokeWidth="1.5" />
                      <text x="232" y="126" textAnchor="middle" fill="#181816" fontSize="10" fontFamily="monospace">
                        TILL
                      </text>
                    </svg>
                  ) : (
                    <svg viewBox="0 0 320 200" className="mt-2 h-auto w-full" fill="none" aria-hidden="true">
                      <rect width="320" height="200" fill="#E3F0EE" />
                      <rect x="26" y="22" width="268" height="156" fill="#FFFDF8" stroke="#181816" strokeWidth="2" />
                      <line x1="46" y1="54" x2="274" y2="54" stroke="#0F5C5B" strokeWidth="2" />
                      <line x1="46" y1="84" x2="274" y2="84" stroke="#181816" strokeOpacity="0.3" />
                      <line x1="46" y1="114" x2="274" y2="114" stroke="#181816" strokeOpacity="0.3" />
                      <line x1="46" y1="144" x2="274" y2="144" stroke="#181816" strokeOpacity="0.3" />
                      <rect x="48" y="34" width="132" height="14" fill="#F8ECDA" stroke="#181816" strokeWidth="1.2" />
                      <text x="54" y="45" fill="#181816" fontSize="9" fontFamily="monospace">
                        TOWN COMMONS LEDGER
                      </text>
                      <circle cx="250" cy="134" r="18" fill="#F8ECDA" stroke="#B56E1D" strokeWidth="2" />
                      <text x="250" y="138" textAnchor="middle" fill="#181816" fontSize="8" fontFamily="monospace">
                        SEAL
                      </text>
                    </svg>
                  )}
                </div>
              </div>

              <div className="flex flex-col justify-between lg:col-span-7">
                <div>
                  <h3 className="font-serif text-xl font-semibold text-ink">
                    {activeSlide.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-ink-muted">
                    {activeSlide.description}
                  </p>

                  <div className="mt-4 overflow-hidden border border-ink bg-cream-card">
                    <table className="w-full text-left font-mono text-xs">
                      <thead className="border-b border-ink/20 bg-cream-dark/60 text-ink-muted">
                        <tr>
                          <th className="px-3 py-2">Ledger Line</th>
                          <th className="px-3 py-2">Category</th>
                          <th className="px-3 py-2 text-right">Amount</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-ink/15 text-ink">
                        {activeSlide.sampleRows.map((row) => (
                          <tr key={row.item}>
                            <td className="px-3 py-2">{row.item}</td>
                            <td className="px-3 py-2 text-ink-muted">{row.category}</td>
                            <td className="px-3 py-2 text-right font-semibold">{row.amount}</td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </div>

                <p className="mt-4 border-l-2 border-ochre pl-3 font-mono text-xs text-ink-muted">
                  {activeSlide.footerNote}
                </p>
              </div>
            </div>
          </div>
        )}

        <p className="mt-3 font-mono text-[11px] text-ink-muted">
          {showcase.carouselSubtitle}
        </p>
      </section>

      {/* Whimsical Build Journal */}
      <section className="notebook-card bg-cream-card p-6 sm:p-8">
        <p className="font-mono text-xs uppercase tracking-[0.18em] text-teal">
          Sketchbook Notes
        </p>
        <h2 className="mt-1 font-serif text-2xl font-semibold text-ink sm:text-3xl">
          {showcase.journalTitle}
        </h2>

        <div className="mt-6 grid grid-cols-1 gap-4 md:grid-cols-3">
          {showcase.buildJournal.map((entry) => (
            <article
              key={entry.entryId}
              className="flex flex-col justify-between border-[1.5px] border-ink bg-cream p-5"
            >
              <div>
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="font-mono text-[11px] uppercase tracking-wider text-teal">
                    {entry.dateLabel}
                  </span>
                  <span className="border border-ink/40 bg-ochre-light px-2 py-0.5 font-mono text-[10px] text-ink">
                    {entry.moodTag}
                  </span>
                </div>
                <h3 className="mt-3 font-serif text-lg font-semibold text-ink">
                  {entry.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-ink-muted">{entry.note}</p>
              </div>
            </article>
          ))}
        </div>
      </section>
    </div>
  );
}
