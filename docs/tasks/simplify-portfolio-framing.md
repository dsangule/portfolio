# Simplify Portfolio Framing

## Objective
Refine the current terminal/deep-tech portfolio so it showcases projects and writing without explicit AI engineering role-pitch language. Keep the visual system and technical depth, but reduce wording and make navigation simpler.

## Plan
1. Remove public-facing phrases such as AI Engineering, AI engineer, full-time AI, AI Focus, and engineering roles from source-rendered copy.
2. Rename navigation and sections around Work, Writing, Stack, About, and Contact.
3. Simplify the hero to Devansh Sangule, a short one-line description, and project/writing CTAs.
4. Replace the AI Focus project filter with Featured while preserving technical project categories.
5. Shorten About, Stack, Contact, and Writing copy.
6. Update metadata and neutral terminal snippets while keeping project-specific technical snippets.
7. Run lint, build, graphify update, phrase checks, and browser/responsive QA.

## Resources/Links
- Homepage sections: `src/components/*`
- Project data and snippets: `src/data/projects.js`
- Root metadata: `src/app/layout.js`
- Writing routes: `src/app/articles/*`
- Style directions route: `src/app/style-directions/*`

## Output/Results
- Removed explicit role-pitch wording from public source-rendered copy, including AI Engineering, AI engineer, full-time AI, AI Focus, and engineering roles.
- Simplified the hero to Devansh Sangule, one sentence, View work, Read writing, and neutral terminal lines.
- Renamed navigation to DS, Work, Writing, Stack, About, and Contact.
- Replaced the AI Focus project filter with Featured and kept project-specific categories such as Applied ML, Computer Vision, Research, Product, Systems, Games, and Tools.
- Shortened About, Stack, Contact, and Writing copy while keeping technical detail inside project/blog content.
- Updated metadata to `Devansh Sangule | Projects & Writing`.
- Updated the style-directions route to remove leftover explicit role/hiring language from source-rendered copy.
- Verified phrase removal with `rg` checks across `src/`.
- Confirmed project-specific technical terms remain in project contexts.
- Ran `npm run lint`.
- Ran `npm run build`.
- Ran `/Users/aetheclipse/.local/bin/graphify update .`.
- Checked homepage, Writing, article detail, and project detail routes in the in-app browser.
- Verified project filter interactions with Playwright Chromium fallback after the in-app browser could not translate a deep offscreen filter click.
- Captured responsive screenshots: `/tmp/portfolio-simple-home-desktop.png`, `/tmp/portfolio-simple-home-mobile.png`, `/tmp/portfolio-simple-home-320.png`, `/tmp/portfolio-simple-writing-mobile.png`, `/tmp/portfolio-simple-projects-desktop.png`, and `/tmp/portfolio-simple-project-detail-desktop.png`.
