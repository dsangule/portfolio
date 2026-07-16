# Portfolio Refinement Task Consolidation

## Objective

Combine the untracked homepage, Selected Works, Background, Ethos, Experience, and DS-mark task records into one canonical Markdown record while preserving their implementation history and updating repository references.

## Plan

1. Inventory the untracked task records and references to their individual paths.
2. Merge each record into this document in the existing task-index order.
3. Replace separate entries and cross-links in `docs/tasks.md`, `docs/CHANGELOG.md`, and the consolidated record.
4. Remove the superseded individual task files and verify that no stale references remain.

## Resources/Links

- `docs/tasks.md`
- `docs/CHANGELOG.md`
- `docs/PLAN.md`
- Homepage and brand-mark source files referenced by the consolidated records below.

## Output/Results

- Consolidated all 13 previously untracked task records into this file.
- Preserved each task's objective, plan, resources, implementation results, and verification notes.
- Updated task tracking and changelog references to use this canonical record.
- Removed the superseded individual task files after confirming their contents were retained.
- Final validation confirmed 13 consolidated records, no stale individual-task references, and a clean `git diff --check`.

## Consolidated Task Records

### Future Portfolio TODO

#### Objective

Implement the requested future portfolio improvements across the homepage, project catalog, metadata, and shared site chrome.

#### Plan

1. Review the current homepage, shared layout, project data, and available local resume/documentation context.
2. Update site identity, selected projects, project visibility, background presentation, capabilities, social links, footer, and the Selected Works end card.
3. Run lint, production build, route/content checks, and graphify update; record any environment limitations.

#### Resources/Links

- `docs/tasks.md`
- `docs/PLAN.md`
- `src/app/projects/page.jsx`
- Master resume referenced by the existing portfolio content documentation.

#### Output/Results

Implemented the portfolio TODOs:

- Updated the root title to `Devansh Sangule Portfolio` and replaced the default favicon with a custom SVG mark.
- Replaced the circular navigation/footer `DS` marks with a typography-led brand mark.
- Increased the hero availability text and chapter-rail sizing, and tightened the Selected Works scroll cadence for large screens.
- Set Selected Works to PixNity, Respiratory Signal Detection, First Responders Alliance, Plant Disease Classification, RoboWars, and Veil of the Ancients.
- Removed ViDuo, Noteker, CyBug, DevNity, and Brackeys 2025 Game Jam from the project catalog and related active-site references.
- Kept Experience on the timeline while presenting Education and the November 2025 research presentation as separate cards.
- Reworked Capabilities into scannable resume-backed cards and removed Meilisearch from displayed skills.
- Added GitHub, LinkedIn, and itch.io icons beside visible profile links and removed New Delhi from the footer.
- Added a final horizontal-scroll card linking to the complete project index.

Follow-up formatting adjustment completed: restored the previous vertical, divider-based Capabilities layout while keeping the updated content and skill set.

Verification completed with `git diff --check`, `npm run lint`, `npm run build`, active-source content checks, and `/Users/aetheclipse/.local/bin/graphify update .`.

#### Future TODO items

1. Change the head title to “Devansh Sangule Portfolio” or another simple portfolio title.
2. Replace the default Next.js favicon.
3. Replace the circular “DS” mark beside Devansh’s name in the navigation and footer with a distinctive “DS” brand mark in a unique font, without the circle enclosure.
4. Slightly increase the font size of “Available for AI Engineer and SDE opportunities” and the left bar.
5. Reduce excessive spacing between Selected Works items, especially on large-resolution monitors.
6. Feature these projects in Selected Works: PixNity, Respiratory Signal Detection, First Responders Alliance, Plant Disease Classification, RoboWars, and Veil of the Ancients.
7. Remove these projects from the website completely: ViDuo, Noteker, CyBug, DevNity, and Brackeys 2025 Game Jam.
8. Simplify the Background section by keeping Experience on the timeline and presenting Education and the November 2025 research presentation separately.
9. Rework the Capabilities section: explain or replace “One toolkit, five problem statements,” make the capability items easier to identify at a glance, remove Meilisearch from the displayed skills, and use the master resume to confirm the desired skill set.
10. Add GitHub, LinkedIn, and itch.io icons beside their text links, matching the site’s visual design.
11. Remove “New Delhi” from the footer.
12. Add an end card to the Selected Works horizontal scroll, using the same format as the project cards, that links to all works.

### Selected Works, Background, Capabilities, Brand, and Projects Fixes

#### Objective

Fix the Selected Works scroll behavior, align Education and research presentation cards with the site’s visual system, restore game-development capability coverage, refine the DS mark, and diagnose/fix the broken `/projects` route.

