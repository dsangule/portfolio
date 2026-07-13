# Modern Scroll Narrative

## Objective
Modernize the homepage with a vertical-to-horizontal-to-vertical scroll narrative, a section-aware terminal, and subtle 3D mouse parallax.

## Plan
1. Create a dedicated homepage scroll shell that owns section detection, scroll transitions, and the sticky terminal.
2. Add a vertical intro and overview segment before the work section.
3. Build a pinned horizontal work rail that moves left-to-right during vertical scrolling.
4. Resume vertical sections for stack, approach, background, writing, and contact.
5. Make the terminal update its title and typed lines based on the currently visible section.
6. Add lightweight 3D tilt/parallax to the terminal based on pointer position.
7. Verify lint, build, graphify update, desktop/mobile browser QA, and scroll behavior.

## Resources/Links
- `src/app/page.js`
- `src/components/ScrollNarrative/`
- `src/components/CodeTerminal/`
- `src/data/projects.js`

## Output/Results
- Replaced the homepage route with a `ScrollNarrative` shell that moves from a vertical hero into a vertical map, a pinned horizontal project rail, and vertical stack/background/contact sections.
- Added a section-aware floating terminal that changes title, typed script, and looping text as the active section changes.
- Added subtle cursor-driven 3D terminal parallax with reduced-motion handling.
- Reworked the project rail to use actual track width for smooth horizontal movement while the page scrolls vertically.
- Verified hash navigation to `#projects`, mid-rail visibility, terminal context changes, mobile homepage rendering, cursor transform response, and console health with Playwright.
- Ran `npm run lint` and `npm run build`.
- Ran `/Users/aetheclipse/.local/bin/graphify update .`.
