# Project Status

**Current Phase**: Phase 1 — Foundation, Homepage, Reusable Case Study Template & Editable Content

## Completed in Phase 1

- Configured Next.js App Router (`next.config.ts`), TypeScript (`tsconfig.json`), Tailwind CSS (`tailwind.config.ts`, `postcss.config.mjs`, `src/app/globals.css`), and ESLint (`.eslintrc.json`).
- Created editable typed content modules under `src/content/` (`types.ts`, `site.ts`, `projects.ts`, `lab.ts`, `experience.ts`) plus optional link filtering (`src/lib/links.ts`).
- Built shared layout and placeholder components (`SiteHeader`, `SiteFooter`, `OptionalLinkButtons`, `AssetFrame`, `IllustratedCover`).
- Implemented the homepage (`/`) with split desk hero (`HeroDeskSection`, `IllustratedDesk`), Featured Research (`Zero-Shot Cognitive Cross-Pollination`), 3-card Selected Work grid (`Screenplay Generator`, `FloatChat`, `Momentum`), `Morrow & Mint` in-development preview, Experience timeline, compact Lab cards (`Quantum State Visualizer`, `Fake News & Stance Detection`), About with grouped technology map tied to projects, and Contact.
- Implemented one reusable project template (`ProjectCaseStudyTemplate`) powering all six statically generated detail routes (`/projects/[slug]`) and rendering the five existing specialized modules where configured.
- Added Duende to Featured Solo Research and the case-study index. Its narrative case study uses the shared template, an illustrated beverage-study placeholder, and the existing optional-link behavior.
- Authored `README.md`, `AGENTS.md`, `docs/PROJECT_OVERVIEW.md`, `docs/CODE_MAP.md`, and `docs/STATUS.md`.

## Intentional Placeholders & Pending Content

- Project screenshots/diagrams (`asset.src` in `src/content/projects.ts`) are intentionally blank and display illustrated field-notebook placeholder covers until final assets are supplied.
- Optional project and Lab buttons are hidden when their URLs are blank. Contact shows GitHub and LinkedIn while Email and Resume remain hidden.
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

### Duende follow-up

- `npm run typecheck`, `npm run lint`, and `npm run build` passed. The updated production build prerendered the homepage and all six case studies.
- Headless Chrome followed the Featured Solo Research link to `/projects/duende` at 390 px and 1440 px. The HTTP 200 response, title and headings, illustrated placeholder, hidden optional links, footer and related-project navigation, and absence of horizontal overflow and uncaught page errors passed.
- The previous browser checks for the homepage and five existing case studies also passed against the updated production build.

### FloatChat and repository links

- Updated FloatChat to describe the Indian Ocean proof of concept, its explainable retrieval pipeline, and the prototype salinity example. The example labels the estimate and provenance trail as illustrative output.
- Added repository buttons for Cognitive Cross-Pollination, Momentum, Morrow & Mint, Duende, and Quantum State Visualizer. Added Secret Msg and BillTracker to the Lab with their repository links.
- Typecheck, lint, and production build passed. The standalone typecheck passed on rerun after the production build regenerated its Next.js types.
- Chrome verified the FloatChat sample label, estimate, and four provenance steps, all seven configured repository destinations in the rendered HTML, and the existing portfolio routes at desktop and mobile widths. External repository availability was outside this check.

### Qualizeal experience and Beyond Tech

- Added the Qualizeal AI Developer internship to the Experience timeline, including work on Agentic QMentisAI, Jira and Azure DevOps webhooks, RAG, and AI agents.
- Added Beyond Tech after About for the Qualizeal team outing and QE Conclave 2026. Moved Secret Messages from the Lab into the outing story and reused the supplied GitHub URL for its optional button.
- Typecheck, lint, and the production build passed. Chrome verified the internship, both story cards, the Secret Messages link destination, placement after About, and the desktop and mobile layouts at 1440 px and 390 px.
- Updated `.gitignore` with sensitive-file exclusions (environment files, keys/certificates, credentials, `.npmrc`, local platform folders, logs) and expanded `README.md` with step-by-step **How to Run** instructions and `.gitignore` notes.
