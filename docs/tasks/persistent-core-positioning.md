# Persistent Core Positioning

## Objective
Update the persistent homepage core so its resting position changes by section and does not cover content when each section is settled.

## Plan
1. Move the persistent core with section-specific viewport positions instead of keeping it in one fixed spot.
2. Keep motion during section transitions, but make resting positions sit in safe gutters or low-density corners.
3. Align section socket markers with the same section state where practical.
4. Verify desktop and mobile homepage states, lint, build, route health, and graphify update.

## Resources/Links
- `src/components/ScrollNarrative/index.jsx`
- `src/app/globals.css`

## Output/Results
- Added section-specific desktop and mobile resting positions for the persistent core.
- Changed active-section tracking to use the viewport midpoint so the tall pinned work rail gets its own resting state instead of inheriting the previous section.
- Aligned section socket markers with the same viewport targets while accounting for the centered `max-w-7xl` homepage wrappers.
- Moved non-hero mobile resting targets into section top padding so the core does not cover section labels, headings, cards, or buttons at rest.
- Verified with Playwright screenshots for desktop work, stack, contact, and mobile work, stack, contact states.
- Ran `npm run lint`.
- Ran `npm run build`.
- Ran `/Users/aetheclipse/.local/bin/graphify update .`.
