# Deep Tech Visual Variation

## Objective
Make the reusable bar and cube visuals feel less repetitive while keeping the current portfolio content and layout intact.

## Plan
1. Update `SignalBars` with varied signal profiles, layered motion, and less uniform bar timing.
2. Update `DeepTechCube` with non-linear 3D motion, orbit layers, and variant support.
3. Use different visual variants on the homepage so repeated components do not look identical.
4. Verify lint, build, browser rendering, and graphify update.

## Resources/Links
- `src/components/DeepTechVisuals/index.jsx`
- `src/components/ScrollNarrative/index.jsx`
- `docs/tasks.md`
- `docs/CHANGELOG.md`

## Output/Results
- Reworked `SignalBars` from a uniform repeated bar loop into profile-based signal visuals with uneven bar widths, independent timing, animated wave traces, and scan movement.
- Reworked `DeepTechCube` with profile-based motion, eased multi-axis rotation, orbit rings, inner geometry, and drifting nodes.
- Added variant support and used different homepage variants for the hero and contact sections.
- Kept public-facing portfolio copy unchanged.
- Verified homepage and a project detail page with Playwright screenshots and no console warnings or errors.
- Ran `npm run lint`.
- Ran `npm run build`.
- Ran `/Users/aetheclipse/.local/bin/graphify update .`.
