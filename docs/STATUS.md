# Project Status

**Current Phase**: Phase 1 — Foundation, Homepage, Reusable Case Study Template & Editable Content

## Completed in Phase 1

- Configured Next.js App Router (`next.config.ts`), TypeScript (`tsconfig.json`), Tailwind CSS (`tailwind.config.ts`, `postcss.config.mjs`, `src/app/globals.css`), and ESLint (`.eslintrc.json`).
- Created editable typed content modules under `src/content/` (`types.ts`, `site.ts`, `projects.ts`, `lab.ts`, `experience.ts`) plus optional link filtering (`src/lib/links.ts`).
- Built shared layout and placeholder components (`SiteHeader`, `SiteFooter`, `OptionalLinkButtons`, `AssetFrame`, `IllustratedCover`).
- Implemented the homepage (`/`) with split desk hero (`HeroDeskSection`, `IllustratedDesk`), Featured Research (`Zero-Shot Cognitive Cross-Pollination`), 3-card Selected Work grid (`Screenplay Generator`, `FloatChat`, `Momentum`), `Morrow & Mint` in-development preview, Experience timeline, compact Lab cards (`Quantum State Visualizer`, `Fake News & Stance Detection`), About with grouped technology map tied to projects, and Contact.
- Implemented one reusable project template (`ProjectCaseStudyTemplate`) powering all five static-generated detail routes (`/projects/[slug]`) along with specialized modules (`AnalogyWalkthrough`, `ContinuityExamplePanel`, `OceanQueryDemoPanel`, `PlatformOverviewPanel`, `MorrowCarouselSection`).
- Authored `README.md`, `AGENTS.md`, `docs/PROJECT_OVERVIEW.md`, `docs/CODE_MAP.md`, and `docs/STATUS.md`.

## Intentional Placeholders & Pending Content

- Project screenshots/diagrams (`asset.src` in `src/content/projects.ts`) are intentionally blank and display illustrated field-notebook placeholder covers until final assets are supplied.
- Optional project links (`live`, `demo`, `paper`, `repo`) and the Contact email and resume fields are blank and render no buttons. Contact shows the supplied GitHub and LinkedIn profile links.
- Sample data in `Screenplay Generator`, `FloatChat`, `Momentum`, and `Morrow & Mint` is explicitly badged as sample data or concept preview.

## Verification on December 15, 2026

### Install, build, and startup

- PowerShell launched successfully. `node --version` returned `v24.2.0` and `npm --version` returned `11.3.0`. The Command Prompt fallback was unnecessary.
- `npm install` passed with network access and created `package-lock.json` because the checkout had no lockfile. The sandbox could not resolve `registry.npmjs.org`. npm reported seven dependency audit findings (six moderate, one high), which remain unresolved.
- `npm run typecheck` passed. `npm run lint` passed with no ESLint warnings or errors. Next.js emitted its `next lint` deprecation notice.
- `npm run build` passed on Next.js 15.5.29 with network access and prerendered the homepage and all five case studies. The initial sandboxed build failed to resolve `fonts.googleapis.com`.
- `npm run start` reported ready. Browser checks used the same production build served by Next.js on `127.0.0.1:3100` outside the sandbox after Chrome timed out connecting to the sandboxed server.

### Browser checks

- Headless Chrome returned HTTP 200 on `/`, `/projects/cognitive-cross-pollination`, `/projects/screenplay-generator`, `/projects/floatchat`, `/projects/momentum`, and `/projects/morrow-and-mint` at 1440 × 900 and 390 × 844. Each had one main heading, no broken images, no empty or dead `#` links, and no horizontal page overflow. No uncaught page errors were observed.
- The field notebook, ocean chart, and miniature café hotspots opened Cognitive Cross-Pollination, FloatChat, and Morrow & Mint respectively. Selected Work showed three columns on desktop and one on mobile. At 390 px the intro appeared above the desk, and choosing Work from the mobile menu jumped to Selected Work and closed the menu.
- Cognitive Cross-Pollination advanced through steps 1, 2, and 3 in order. Previous returned to step 2 and the first tab returned to step 1. The selected tab and disabled endpoint buttons matched the current step.
- Morrow & Mint rendered one manual carousel. Both preview panels, their sample badges, the visible slide counter, Previous and Next, `ArrowLeft`, `ArrowRight`, `Home`, `End`, and arrow wraparound passed. Source inspection confirmed the absence of an autoplay timer.
- All five case studies displayed the intended illustrated placeholder or in-development stamp. Screenplay Generator, FloatChat, Momentum, and both Morrow & Mint previews displayed sample labels. Empty case-study action links were absent. Contact rendered the exact supplied GitHub and LinkedIn URLs and hid Email and Resume.

### Changes and remaining verification

- Added the supplied GitHub and LinkedIn URLs in `src/content/site.ts`. The design and case-study placeholders were preserved.
- Verified the Contact link destinations in the rendered HTML. External profile availability, physical mobile devices, and browsers other than Chrome were outside this check.
- Updated `.gitignore` with sensitive-file exclusions (environment files, keys/certificates, credentials, `.npmrc`, local platform folders, logs) and expanded `README.md` with step-by-step **How to Run** instructions and `.gitignore` notes.
