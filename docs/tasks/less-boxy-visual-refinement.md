# Less Boxy Visual Refinement

## Objective
Reduce the overly boxy feel of the portfolio UI while keeping the existing dark terminal/deep-tech direction, project content, and navigation clear.

## Plan
1. Inspect the shared visual primitives and project surfaces that create the hard rectangular feel.
2. Soften global panels, terminals, project cards, buttons, chips, and media frames through subtler borders, better radius, more layered shadows, and less rigid outlines.
3. Add a small amount of visual variation to repeated project cards without making the page crowded or changing public copy.
4. Verify the Projects page, homepage, project detail page, desktop/mobile rendering, lint, build, and graphify update.

## Resources/Links
- `src/app/globals.css`
- `src/components/Navbar/index.jsx`
- `src/components/Projects/`
- `src/components/ScrollNarrative/index.jsx`
- `src/app/projects/[slug]/page.jsx`

## Output/Results
- Softened the shared visual primitives: glass panels, project cards, terminal frames, buttons, nav links, chips, data rows, media frames, and section index controls.
- Reduced the hard rectangular feel on `/projects` by using pill filters/buttons, inset project images, subtler borders, accent rails, softer shadows, and a small desktop card stagger.
- Updated project detail visuals and writing surfaces to use the softened frame system so the visual language is consistent beyond the Projects index.
- Kept public copy unchanged and avoided adding text that describes layout or styling changes.
- Verified with Browser plugin loading/filter interaction on `/projects`, Playwright screenshots for desktop Projects, mobile Projects, Respiratory detail, and Writing, `npm run lint`, `npm run build`, route checks, and `/Users/aetheclipse/.local/bin/graphify update .`.