#### Plan

1. Reproduce the `/projects` failure and inspect current route/component output.
2. Adjust Selected Works, Background, Capabilities, and brand-mark presentation without changing unrelated site copy.
3. Fix any discovered project-route issue and verify lint, build, route health, content presence, and graphify output.

#### Resources/Links

- `src/components/home/Home.jsx`
- `src/components/site/BrandMark.jsx`
- `src/components/Projects/ProjectsExplorer.jsx`
- `src/app/projects/page.jsx`
- `src/data/projects.js`
- Consolidated refinement history in this file.

#### Output/Results

Implemented the follow-up fixes:

- Made the Selected Works track use its content width so all six project panels and the end card advance horizontally before the section releases.
- Restyled Education and the research presentation as rounded site panels with the same border, surface, accent-label, and divider language used elsewhere.
- Restored a dedicated Systems & game development capability with Unity, Photon PUN, Godot, GDScript, C#, and C/C++ coverage.
- Refined the DS mark to use a sharper Georgia/Times-style italic serif and the same foreground opacity for both letters.
- Removed the Turbopack flag from the development script after reproducing the route-runtime binding mismatch; `/projects` remains statically generated in production.

Verification completed with `git diff --check`, `npm run lint`, `npm run build`, generated-route/content checks, and `/Users/aetheclipse/.local/bin/graphify update .`.

The in-app browser was unavailable in this environment, and local server binding is restricted, so interactive browser inspection could not be completed here. The `/projects` route was confirmed to compile and prerender successfully after removing the Turbopack development flag.

#### Follow-up Results

- Removed Plant Disease Classification and Veil of the Ancients from Selected Works while retaining both on the full `/projects` index.
- Replaced the All Works end-card project list with a single large index treatment and link; individual works remain on `/projects` only.
- Replaced the Education and research presentation cards with flat divider-based editorial rows.
- Replaced the DS text mark with angular SVG letterforms built only from straight segments.
- Made Selected Works content width, gaps, and typography responsive with viewport-aware sizing and a large-screen width cap.

Final verification passed with lint, build, generated homepage/content checks, and graphify refresh.

### Homepage Scale, Ethos, Experience, and Brand Refinement

#### Objective

Restore a compact Selected Works presentation for the current viewport while scaling it smoothly on larger screens, coordinate Ethos highlighting with scroll progress, make Experience details expandable, correct the Education copy, and replace the DS mark with a clearer angular symbol.

#### Plan

1. Inspect the current homepage scale, Ethos scroll timing, Experience data/rendering, and DS mark.
2. Implement responsive sizing, synchronized scroll behavior, expandable experience rows, corrected degree copy, and a readable no-curve DS mark.
3. Run lint, production build, content checks, and graphify refresh; document any environment limitation.

#### Resources/Links

- `src/components/home/Home.jsx`
- `src/components/site/BrandMark.jsx`
- `src/data/projects.js`
- `src/app/globals.css`

#### Output/Results

Implemented the requested homepage refinements:

- Restored the earlier compact Selected Works baseline on the current viewport, with smaller mobile panels and typography plus 2xl-only scaling for larger screens.
- Reduced the All Works `ALL` treatment to the same responsive type scale as project titles.
- Added quiet hold zones before and after Ethos word highlighting so the text remains still while the section enters and exits its highlight phase.
- Added truncated Experience details with `Read more` and `Show less` controls.
- Replaced the Education detail with a direct B.Tech in Electronics & Communication Engineering statement.
- Rebuilt the DS mark as clearly separated straight-segment angular letterforms with no curved path commands.

Verification passed with `git diff --check`, `npm run lint`, `npm run build`, generated homepage/content checks, and `/Users/aetheclipse/.local/bin/graphify update .`.

### Experience Read-more Truncation

#### Objective

Make collapsed Experience details occupy exactly three readable lines and truncate at a natural word boundary instead of cutting text by character count.

#### Plan

1. Replace the manual character preview in `TimelineRow` with the existing three-line CSS clamp utility.
2. Preserve full expansion and `Show less` behavior.
3. Verify lint, production build, and generated homepage content.

#### Resources/Links

- `src/components/home/Home.jsx`
- Consolidated refinement history in this file.

#### Output/Results

Replaced manual character truncation with `line-clamp-3`, preserving the full detail and `Read more`/`Show less` controls. Collapsed Experience entries now end with a natural three-line CSS ellipsis rather than cutting through a word.

Verification passed with `git diff --check`, `npm run lint`, and `npm run build`.

### Homepage Background and Mark Refinement

