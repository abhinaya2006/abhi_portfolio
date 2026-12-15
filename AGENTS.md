# AGENTS.md

Guidance for coding agents and contributors working in this repository.

## Core Architecture Rules

1. **Single Reusable Project Template**:
   - All five project detail pages are served through `src/app/projects/[slug]/page.tsx` using `ProjectCaseStudyTemplate` (`src/components/projects/ProjectCaseStudyTemplate.tsx`).
   - Do not duplicate page layouts per project; extend `ProjectShowcase` in `src/content/types.ts` and route specialized modules inside `ProjectCaseStudyTemplate`.

2. **Content-Driven Editing**:
   - Keep copy, project metadata, preview panels, sample telemetry, asset paths, and external links inside `src/content/` (`site.ts`, `projects.ts`, `lab.ts`, `experience.ts`).
   - Avoid hardcoding project strings inside React components.

3. **Intentional Placeholders & Hidden Optional Buttons**:
   - Never render broken `<img>` tags or dead `#` buttons.
   - Use `AssetFrame` (`src/components/shared/AssetFrame.tsx`) so missing screenshots (`asset.src === ""`) render `IllustratedCover` with an explicit placeholder stamp.
   - Use `OptionalLinkButtons` (`src/components/shared/OptionalLinkButtons.tsx`) and `getValidLinks` (`src/lib/links.ts`) so optional buttons remain hidden until non-empty URLs are supplied.
   - Clearly badge any sample metrics, sample transcripts, or concept previews as sample data or concept previews.

4. **Interaction Constraints**:
   - **Project Navigation**: Use a grid (`SelectedWorkSection` shows all 3 cards on desktop, stacked on mobile; `ProjectCaseStudyTemplate` bottom navigation uses a grid).
   - **Cognitive Cross-Pollination Walkthrough**: Maintain the ordered 3-step reading sequence (`AnalogyWalkthrough`).
   - **Morrow & Mint Carousel**: Keep exactly one manual carousel on `/projects/morrow-and-mint` (`MorrowCarouselSection`) for Café spending and Town ledger concept previews with labeled Previous/Next buttons, visible position indicator, and keyboard support (`ArrowLeft`, `ArrowRight`, `Home`, `End`). **Never enable autoplay.**

5. **Documentation Hygiene**:
   - Whenever routes, components, content schemas, or build states change, update `docs/CODE_MAP.md`, `docs/PROJECT_OVERVIEW.md`, and `docs/STATUS.md` to match what is actually implemented.

## Commands

```bash
npm run dev        # Local development server
npm run typecheck  # TypeScript strict check (tsc --noEmit)
npm run lint       # ESLint via Next.js config
npm run build      # Production build verification
```
