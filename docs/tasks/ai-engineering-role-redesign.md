# AI Engineering Role Redesign

## Objective
Reframe the public portfolio for full-time AI engineering roles, remove the disliked numbered About story, remove the AbstractXan profile button, and make the design feel more focused on applied ML, computer vision, signal processing, and product engineering.

## Plan
1. Remove the AbstractXan profile link from public profile buttons.
2. Replace the numbered About story with a cleaner AI engineering positioning section.
3. Change the hero visual from a generic project signal map to an applied AI systems panel.
4. Rebalance project filters and project copy toward AI/ML, computer vision, signal processing, and full-stack AI product work.
5. Avoid internship language and position Devansh for full-time AI engineering jobs.
6. Run lint, build, browser QA, and graphify update after code changes.

## Resources/Links
- Hero: `src/components/Hero/index.jsx`
- About: `src/components/About/index.jsx`
- Projects: `src/components/Projects/index.jsx`, `src/data/projects.js`
- Metadata: `src/app/layout.js`

## Output/Results
- Removed the AbstractXan profile button by deleting it from `profileLinks`.
- Removed the disliked numbered About story.
- Replaced the About section with a concise AI engineering focus section and compact capability chips.
- Replaced the hero project-signal visual with an applied AI stack panel showing Data → Models → Products.
- Updated hero, metadata, skills, projects, and contact copy to emphasize full-time AI engineering roles.
- Changed the default project filter from Featured to AI Focus and prioritized applied ML, computer vision, signal-processing, and AI-product work.
- Adjusted hero typography after visual QA so the CTA remains visible on a 1280x720 viewport.
- Verified with `npm run lint`, `npm run build`, graphify update, in-app browser DOM checks, and Playwright screenshots.