#### Objective

Refine the homepage presentation after the Experience truncation pass: show `Read more` only when a detail actually exceeds three lines, make the DS mark a compact pointy 1:1 symbol, reduce Selected Works scale, simplify the all-works graphic, clarify the Ethos copy, and give the Background groups more breathing room.

#### Plan

1. Inspect the current homepage components, shared brand mark, and background data.
2. Implement measured Experience overflow, responsive Selected Works sizing, a compact graphical project-index card, clearer Ethos copy, and a less crowded Background layout.
3. Run lint, production build, source checks, and graphify refresh; record the results.

#### Resources/Links

- `src/components/home/Home.jsx`
- `src/components/site/BrandMark.jsx`
- `src/data/projects.js`
- Consolidated refinement history in this file.

#### Output/Results

Implemented the requested homepage refinements:

- Measured Experience details against the available width and only render `Read more` when the collapsed copy exceeds three lines; the full detail still expands and collapses cleanly.
- Rebuilt the DS mark inside a compact 1:1 SVG viewBox with sharper, separated straight-segment D and S letterforms.
- Reduced Selected Works typography, media width, spacing, and panel pacing for the current viewport while retaining larger-screen scaling.
- Replaced the large `ALL` card label with a simple project-index grid graphic.
- Rewrote Ethos around a clear first-time visitor message about turning real problems into useful software.
- Reworked Education, research presentation, and courses into spaced divider rows; the research date now stays with its entry and has no divider before the description.
- Removed the duplicate Education detail so the section simply presents the B.Tech, university, and dates.

Verification passed with `git diff --check`, `npm run lint`, and `npm run build`.

### DS, Ethos, and Selected Works Header Refinement

#### Objective

Add sharper acute angles to the DS mark, replace the wordy Ethos statement with a concise version, and align the Selected Works section header with the horizontal position used by the other homepage section headers.

#### Plan

1. Update the angular DS SVG paths and concise Ethos copy.
2. Move the Selected Works header into the shared centered content rail.
3. Run lint, production build, diff checks, and graphify refresh; record the results.

#### Resources/Links

- `src/components/site/BrandMark.jsx`
- `src/components/home/Home.jsx`
- Consolidated refinement history in this file.

#### Output/Results

Implemented the requested polish:

- Added sharper acute vertices to the compact 1:1 DS mark while keeping the D and S clearly separated.
- Replaced the wordy Ethos sentence with `Start with the problem. Test what matters. Ship something useful.`
- Moved the Selected Works header into the same centered `max-w-6xl` rail used by the other homepage section headers.

Verification passed with `git diff --check`, `npm run lint`, and `npm run build`.

### Ethos, Selected Work Centering, and DS Lightning Mark

#### Objective

Restore the original Ethos intent in clearer language, vertically center the Selected Works panels, align its header with the other homepage section rails, and make the DS mark read as a triangular D with a lightning-shaped S.

#### Plan

1. Rewrite Ethos around the original prototype, measurement, and inspectable-shipping message.
2. Center the horizontal work track and make the Selected Works header use an explicit shared frame.
3. Redesign the DS SVG paths, then run lint, production build, diff checks, and graphify refresh.

#### Resources/Links

- `src/components/home/Home.jsx`
- `src/components/site/BrandMark.jsx`
- Consolidated refinement history in this file.

#### Output/Results

Implemented the requested refinements:

- Restored the original Ethos intent with clearer language about prototyping quickly, measuring what matters, and shipping inspectable work across research tools, web products, and games.
- Added an explicit shared content frame for the Selected Works header and vertically centered the horizontal work track in the viewport.
- Redesigned the 1:1 DS mark as a triangular D and a sharp lightning-like S that remains legible as an S.

Verification passed with `git diff --check`, `npm run lint`, and `npm run build`.

### Ethos Accuracy Correction

#### Objective

Remove the inaccurate implication that the portfolio has shipped a research tool while preserving the Ethos message about rapid prototyping, evidence-based iteration, and inspectable software.

#### Plan

1. Replace the research-tool example in the Ethos copy with an accurate description of the portfolio work.
2. Run diff checks, lint, production build, and graphify refresh; record the result.

#### Resources/Links

- `src/components/home/Home.jsx`
- Consolidated refinement history in this file.

#### Output/Results

Removed the research-tool claim from Ethos and replaced it with an accurate reference to applied ML, web products, and games.

Verification passed with `git diff --check`, `npm run lint`, and `npm run build`.

### DS Geometry Correction

#### Objective

Replace the ambiguous DS mark with a strict 1:1 geometric symbol: a three-vertex triangular D and a four-turn lightning-style S that is still clearly readable as DS.

