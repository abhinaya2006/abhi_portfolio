# Project Overview

## Visual Direction

The portfolio follows an **illustrated field-notebook** aesthetic built on:

- **Palette**: Warm cream paper (`#FBF7EE`, `#F2E9D8`), ink-black typography and borders (`#181816`), deep teal accents (`#0F5C5B`, `#E3F0EE`), and muted ochre stamps (`#B56E1D`, `#F8ECDA`) for in-development and sample-data badges.
- **Surface Treatment**: Subtle CSS drafting gridlines, `1.5px` ink borders, and crisp offset notebook shadows (`4px 4px 0px #181816`).
- **Typography**: `Fraunces` (editorial headings), `Plus Jakarta Sans` (body copy), and `JetBrains Mono` (field codes, indices, badges, and ledger tables) configured via `next/font/google` in `src/app/layout.tsx`.

## Page Map (7 Public Pages)

| Route | Role | Key Structure & Contents |
| --- | --- | --- |
| `/` | Homepage | Split desk hero (intro left, illustrated desk right on desktop; intro then desk on mobile) with links from the notebook, ocean chart, and miniature café; Featured Research (`Zero-Shot Cognitive Cross-Pollination`); 3-card Selected Work grid; Morrow & Mint in-development preview; Experience timeline; compact Lab cards (`Quantum State Visualizer`, `Fake News & Stance Detection`); About with grouped technology map tied to projects; Contact section. |
| `/projects/cognitive-cross-pollination` | Featured Solo Research | Uses `ProjectCaseStudyTemplate` and `AnalogyWalkthrough`. The three steps cover discovery and grounding, the structural skeleton, and transfer and challenge. The case study also describes the seven-layer pipeline and reported prototype benchmarks. |
| `/projects/screenplay-generator` | Team Case Study | Uses `ProjectCaseStudyTemplate` + `ContinuityExamplePanel` (sample before/after screenplay comparison + tracked scene-state ledger). |
| `/projects/floatchat` | Explainable Scientific Data Exploration | Uses `ProjectCaseStudyTemplate` + `OceanQueryDemoPanel` for the Indian Ocean Argo proof of concept. The sample shows a salinity estimate, a credible interval, and its provenance trail. |
| `/projects/momentum` | Sustainability Platform | Uses `ProjectCaseStudyTemplate` + `PlatformOverviewPanel` (architecture flow, modules, and sample-labeled feature cards). |
| `/projects/morrow-and-mint` | In-Development Showcase | Uses `ProjectCaseStudyTemplate` + `MorrowCarouselSection` (whimsical build journal + manual concept preview carousel for Café spending and Town ledger). |
| `/projects/duende` | Solo Research | Uses `ProjectCaseStudyTemplate` for a narrative case study on adaptive beverage recommendations and proposed sensory simulation. The homepage links to it under Featured Solo Research. |

## Interaction & Layout Decisions

1. **Split Desk Hero & Mobile Order**:
   - `HeroDeskSection` places the introduction column before `IllustratedDesk` in DOM order inside a 12-column desktop grid (`lg:grid-cols-12`). Desktop renders intro on the left and desk on the right; mobile naturally stacks intro first and illustration below.
   - `IllustratedDesk` pairs pure SVG artwork with aligned HTML `<Link>` overlays and an accessible 3-card legend below so mouse, touch, and keyboard navigation all work reliably.

2. **Grid-Based Project Navigation**:
   - Selected Work displays all three cards simultaneously on desktop (`md:grid-cols-3`) and stacks them on mobile (`grid-cols-1`).
   - `ProjectCaseStudyTemplate` ends with a responsive grid linking to the remaining notebook entries and back to `/#selected-work`.

3. **Ordered Walkthrough vs. Manual Carousel**:
   - **Cognitive Cross-Pollination** uses a three-step walkthrough (`AnalogyWalkthrough`) because the analogy mapping follows a strict sequential reading order.
   - **Morrow & Mint** uses one manual carousel (`MorrowCarouselSection`) specifically as a design choice for switching between **Café spending** and **Town ledger** concept previews. Autoplay is intentionally omitted; controls include labeled `Previous` / `Next` buttons, direct panel tabs, a `Slide X of Y` position indicator, and keyboard arrow/`Home`/`End` support.

4. **Intentional Placeholders & Hidden Optional Buttons**:
   - Missing screenshots render `IllustratedCover` inside `AssetFrame` with a visible placeholder stamp (`ILLUSTRATED PLACEHOLDER · ...` or `CONCEPT PREVIEW · IN DEVELOPMENT`).
   - Sample outputs, metrics, and ledger rows are visibly badged (`Sample Data ...` or `CONCEPT PREVIEW · SAMPLE DATA`).
   - Optional project and contact buttons are omitted from the DOM whenever their destination strings are empty (`getValidLinks`, `OptionalLinkButtons`, `ContactSection`). Contact currently shows GitHub and LinkedIn.

The homepage Experience timeline opens with the Qualizeal AI Developer internship. Beyond Tech follows About and covers the Qualizeal outing and QE Conclave 2026. The outing story includes the optional Secret Messages repository link.

The homepage Lab includes Quantum State Visualizer, Fake News & Stance Detection, and BillTracker. Repository links appear wherever a destination is configured.
