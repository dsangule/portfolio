# Remove Persistent Core

## Objective
Remove the homepage persistent core visual and its related section socket markers from the public portfolio UI.

## Plan
1. Remove the fixed `ContinuityCore` render path from the homepage narrative.
2. Remove the related `SectionSocket` markers and section-core state data.
3. Delete unused CSS for the persistent core and sockets.
4. Verify the homepage renders without the core, with no console warnings/errors, then run lint, build, route checks, and graphify update.

## Resources/Links
- `src/components/ScrollNarrative/index.jsx`
- `src/app/globals.css`

## Output/Results
- Removed the `sectionCoreStates`, `SectionSocket`, and `ContinuityCore` homepage code paths.
- Removed all `SectionSocket` render calls from homepage sections.
- Deleted the related `.continuity-core-*` and `.section-socket` global CSS.
- Confirmed `rg` finds no remaining persistent-core or section-socket source/CSS references.
- Verified the homepage and `#projects` in the in-app browser: no `.continuity-core-shell`, no `.section-socket`, no `data-testid="continuity-core"`, meaningful content present, and no console warnings/errors.
- Captured desktop and mobile Playwright screenshots of the homepage after removal.
- Verified `/`, `/projects`, `/articles`, and `/projects/pixnity` return HTTP 200.
- Ran `npm run lint`.
- Ran `npm run build`.
- Ran `/Users/aetheclipse/.local/bin/graphify update .`.
