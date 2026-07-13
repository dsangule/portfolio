# Project Specific Visual Placement

## Objective
Limit generic Signal Bars and Deep Tech Cube visuals to one meaningful use each, and replace generic tracking visuals with project-specific visuals for Hand Gesture Mouse and Eye Controlled Mouse.

## Plan
1. Remove generic Signal Bars, Deep Tech Cube, and tracking HUD usage from homepage, writing pages, and legacy sections.
2. Keep `SignalBars` only on the Respiratory Signal Detection project page.
3. Keep `DeepTechCube` only on the RoboWars project page.
4. Add a hand-tracking visual for Hand Gesture Mouse and an eye/gaze tracking visual for Eye Controlled Mouse.
5. Verify usage with `rg`, then run lint, build, browser QA, and graphify update.

## Resources/Links
- `src/components/DeepTechVisuals/index.jsx`
- `src/components/ScrollNarrative/index.jsx`
- `src/app/projects/[slug]/page.jsx`
- `src/app/articles/`
- `src/components/`

## Output/Results
- Removed generic Signal Bars, Deep Tech Cube, and tracking HUD visuals from homepage, Writing pages, project cards, and legacy content sections.
- Kept `SignalBars` rendered only for the Respiratory Signal Detection project page, where the signal visualization matches the project subject.
- Kept `DeepTechCube` rendered only for the RoboWars project page, where the motion/robotics visual fits the project context.
- Added `HandTrackingVisual` for Hand Gesture Mouse with a hand skeleton, hand/fingertip boxes, and cursor mapping.
- Added `EyeTrackingVisual` for Eye Controlled Mouse with an eye box, gaze line, and cursor target.
- Verified the visual placement with `rg`, `npm run lint`, `npm run build`, Playwright route checks, targeted screenshots, in-app browser checks, and `/Users/aetheclipse/.local/bin/graphify update .`.
