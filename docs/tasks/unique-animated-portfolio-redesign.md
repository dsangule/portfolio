# Unique Animated Portfolio Redesign

## Objective
Redesign the portfolio so it feels more like Devansh Sangule's work instead of a generic portfolio page, add motion, and include additional public GitHub/itch.io projects that are not currently shown.

## Plan
1. Re-check public GitHub and itch.io project signals for additional projects worth adding.
2. Expand `src/data/projects.js` with more projects and richer visual/category metadata.
3. Redesign the homepage hero and project section around an animated "project lab" concept tied to web apps, ML/data, and games.
4. Add motion and interactive states while keeping layout accessible and responsive.
5. Update project detail pages to support the expanded content model.
6. Run lint/build, verify rendered desktop/mobile views, and refresh graphify.

## Resources/Links
- Existing improvement plan: `docs/projects/portfolio-improvement-plan.md`
- Public GitHub profile: https://github.com/dsangule
- Public itch.io profile: https://dsangule.itch.io

## Output/Results
- Redesigned the homepage into an animated dark "project lab" portfolio instead of a generic static section stack.
- Added an animated hero project constellation/signal map tied to featured projects.
- Expanded the public project catalog with additional GitHub/itch.io projects:
  - Noteker
  - JNU Sayz
  - LTE Signal Acquisition and Demodulation
  - Eye Controlled Mouse
  - Hand Gesture Mouse
  - PandaBot
  - CyBug
  - Helicoptarrr
  - Brackeys 2025 Game Jam
- Added the AbstractXan itch.io link because Detective Moo is hosted there.
- Updated project cards with project-specific accents, generated-style placeholders, scanline motion, and a darker lab visual system.
- Updated About, Skills, Experience/Education, Contact, Articles, and project detail pages to match the dark portfolio system.
- Added `All`, `Tools`, and `Systems` project filters.
- Kept case-study routes generated for every project in `src/data/projects.js`.
- Ran `npm run lint` successfully.
- Ran `npm run build` successfully; build generated 27 routes.
- Verified the redesigned homepage in the in-app browser with no console warnings/errors.
- Verified filter behavior for `All` and `Games` in the in-app browser after navigating to the project lab.
- Captured desktop/mobile homepage screenshots and the Noteker project page screenshot with Playwright CLI.
- Ran `graphify update .`; `GRAPH_REPORT.md` now reports 37 nodes, 22 edges, and 1 detected community.

## Verification Notes
- Browser plugin screenshot capture has been unreliable in this session, so visual screenshots were captured with Playwright CLI.
- Screenshots were saved outside the repository:
  - `/tmp/portfolio-unique-home-final.png`
  - `/tmp/portfolio-unique-mobile-final.png`
  - `/tmp/portfolio-unique-noteker-final.png`
- The dev server is running at `http://localhost:3000`.
