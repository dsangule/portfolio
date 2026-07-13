# Selected Work Flow Simplification

## Objective
Replace the homepage Selected Work horizontal rail with a smoother vertical section that keeps the top four projects visible without interrupting normal page scrolling.

## Plan
1. Remove the pinned horizontal scroll behavior and pagination controls from the homepage work section.
2. Keep the top four selected projects and the full projects-page link.
3. Rebuild Selected Work as a vertical feature section with one larger project and three compact project cards.
4. Keep section-aware terminal/core behavior and avoid adding public copy about layout mechanics.
5. Verify homepage desktop/mobile rendering, navigation to the project index, lint, build, routes, and graphify update.

## Resources/Links
- `src/components/ScrollNarrative/index.jsx`
- `src/app/globals.css`
- `src/data/projects.js`

## Output/Results
- Removed the pinned horizontal Selected Work rail, scroll-distance calculations, and pagination controls.
- Rebuilt the homepage work area as a normal vertical section with a section header, project terminal, one featured project card, and three compact project cards.
- Kept the top four homepage projects: PixNity, Respiratory Signal Detection, ViDuo, and RoboWars.
- Kept the `Project index` link and verified it navigates to `/projects`.
- Added eager loading for the featured project image so the visible PixNity preview renders reliably when opening `#projects` directly.
- Ran `npm run lint`.
- Ran `npm run build`.
- Verified `/`, `/projects`, `/articles`, and `/projects/pixnity` return HTTP 200.
- Verified the work section in the in-app browser with no console warnings/errors and no pagination buttons.
- Captured desktop and mobile screenshots of `#projects`.
- Ran `/Users/aetheclipse/.local/bin/graphify update .`.
