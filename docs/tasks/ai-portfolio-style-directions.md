# AI Portfolio Style Directions

## Objective
Create a comparison board with 10 different visual style directions for the AI engineering portfolio and capture screenshots so the strongest direction can be selected before changing the main homepage.

## Plan
1. Add a dedicated `/style-directions` route that does not replace the current homepage.
2. Design 10 distinct AI-engineering portfolio style previews using the current positioning and project evidence.
3. Keep each preview scannable as a screenshot-like first viewport.
4. Recommend the strongest styles for full-time AI engineering roles.
5. Capture screenshots of the comparison board and individual style previews.
6. Run lint/build and browser checks.

## Resources/Links
- Style board route: `src/app/style-directions/page.jsx`
- Current AI positioning: `src/components/Hero/index.jsx`, `src/data/projects.js`

## Output/Results
- Added `/style-directions` with 10 screenshot-ready AI engineering portfolio style directions:
  - Research Lab
  - Model Console
  - Vision System
  - Clean Hiring
  - Systems Graph
  - Paper to Product
  - Neural Studio
  - Data Product
  - Minimal AI
  - Deep Tech
- Captured a full overview screenshot at `/tmp/portfolio-style-directions/overview.png`.
- Captured individual screenshots for all 10 directions under `/tmp/portfolio-style-directions/`.
- Recommended shortlist: Research Lab, Vision System, and Clean Hiring.
- Added scroll margin to style cards so direct hash links and screenshots land cleanly.
- Verified with `npm run lint`, `npm run build`, graphify update, and in-app browser DOM checks.
- Rebuilt the page after feedback because the first set varied mostly by palette while keeping the same layout.
- Converted `/style-directions` into a full-screen scroll-snap gallery with distinct direction-specific typography, button styles, motion.dev animations, HUD/terminal/dashboard/document layouts, and a CSS-3D deep-tech visual.
- Captured updated individual screenshots under `/tmp/portfolio-style-directions-v2/`.
- Updated recommendation after the stronger direction pass:
  - Research Lab for AI/ML research engineering.
  - Vision System for computer-vision-heavy roles.
  - Model Console for applied ML platform/backend roles.
  - Clean Hiring as the safest recruiter-readable option.