#### Plan

1. Replace the current D and S SVG paths with the requested geometric construction.
2. Run diff checks, lint, production build, and graphify refresh; record the result.

#### Resources/Links

- `src/components/site/BrandMark.jsx`
- Consolidated refinement history in this file.

#### Output/Results

Replaced the ambiguous DS mark with a 1:1 geometric symbol: the D is a closed three-vertex triangle and the S is a sharp four-turn lightning path that remains legible as S.

Verification passed with `git diff --check`, `npm run lint`, and `npm run build`.

### Selected Work Tail Hold and DS Simplification

#### Objective

Briefly hold the All Works panel after it reaches the viewport, distribute its graphic across the card, and replace the ambiguous S with exactly four points connected by straight lines while preserving the existing triangular D.

#### Plan

1. Add a short final hold to the horizontal Selected Works scroll mapping.
2. Rebuild the All Works card graphic as a full-width, evenly distributed index grid.
3. Replace the S path with a four-point straight-line lightning form, then run diff checks, lint, production build, and graphify refresh.

#### Resources/Links

- `src/components/home/Home.jsx`
- `src/components/site/BrandMark.jsx`
- Consolidated refinement history in this file.

#### Output/Results

Implemented the requested refinements:

- Added a short tail hold after the All Works panel reaches its final horizontal position; the progress indicator also completes before the hold begins.
- Rebuilt the All Works graphic as a full-width two-row project index so it is distributed across the card instead of concentrated in one corner.
- Replaced the S with a four-point straight-line lightning form while preserving the existing triangular D.

Verification passed with `git diff --check`, `npm run lint`, and `npm run build`.

### Selected Work Card and S Refinement

#### Objective

Make the four-point DS S read as an S rather than a 5, double the All Works tail hold, and completely replace the current All Works tile graphic with a full-card project map.

#### Plan

1. Reorient the four-point S path for a clearer S-like lightning form.
2. Double the final Selected Works hold interval.
3. Replace the All Works tile grid with a full-width connected rail-and-node graphic, then run diff checks, lint, production build, and graphify refresh.

#### Resources/Links

- `src/components/home/Home.jsx`
- `src/components/site/BrandMark.jsx`
- Consolidated refinement history in this file.

#### Output/Results

Implemented the requested refinement:

- Reoriented the four-point S path so its top and bottom strokes share the same side and the zigzag reads more like an S than a 5.
- Doubled the final All Works hold from `0.3` to `0.6` panel units.
- Completely replaced the tile grid with a full-card SVG project map containing three rails, a connected route, and evenly distributed square nodes.

Verification passed with `git diff --check`, `npm run lint`, and `npm run build`.

### DS S Visual Correction

#### Objective

Correct the rendered S after visual inspection: replace the 4-point zigzag that reads like a 2 with the smallest straight-line angular construction that visibly reads as S.

#### Plan

1. Inspect the current mark rendering and compare angular S constructions.
2. Use four sharp interior bends with straight-line endpoints so the S remains recognizable without curves.
3. Run diff checks, lint, production build, and graphify refresh; record the result.

#### Resources/Links

- `src/components/site/BrandMark.jsx`
- Consolidated refinement history in this file.

#### Output/Results

Rendered and inspected the prior mark, confirmed the S read as a 2, and replaced it with a straight-line serpentine S using four sharp internal bends. The D and 1:1 viewBox remain unchanged.

Verification passed with `git diff --check`, `npm run lint`, and `npm run build`.

### DS Test Page Exploration

#### Objective

Create a temporary `/test` page containing 50 DS logo directions. Every direction must reuse the current three-vertex triangular D and use an S made from exactly four points connected by straight lines.

#### Plan

1. Add a temporary responsive exploration page with 50 labeled SVG variants.
2. Keep the current D path fixed and generate S variations from four-point polylines with distinct geometric and stroke treatments.
3. Verify the exploration, select a direction, and remove the temporary page after finalizing the mark.

#### Resources/Links

- `src/app/test/page.jsx`
- `src/components/site/BrandMark.jsx`
- Consolidated refinement history in this file.

#### Output/Results

Added and reviewed a temporary `/test` exploration page with 50 DS directions generated from 10 four-point S geometries and 5 stroke treatments. Option 38 was selected: the current `M2 2L10 12L2 22Z` D path plus the `21,2 14,8 21,14 13,22` accent S.

Removed the temporary `/test` route after selection and applied option 38 to the shared DS mark and favicon.

Verification passed with `git diff --check`, `npm run lint`, and `npm run build`.
