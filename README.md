# Field Notebook Portfolio (Phase 1)

An illustrated field-notebook portfolio built with **Next.js (App Router)**, **TypeScript**, and **Tailwind CSS**, featuring a split illustrated-desk hero, lead solo research (**Zero-Shot Cognitive Cross-Pollination**), a three-card Selected Work grid, an in-development preview for **Morrow & Mint**, compact Lab studies, an Experience timeline, and a project-linked technology map.

## How to Run

### Prerequisites

- **Node.js** 18.18+ (Node 20 LTS or 22 LTS recommended)
- **npm** (included with Node.js)

### 1. Install Dependencies

From the project root (`My_Portfolio`), run:

```bash
npm install
```

### 2. Start the Local Development Server

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser. Edits to components or content files under `src/content/` hot-reload automatically.

### 3. Typecheck & Lint

```bash
npm run typecheck
npm run lint
```

### 4. Build & Run for Production

```bash
npm run build
npm run start
```

`npm run build` compiles the production bundle and prerenders the homepage and all six case studies. `npm run start` serves the production build locally on [http://localhost:3000](http://localhost:3000).

## Public Routes

- `/` — Homepage with split illustrated desk hero, Featured Research, Selected Work grid, Morrow & Mint preview, Experience timeline, Lab cards, About + Technology Map, and Contact.
- `/projects/cognitive-cross-pollination` — Solo research case study with an interactive 3-step analogy walkthrough.
- `/projects/screenplay-generator` — Team case study with a before-and-after screenplay continuity comparison.
- `/projects/floatchat` — Ocean-data case study with sample query, system response, and screenshot placeholder frame.
- `/projects/momentum` — Sustainability platform case study with architecture and feature overview.
- `/projects/morrow-and-mint` — In-development showcase with a whimsical build journal and a manual concept preview carousel (**Café spending** and **Town ledger**).
- `/projects/duende` — Solo research on adaptive beverage recommendations and a proposed What-If Simulator.

## Editing Content & Assets

All copy, links, sample data, and asset slots live in `src/content/`:

- `src/content/site.ts` — Site title, intro copy, desk hotspots, navigation, about principles, and contact links.
- `src/content/projects.ts` — All six case study entries, optional links, placeholder captions, and interactive showcase data.
- `src/content/lab.ts` — Compact Lab cards for Quantum State Visualizer, Fake News & Stance Detection, Secret Msg, and BillTracker.
- `src/content/experience.ts` — Experience timeline entries and grouped technology map linked to projects.

Leave optional link fields blank (`""`) to keep their action buttons hidden until real URLs exist. Leave `asset.src` blank (`""`) to display the intentional illustrated cover placeholder.

## Sensitive Files & `.gitignore`

Sensitive files—including `.env` / `.env.*` (except `.env.example`), `*.local`, private keys and certificates (`*.pem`, `*.key`, `*.crt`, `*.p12`, `*.pfx`, `*.jks`), credential/secret files (`secrets.*`, `credentials.*`, `*service-account*.json`, `.npmrc`), and local build/deployment folders (`.next/`, `.vercel/`, `node_modules/`)—are excluded in [`.gitignore`](./.gitignore). Never commit personal API keys, tokens, or private environment files.

## Project Documentation

- [`AGENTS.md`](./AGENTS.md) — Conventions and guardrails for contributors and coding agents.
- [`docs/PROJECT_OVERVIEW.md`](./docs/PROJECT_OVERVIEW.md) — Page map, visual system, and interaction decisions.
- [`docs/CODE_MAP.md`](./docs/CODE_MAP.md) — Exact inventory of implemented routes, components, content modules, and helper functions.
- [`docs/STATUS.md`](./docs/STATUS.md) — Current Phase 1 implementation and build verification status.
