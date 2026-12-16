# Code Map

Exact inventory of routes, modules, components, and functions implemented in Phase 1.

## App Router Routes (`src/app/`)

| File | Route / Purpose | Exports |
| --- | --- | --- |
| `src/app/layout.tsx` | Root HTML layout, Google fonts (`Fraunces`, `Plus_Jakarta_Sans`, `JetBrains_Mono`), header & footer shell | `metadata`, `RootLayout` |
| `src/app/globals.css` | Tailwind layers, paper grid background, `.notebook-card`, `.notebook-card-sm`, `.notebook-pill` | CSS styles |
| `src/app/page.tsx` | Public homepage (`/`) | `HomePage` |
| `src/app/projects/[slug]/page.tsx` | Static-generated case study route for all six projects, including Duende | `generateStaticParams`, `generateMetadata`, `ProjectDetailPage` |
| `src/app/not-found.tsx` | Custom 404 page | `NotFound` |

## Editable Content & Utilities (`src/content/`, `src/lib/`)

| File | Responsibility | Exports |
| --- | --- | --- |
| `src/content/types.ts` | Shared TypeScript interfaces and union types for projects, showcases, lab, experience, and site config | `ProjectSlug`, `ProjectCategory`, `CoverIllustrationKind`, `ProjectLinks`, `ProjectAsset`, `AnalogyStep`, `ContinuityExample`, `OceanQueryDemo`, `PlatformFeature`, `PlatformOverview`, `BuildJournalEntry`, `ConceptCarouselSlide`, `MorrowShowcase`, `ProjectShowcase`, `ProjectSection`, `ProjectEntry`, `LabExperiment`, `ExperienceItem`, `BeyondTechStory`, `TechGroupItem`, `TechGroup`, `DeskHotspot`, `NavItem`, `SiteConfig` |
| `src/content/site.ts` | Site metadata, navigation links, desk hotspots, about copy/principles, contact links | `siteConfig` |
| `src/content/projects.ts` | All six case study entries and query helpers | `projects`, `getProjectBySlug`, `getFeaturedResearchProjects`, `getSelectedWorkProjects`, `getInDevelopmentProject`, `getAllProjectSlugs` |
| `src/content/lab.ts` | Compact Lab card data | `labExperiments` |
| `src/content/experience.ts` | Experience timeline, Beyond Tech stories, and grouped technology map tied to projects | `experienceTimeline`, `beyondTechStories`, `technologyMap` |
| `src/lib/links.ts` | Filters empty optional URLs and detects external hrefs | `ResolvedLink`, `getValidLinks`, `isExternalHref` |

## Components (`src/components/`)

### Layout & Shared (`src/components/layout/`, `src/components/shared/`, `src/components/illustrations/`)

- `SiteHeader` (`src/components/layout/SiteHeader.tsx`) — Sticky header with brand mark, desktop links, and mobile menu toggle.
- `SiteFooter` (`src/components/layout/SiteFooter.tsx`) — Footer with case-study and section links.
- `OptionalLinkButtons` (`src/components/shared/OptionalLinkButtons.tsx`) — Renders buttons for non-empty `ProjectLinks` values and accepts custom labels.
- `AssetFrame` (`src/components/shared/AssetFrame.tsx`) — Renders supplied `asset.src` image or falls back to `IllustratedCover` with placeholder badge and caption.
- `IllustratedCover` (`src/components/illustrations/IllustratedCover.tsx`) — SVG field-notebook cover illustrations for `notebook-analogy`, `screenplay-script`, `ocean-floats`, `momentum-grid`, `morrow-cafe`, and `beverage-study`.

### Homepage Sections (`src/components/home/`)

- `HeroDeskSection` (`src/components/home/HeroDeskSection.tsx`) — Responsive split hero (intro first on mobile, side-by-side on desktop).
- `IllustratedDesk` (`src/components/home/IllustratedDesk.tsx`) — Illustrated desk SVG + aligned `<Link>` overlays and 3-object legend linking to `/projects/cognitive-cross-pollination`, `/projects/floatchat`, and `/projects/morrow-and-mint`.
- `FeaturedResearchSection` (`src/components/home/FeaturedResearchSection.tsx`) — Lead research card for Cognitive Cross-Pollination followed by compact links for additional featured research, currently Duende.
- `SelectedWorkSection` (`src/components/home/SelectedWorkSection.tsx`) — 3-card grid (`Screenplay Generator`, `FloatChat`, `Momentum`).
- `MorrowPreviewSection` (`src/components/home/MorrowPreviewSection.tsx`) — In-development preview card for `Morrow & Mint`.
- `ExperienceSection` (`src/components/home/ExperienceSection.tsx`) — Vertical experience timeline.
- `LabSection` (`src/components/home/LabSection.tsx`) — Compact cards for Quantum State Visualizer, Fake News & Stance Detection, and BillTracker.
- `BeyondTechSection` (`src/components/home/BeyondTechSection.tsx`) — Two story cards after About, with the optional Secret Messages project link in the outing card.
- `AboutSection` (`src/components/home/AboutSection.tsx`) — Practice bio, working principles, and grouped technology map with project links.
- `ContactSection` (`src/components/home/ContactSection.tsx`) — Contact copy and configured GitHub and LinkedIn links from `siteConfig.contact.links`. Blank destinations are hidden.

### Reusable Project Template & Showcase Modules (`src/components/projects/`)

- `ProjectCaseStudyTemplate` (`src/components/projects/ProjectCaseStudyTemplate.tsx`) — Shared template for all six detail pages. It dispatches an optional `showcase.kind` and renders bottom project navigation.
- `AnalogyWalkthrough` (`src/components/projects/AnalogyWalkthrough.tsx`) — Interactive 3-step ordered walkthrough (`Cognitive Cross-Pollination`).
- `ContinuityExamplePanel` (`src/components/projects/ContinuityExamplePanel.tsx`) — Before/after screenplay continuity switcher (`Side-by-Side`, `Before`, `After`) and tracked scene-state ledger (`Screenplay Generator`).
- `OceanQueryDemoPanel` (`src/components/projects/OceanQueryDemoPanel.tsx`) — Ocean-data question, applied filters, illustrative estimate and credible interval, ordered provenance trail, and screenshot placeholder frame (FloatChat).
- `PlatformOverviewPanel` (`src/components/projects/PlatformOverviewPanel.tsx`) — Architecture flow, modules, and sample-labeled feature cards (`Momentum`).
- `MorrowCarouselSection` (`src/components/projects/MorrowCarouselSection.tsx`) — Manual concept preview carousel (`goToPrevious`, `goToNext`, `handleCarouselKeyDown`, autoplay disabled) for Café spending and Town ledger + whimsical build journal (`Morrow & Mint`).
