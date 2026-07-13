# Project Terminal Text Update

## Objective
Update the project terminal snippets so each project has distinct terminal text and no project relies on generic reused fallback copy.

## Plan
1. Review project data and terminal rendering paths.
2. Add unique `terminalLines` for every project in `src/data/projects.js`.
3. Make the fallback terminal copy project-specific in case future projects omit explicit lines.
4. Verify terminal line uniqueness, `/projects`, one filtered project view, one detail page, lint, build, and graphify update.

## Resources/Links
- `src/data/projects.js`
- `src/components/Projects/Project.jsx`
- `src/app/projects/[slug]/page.jsx`

## Output/Results
- Added explicit unique `terminalLines` for all 17 projects in `src/data/projects.js`.
- Rewrote existing project snippets so exact terminal text is not reused across project cards and detail pages.
- Removed the generic fallback language from project cards, project detail pages, and the homepage work rail.
- Verified the project data has 17 projects, 70 terminal lines, no missing terminal snippets, and no duplicate terminal line text.
- Verified `/projects` loads in the in-app browser, the Tools filter changes the visible project set, and no browser console warnings/errors were reported.
- Captured Playwright screenshots for `/projects` and `/projects/devnity` after the Browser Playwright role-click path timed out on this local tab.
- Ran `npm run lint`, `npm run build`, and `/Users/aetheclipse/.local/bin/graphify update .`.
