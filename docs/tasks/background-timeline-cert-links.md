# Background timeline + certification link updates

## Objective
Align the Background section timeline so work and education appear on parallel lanes, place the B.Tech and research entries in chronological overlap context, and make certifications list support linked items.

## Plan
1. Normalize timeline entries from `experiences` and `education` with start/end years and source type.
2. Introduce a desktop lane-based timeline layout and keep the existing single-column mobile timeline.
3. Wire certification badges to render as external links when a `link` is present, with a non-linked fallback style otherwise.
4. Update side-rail spacing to increase breathing room on laptop-sized layouts.
5. Record all touched files in docs and changelog.

## Resources/Links
- `src/components/home/Home.jsx`
- `src/data/projects.js`
- `docs/CHANGELOG.md`
- `/Users/aetheclipse/Documents/Resume_Application_Hub/Resume/Devansh Master Resume.pdf`

## Output/Results
- Updated background timeline construction to compute and sort by parsed year ranges.
- Added a split-lane visual for overlapping work/education entries on desktop screens.
- Added optional linked rendering for certifications (link-first when `link` exists in data).
- Shifted the fixed chapter rail outward for better spacing on narrower laptop viewports.
- Mapped all seven certification entries from the resume annotations and filled `link` fields for each item in `src/data/projects.js` so course badges are clickable.
