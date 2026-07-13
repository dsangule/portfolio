# Terminal Deep-Tech Site Overhaul

## Objective
Overhaul the public portfolio using the selected style-direction ideas: terminal-first concept from style 2, CSS-3D/deep-tech feel from style 10, and animated lab/vision movement from styles 1 and 3. Add a reusable terminal-like component for code and pipeline snippets across the site.

## Plan
1. Create reusable visual primitives for terminal/code blocks and deep-tech animated panels.
2. Update the homepage hero, About, Projects, Skills, Experience, and Contact sections around a cohesive terminal/deep-tech AI engineering system.
3. Reuse the terminal component multiple times to show relevant code, pipelines, and commands.
4. Extend project detail pages with project-specific terminal snippets.
5. Keep navigation clear and job-facing for full-time AI engineering roles.
6. Run lint, build, graphify update, and browser/screenshot QA.

## Resources/Links
- Homepage: `src/app/page.js`
- Core data: `src/data/projects.js`
- Existing sections: `src/components/*`
- Project detail page: `src/app/projects/[slug]/page.jsx`
- Article index and details: `src/app/articles/*`

## Output/Results
- Added a reusable `CodeTerminal` client component for animated command, pipeline, and output snippets across hero, About, Projects, Skills, Contact, project details, and article pages.
- Added reusable `DeepTechVisuals` primitives for CSS-3D cube motion, signal bars, and vision HUD panels.
- Rebuilt the homepage around a terminal/deep-tech AI engineering visual system with full-time AI engineering positioning.
- Updated project cards and project detail pages with project-specific terminal snippets tied to ML, computer vision, signal processing, AI-product, and systems work.
- Updated article index and article detail pages so case studies match the new portfolio direction.
- Removed the remaining old visual treatment from public routes touched by this task.
- Verified with `npm run lint`, `npm run build`, `/Users/aetheclipse/.local/bin/graphify update .`, in-app browser DOM checks, and Playwright screenshots at desktop and mobile widths.
- Screenshot QA artifacts: `/tmp/portfolio-terminal-home-desktop.png`, `/tmp/portfolio-terminal-home-mobile-wait.png`, `/tmp/portfolio-terminal-project-desktop.png`, `/tmp/portfolio-terminal-project-mobile-wait.png`, `/tmp/portfolio-terminal-articles-mobile-wait.png`, `/tmp/portfolio-terminal-home-320.png`, and `/tmp/portfolio-terminal-articles-320.png`.
