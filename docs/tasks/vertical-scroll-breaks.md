# Vertical Scroll Breaks

## Objective
Add clear vertical scroll points across the portfolio pages so sections settle into readable breaks while preserving normal reading inside long content.

## Plan
1. Add shared scroll-snap primitives for page-level vertical breaks with reduced-motion handling.
2. Apply snap points to major sections on the homepage, Projects index, project detail pages, Writing index, and article detail pages.
3. Avoid public copy changes and keep horizontal work scrolling intact.
4. Verify homepage, Projects, project detail, Writing, article detail, lint, build, and graphify update.

## Resources/Links
- `src/app/globals.css`
- `src/components/ScrollNarrative/index.jsx`
- `src/components/Projects/index.jsx`
- `src/app/projects/[slug]/page.jsx`
- `src/app/articles/page.jsx`
- `src/app/articles/[slug]/page.jsx`

## Output/Results
- Added shared `snap-section`, `snap-card`, and `snap-stop` primitives in `src/app/globals.css` with reduced-motion fallback.
- Enabled vertical proximity snapping at the document level so pages settle at marked section/card breaks without trapping long reading content.
- Applied section-level snap points to the homepage intro, map, horizontal work rail, stack, approach, background, and contact sections.
- Applied snap points to `/projects` project rows, project detail hero/content sections, Writing header/article rows, and article detail header/body content.
- Kept public-facing copy unchanged.
- Verified with Browser plugin DOM/console checks and scroll interaction proof on `/` and `/projects`.
- Captured Playwright screenshots for homepage start, homepage Stack anchor, Projects desktop, Projects mobile, and an article detail page.
- Ran `npm run lint`, `npm run build`, route checks for `/`, `/projects`, `/projects/respiratory-signal-detection`, `/articles`, and `/articles/building-pixnity`, plus `/Users/aetheclipse/.local/bin/graphify update .`.
