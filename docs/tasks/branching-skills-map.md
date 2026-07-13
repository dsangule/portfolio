# Branching Skills Map

## Objective
Redesign the Stack section into a one-page skills view with "Skills" in the center and branches showing the technologies, tools, and practices used across projects.

## Plan
1. Replace the current skill-card grid with a radial desktop skills map.
2. Keep a readable mobile layout that preserves the branching idea without horizontal overflow.
3. Use stacks already present in `src/data/projects.js` plus recurring project capabilities from the portfolio copy.
4. Preserve the current terminal/deep-tech visual system and avoid adding role-pitch language.
5. Run lint, build, graphify update, and browser/responsive QA.

## Resources/Links
- Skills section: `src/components/Skills/index.jsx`
- Project stack data: `src/data/projects.js`
- Homepage route: `src/app/page.js`

## Output/Results
- Replaced the previous Stack card grid with a one-page branching skills map centered on "Skills".
- Added seven branches: Web + Product, Backend + Data, Models + Signals, Vision + Input, Systems + Tools, Games + Worlds, and Project Habits.
- Included project-used technologies from `src/data/projects.js` plus recurring project practices such as feature extraction, class balancing, Bayesian tuning, geolocation, local-first apps, recommendations, multiplayer networking, and rapid shipping.
- Added a desktop radial graph with animated branch lines and a mobile branch-list version with no horizontal overflow.
- Fixed desktop branch positioning by separating absolute layout transforms from motion transforms.
- Ran `npm run lint`.
- Ran `npm run build`.
- Ran `/Users/aetheclipse/.local/bin/graphify update .`.
- Checked the new section in the in-app browser DOM at `/#skills`.
- Captured responsive screenshots with Playwright fallback: `/tmp/portfolio-skills-map-desktop-final.png`, `/tmp/portfolio-skills-map-mobile-final.png`, and `/tmp/portfolio-skills-map-320-final.png`.
- Verified scroll width equals viewport width at 1440px, 390px, and 320px.
