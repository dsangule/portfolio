# Project Terminal Loop Text

## Objective
Replace repeated terminal loop phrases on project terminals with project-specific loop text.

## Plan
1. Add project-specific terminal loop phrases to every project in `src/data/projects.js`.
2. Pass project loop phrases into project cards, project detail pages, and the homepage work rail.
3. Give the Projects index terminal its own non-project filter loop so it no longer uses the generic terminal defaults.
4. Verify no project terminal uses the repeated default phrases.
5. Run lint, build, browser checks, screenshots, and graphify update.

## Resources/Links
- `src/data/projects.js`
- `src/components/Projects/Project.jsx`
- `src/components/Projects/index.jsx`
- `src/components/ScrollNarrative/index.jsx`
- `src/app/projects/[slug]/page.jsx`

## Output/Results
- Added `terminalLoopLines` for all 17 projects in `src/data/projects.js`.
- Updated project cards, project detail pages, and the homepage work rail to use project-specific loop lines.
- Updated the Projects index filter terminal so it no longer falls back to the repeated generic loop phrases.
- Verified all 17 projects have loop text: 68 project loop lines, no missing loop arrays, no duplicate loop lines, and no matches for the repeated default phrases called out in the request.
- Verified `/projects` in the in-app browser with no framework overlay or console warnings/errors, and confirmed the Tools filter changes the visible project set.
- Captured Playwright screenshots of `/projects` and `/projects/devnity` showing project-specific loop text.
- Ran `npm run lint`, `npm run build`, and `/Users/aetheclipse/.local/bin/graphify update .`.
