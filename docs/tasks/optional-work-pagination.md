# Optional Work Pagination

## Objective
Make the homepage Selected Work horizontal scroll optional, show only the top four projects there, and add a full Projects page for every project.

## Plan
1. Define a dedicated top-four homepage project list.
2. Update the homepage work rail to use only those four projects.
3. Add pagination controls and direct project jumps so visitors can navigate the work section without relying on scroll.
4. Add a `/projects` page containing all projects with filtering.
5. Keep copy concise and avoid public text that explains layout mechanics.
6. Verify lint, build, browser checks, Playwright interaction checks, and graphify update.

## Resources/Links
- `src/data/projects.js`
- `src/components/ScrollNarrative/index.jsx`
- `src/components/Projects/index.jsx`
- `src/app/projects/`

## Output/Results
- Added a dedicated homepage top-four project list for PixNity, Respiratory Signal Detection, ViDuo, and RoboWars.
- Updated the homepage Selected Work rail to render only those four projects.
- Added sticky pagination controls with previous/next buttons, direct project dots, and an `All projects` link so horizontal scroll is optional.
- Added `/projects` as a full project index with the existing category filters and all 17 project cards.
- Updated the reusable Projects component so it can serve both the homepage and the full project index.
- Verified with `npm run lint`, `npm run build`, browser checks, Playwright desktop/mobile interaction checks, and graphify update.
