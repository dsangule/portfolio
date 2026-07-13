# Homepage Readability Flow

## Objective
Make the homepage easier to follow by aligning the section order with the navigation and adding clear numbered section cues.

## Plan
1. Reorder homepage sections to match the public navigation flow: Work, Skills, About, Background, Contact.
2. Add concise section markers so visitors can scan the intended reading order.
3. Add a compact hero flow row linking to the main sections without adding long explanatory copy.
4. Keep the existing terminal/deep-tech visual system.
5. Run lint, build, graphify update, and browser/responsive QA.

## Resources/Links
- Homepage route: `src/app/page.js`
- Hero: `src/components/Hero/index.jsx`
- Homepage sections: `src/components/*`

## Output/Results
- Reordered the homepage to read as Hero, Work, Stack, About, Background, and Contact.
- Updated the hero with a compact `Page flow` link group that mirrors the visible section numbering.
- Added/kept section markers for `01 / Work`, `02 / Stack`, `03 / About`, `04 / Background`, and `05 / Contact`.
- Adjusted the hero flow control so labels wrap cleanly at desktop, 390px, and 320px widths.
- Verified with `npm run lint`, `npm run build`, browser DOM/interaction checks, Playwright responsive screenshots, and graphify update.
