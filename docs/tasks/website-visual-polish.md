# Website Visual Polish

## Objective
Beautify the portfolio website within the current terminal/deep-tech direction, improving visual hierarchy, motion, spacing, and surface quality without adding public copy that describes layout or formatting changes.

## Plan
1. Review the homepage and Projects page surfaces that define the current visual system.
2. Improve shared CSS tokens, backgrounds, cards, buttons, terminal surfaces, project panels, and scroll-section visual rhythm.
3. Keep the existing content structure, navigation, project ordering, and terminal concept intact.
4. Verify homepage, Projects page, a project detail page, desktop/mobile rendering, lint, build, and graphify update.

## Resources/Links
- `src/app/globals.css`
- `src/components/ScrollNarrative/index.jsx`
- `src/components/CodeTerminal/index.jsx`
- `src/components/Projects/`
- `src/app/projects/`

## Output/Results
- Added shared visual polish tokens and reusable treatments for glass panels, cards, buttons, nav links, tech chips, terminal frames, media frames, section rules, and ambient line motion.
- Refined the homepage scroll narrative, project cards, full Projects index, project detail pages, reusable terminal, and navbar to use the updated visual system without adding layout-describing public copy.
- Updated the reusable terminal fallback loop so generic repeated phrases do not dominate project surfaces.
- Fixed the mobile navbar so links stay on one line with internal horizontal overflow instead of wrapping the first viewport.
- Verified with `npm run lint`, `npm run build`, Node route checks for `/`, `/projects`, `/projects/devnity`, and `/articles`, Playwright screenshots for desktop/mobile/project pages, and `/Users/aetheclipse/.local/bin/graphify update .`.
- Browser plugin QA was attempted first, but the local tab navigation timed out on `Page.navigate`; Playwright CLI was used as the fallback visual verification path.
