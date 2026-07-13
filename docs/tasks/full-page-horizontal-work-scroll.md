# Full Page Horizontal Work Scroll

## Objective
Change the Selected Work scroll segment so the full visible work viewport moves horizontally, instead of only translating the project cards.

## Plan
1. Replace the card-only rail translation with a full horizontal stage inside the pinned work section.
2. Include the work intro, terminal, and each project panel inside the translated stage.
3. Keep existing project copy and public labels focused on the work, without adding layout-explaining website text.
4. Preserve reduced-motion behavior and responsive readability.
5. Verify with lint, build, browser QA, and graphify update.

## Resources/Links
- `src/components/ScrollNarrative/index.jsx`
- `src/components/CodeTerminal/`
- `src/data/projects.js`

## Output/Results
- Replaced the card-only `ProjectRailCard` track with a full-width horizontal stage inside `HorizontalWorkRail`.
- Added a work intro panel and full-viewport project panels so the heading, terminal, project copy, links, and media move together during the pinned work segment.
- Preserved the existing project-focused public copy and avoided adding text that explains the layout change.
- Added a reduced-motion fallback that renders the work section as a vertical static list.
- Verified with `npm run lint`, `npm run build`, in-app browser loading, Playwright desktop/mobile geometry checks, screenshots, and `/Users/aetheclipse/.local/bin/graphify update .`.
