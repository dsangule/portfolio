# Changelog

## 2026-07-16

### Changed
- Consolidated the 13 untracked homepage, Selected Works, Background, Ethos, Experience, and DS-mark task records into `docs/tasks/portfolio-refinement-consolidation.md`, then updated task tracking and related references to use the canonical record.

## 2026-07-15

### Changed
- Fixed the Selected Works track width so all requested project panels and the end card remain in the horizontal sequence.
- Restyled Education and the November 2025 research presentation as rounded, site-consistent panels.
- Restored explicit game-development coverage in Capabilities with Unity, Photon PUN, Godot, GDScript, C#, and C/C++.
- Refined the DS brand mark with a sharper serif treatment and consistent foreground opacity.
- Removed the Turbopack flag from the development script after diagnosing a route-runtime binding mismatch affecting `/projects`.
- Removed Plant Disease Classification and Veil of the Ancients from Selected Works while keeping them on the full Projects index.
- Simplified the Selected Works end card so it links to the project index without listing every work on the homepage.
- Replaced the Background education/research cards with flat divider-based presentation rows.
- Rebuilt the DS mark as a straight-segment angular SVG and made Selected Works sizing responsive to viewport dimensions.
- Restored the earlier compact Selected Works scale for the current viewport, reduced mobile panel height/type, and limited larger scaling to wide screens.
- Added hold zones around Ethos highlighting so the word reveal has a stable lead-in and tail before the section releases.
- Added `Read more`/`Show less` controls to the Experience timeline details and simplified the Education degree copy.
- Rebuilt the DS mark with separated angular D/S stroke paths containing no curves.
- Replaced character-count Experience truncation with a three-line CSS clamp so collapsed details end at natural word boundaries.
- Made Experience read-more controls depend on measured three-line overflow instead of a character threshold.
- Reduced Selected Works scale and panel pacing, replaced the large ALL card label with a project-index grid, and clarified the Ethos copy.
- Rebuilt the DS mark as a compact 1:1 angular symbol and reflowed Background education, research, and certification content into spacious divider rows.
- Added acute vertices to the DS mark, shortened Ethos to a three-beat statement, and aligned the Selected Works header with the shared homepage content rail.
- Restored Ethos's original prototype/measure/ship message in clearer language, centered the Selected Works track and header, and reshaped the DS mark into a triangular D with a lightning-like S.
- Corrected Ethos to remove the inaccurate implication that a research tool had been shipped.
- Replaced the ambiguous DS mark with a strict three-vertex triangular D and four-turn lightning-style S in the 1:1 SVG viewBox.
- Added a short final hold to Selected Works, spread the All Works project graphic across its card, and simplified the S to four connected straight-line points.
- Doubled the Selected Works final hold, replaced the All Works tile graphic with a full-card SVG project map, and reoriented the four-point S to read more clearly as S.
- Inspected the rendered DS mark and replaced the 2-like S with a clearer straight-line serpentine S using four sharp internal bends.
- Added temporary `/test` direction board with 50 DS variants using the fixed triangular D and four-point straight-line S polylines.
- Applied DS direction 38 to the shared brand mark and favicon, then removed the temporary `/test` exploration route.
- Implemented the Future Portfolio TODO pass across the active homepage, project catalog, metadata, shared brand mark, social links, and footer.
- Replaced the default favicon with a custom SVG identity mark and simplified the root page title to `Devansh Sangule Portfolio`.
- Updated Selected Works to the six requested projects, tightened its large-screen scroll pacing, and added a linked all-works end card.
- Removed ViDuo, Noteker, CyBug, DevNity, and Brackeys 2025 Game Jam from the active project catalog.
- Separated Experience timeline entries from Education and the November 2025 respiratory-signal research presentation.
- Reworked Capabilities around resume-backed skill groups, removed Meilisearch from displayed skills, added profile icons, and removed New Delhi from the footer.
- Restored the previous vertical, divider-based Capabilities formatting at follow-up request while preserving the updated copy and skill tags.

### Added
- Added `src/app/icon.svg`, `src/components/site/BrandMark.jsx`, and `src/components/site/ProfileIcon.jsx` for the refreshed site identity and social links.

### Verification
- Ran `git diff --check`, `npm run lint`, and `npm run build` successfully.
- Confirmed removed projects, Meilisearch, the old capabilities heading, and the New Delhi footer text are absent from active source.
- Ran `/Users/aetheclipse/.local/bin/graphify update .` successfully.
- Confirmed the updated homepage and `/projects` output in generated production HTML, including all six Selected Works projects, the all-works end card, the new background panels, game-development capability coverage, and consistent DS mark opacity.
- The in-app browser and local server binding were unavailable in this environment; interactive browser inspection was documented as unavailable.
- Confirmed generated homepage content excludes the removed Selected Works projects and the homepage project list, while the `/projects` route prerenders all 14 projects.
- Confirmed generated homepage content includes the expandable Experience control and corrected B.Tech copy; angular DS path checks passed.
- Verified the Experience truncation change with `git diff --check`, `npm run lint`, and `npm run build`.
- Verified the homepage refinement with `git diff --check`, `npm run lint`, and `npm run build`.
- Verified the DS, Ethos, and Selected Works header refinement with `git diff --check`, `npm run lint`, and `npm run build`.
- Verified the Ethos, Selected Works centering, and DS mark refinement with `git diff --check`, `npm run lint`, and `npm run build`.
- Verified the Ethos accuracy correction with `git diff --check`, `npm run lint`, and `npm run build`.
- Verified the DS geometry correction with `git diff --check`, `npm run lint`, and `npm run build`.
- Verified the Selected Works tail hold, All Works card, and DS S simplification with `git diff --check`, `npm run lint`, and `npm run build`.
- Verified the Selected Works card and S refinement with `git diff --check`, `npm run lint`, and `npm run build`.
- Verified the rendered S correction with `git diff --check`, `npm run lint`, and `npm run build`.
- Verified `/test` generation with `git diff --check`, `npm run lint`, and `npm run build`.
- Verified option 38, favicon replacement, and `/test` removal with `git diff --check`, `npm run lint`, and `npm run build`.

## 2026-07-14

### Changed
- Updated portfolio copy to target AI Engineer and SDE roles, removing explicit ECE references from public content.
- Reframed projects-page metadata and intro copy to highlight applied AI, systems, and software engineering.
- Updated home hero availability line, bio description, footer blurb, and scroll narrative credential text for consistent positioning.
- Synced profile data and resume-highlighted project content from `Devansh Master Resume.pdf`, including updated experience, education, certifications, and a new Void Bot project entry.
- Corrected timeline metadata and wording in shared portfolio data to reflect B.Tech (2022–2026), research presentation year (2025), and removed custom game-engine/tooling and uninspectable respiratory classifier references from hero/prose.
- Reworked the homepage Background section to render Work and Education on parallel timeline lanes at overlapping years, and improved rail spacing for laptop layouts.
- Updated certifications rendering to support link-aware cards in the timeline section.
- Mapped and added Udemy certificate links for all seven certification items using the linked entries from Devansh Master Resume.
- Added a dedicated task record for the timeline/certification alignment work.
- Updated the shared navigation “Get in touch” button to open LinkedIn (`/in/dsangule`) in a new tab.

### Added
- Added `docs/tasks/positioning-for-ai-sde-content.md` to track this content update task.
- Added `docs/tasks/resume-content-synchronization.md` to track resume-based content alignment.
- Added `docs/tasks/remove-portfolio-false-claims.md` to track false-claim cleanup.
- Added `docs/tasks/background-timeline-cert-links.md` to track timeline and certification link rendering updates.

## 2026-07-13

### Added
- Added `docs/tasks/graphify-output-ignore.md` to document Graphify output ignore policy.

### Changed
- Updated `.gitignore` to ignore `graphify-out/` output while keeping only `graphify-out/.graphify_root` and `graphify-out/GRAPH_REPORT.md` under version control.


### Added
- Added `docs/tasks/gitignore-bloat-management.md` to document gitignore cleanup before editing ignore patterns.

### Changed
- Expanded `.gitignore` to cover common generated/build/tooling artifacts (`.yarn` cache folders, `.pnpm-store`, `.cache`, `.turbo`, `.parcel-cache`, `.pnpm-debug` logs, `tmp/temp`, editor cache files, temp files).
- Updated `docs/tasks.md` to record the gitignore bloat-management task completion.

## 2026-05-10

### Added
- Added `docs/tasks/solid-ui-refinement.md` to document the solid, non-glass UI refinement before code edits.
- Added `docs/tasks/remove-persistent-core.md` to document the persistent core removal before code edits.
- Added `docs/tasks/selected-work-flow-simplification.md` to document the Selected Work rail removal before code edits.
- Added `docs/tasks/persistent-core-positioning.md` to document the section-specific persistent core positioning task before code edits.
- Added `docs/tasks/persistent-section-core.md` to document the fixed morphing section-core task before code edits.
- Added `docs/tasks/vertical-scroll-breaks.md` to document the vertical scroll break task before code edits.
- Added `docs/tasks/less-boxy-visual-refinement.md` to document the less-boxy UI refinement before code edits.

### Changed
- Replaced the frosted-glass feel across shared portfolio surfaces with solid dark panels, cards, terminals, nav, buttons, chips, data rows, project media frames, and writing/project containers.
- Removed backdrop blur, translucent nav/card materials, card shimmer, and large blurred halos from the active portfolio UI while keeping crisp accent rails and terminal motion.
- Updated older Hero and Skills component surface classes to avoid blurred/translucent glass treatments if those components are reused.
- Preserved public-facing portfolio copy while changing only presentation and surface styling.
- Removed the homepage persistent `ContinuityCore`, section-core state data, related `SectionSocket` markers, and their global CSS.
- Kept the section-aware terminal behavior while removing the fixed circular visual layer.
- Removed the pinned horizontal Selected Work rail, scroll-distance calculations, pagination controls, and horizontal project panels from the homepage.
- Rebuilt the homepage Selected Work area as a normal vertical section with the top four projects, a featured PixNity card, three compact supporting cards, and the existing project-index link.
- Added eager image loading for the featured Selected Work project preview so the visible image renders reliably when opening the `#projects` anchor directly.
- Added section-specific desktop and mobile resting positions for the homepage persistent core so it moves to a different safe point as sections change.
- Replaced active-section tracking with viewport-anchor detection so the tall pinned work rail receives its own core state instead of inheriting the previous section.
- Aligned section socket markers with the same viewport targets while accounting for centered homepage wrappers.
- Moved non-hero mobile core targets into section top padding so the core does not rest on section labels or content.
- Added a fixed, reduced-motion-aware homepage `ContinuityCore` visual that remains on screen and morphs from the existing active-section state.
- Added subtle non-copy section socket markers to the homepage sections and horizontal work rail so the persistent core has an anchored visual counterpart.
- Added shared vertical scroll-snap primitives and applied them to major homepage sections, the horizontal work rail entry, Projects cards, project detail sections, Writing rows, and article detail sections.
- Tuned snap offsets so full vertical sections land cleanly while repeated cards still keep enough breathing room under sticky navigation.
- Softened the shared portfolio visual system with less rigid glass panels, cards, terminal frames, buttons, nav links, tech chips, data rows, media frames, and section index controls.
- Updated the Projects index with pill filters/buttons, inset project media, subtler card borders, accent rails, softer shadows, and a small desktop card stagger so the project grid feels less boxy.
- Updated project detail visual containers and writing surfaces to use the softened shared frame system.
- Kept portfolio copy unchanged while making the visual refinements.

### Verification
- Confirmed `rg` finds no remaining `backdrop-filter`, `backdrop-blur`, `blur-3xl`, `blur-2xl`, or `bg-white/[...]` treatments in active components and shared app styles.
- Verified the refreshed `#projects` page in the in-app browser with expected content and no console warnings/errors.
- Captured Playwright screenshots for homepage desktop/mobile, Selected Work, Projects index, PixNity detail, and Writing after the solid UI refinement.
- Verified `/`, `/#projects`, `/projects`, `/projects/pixnity`, `/articles`, and `/articles/building-pixnity` return HTTP 200.
- Ran `npm run lint`.
- Ran `npm run build`.
- Ran `/Users/aetheclipse/.local/bin/graphify update .`.
- Confirmed `rg` finds no remaining persistent-core or section-socket source/CSS references.
- Verified the homepage and `#projects` in the in-app browser: no `.continuity-core-shell`, no `.section-socket`, no `data-testid="continuity-core"`, meaningful content present, and no console warnings/errors.
- Captured Playwright desktop and mobile screenshots for the homepage after removing the persistent core.
- Verified `/`, `/projects`, `/articles`, and `/projects/pixnity` return HTTP 200 after restarting the dev server.
- Ran `npm run lint`.
- Ran `npm run build`.
- Ran `/Users/aetheclipse/.local/bin/graphify update .`.
- Verified the new Selected Work section in the in-app browser at `#projects`: top four projects present, one project-index link, no pagination buttons, and no console warnings/errors.
- Verified the Project index link navigates from the homepage work section to `/projects`.
- Captured Playwright desktop and mobile screenshots for `#projects`.
- Verified `/`, `/projects`, `/articles`, and `/projects/pixnity` return HTTP 200 after restarting the dev server.
- Ran `npm run lint`.
- Ran `npm run build`.
- Ran `/Users/aetheclipse/.local/bin/graphify update .`.
- Captured Playwright screenshots for desktop work, stack, and contact plus mobile work, stack, and contact to confirm resting core positions do not cover content.
- Verified the tall work rail now activates its own top-center core position.
- Ran `npm run lint`.
- Ran `npm run build`.
- Ran `/Users/aetheclipse/.local/bin/graphify update .`.
- Verified in the Browser plugin that the persistent core exists once, is visible on load, remains visible after scrolling to the next section, and produces no console warnings/errors.
- Captured Playwright screenshots for homepage start, Stack section, and mobile homepage after adding the persistent section core.
- Verified `/`, `/projects`, and `/articles` return HTTP 200 after restarting the dev server.
- Ran `npm run lint`.
- Ran `npm run build`.
- Ran `/Users/aetheclipse/.local/bin/graphify update .`.
- Verified homepage and Projects vertical scroll interaction in the Browser plugin with no console warnings/errors.
- Captured Playwright screenshots for homepage start, homepage Stack anchor, Projects desktop, Projects mobile, and article detail after adding vertical snap points.
- Verified `/`, `/projects`, `/projects/respiratory-signal-detection`, `/articles`, and `/articles/building-pixnity` return HTTP 200 after restarting the dev server.
- Ran `npm run lint`.
- Ran `npm run build`.
- Ran `/Users/aetheclipse/.local/bin/graphify update .`.
- Verified `/projects` in the Browser plugin with page identity, meaningful content, no console warnings/errors, screenshot evidence, and the Games filter interaction.
- Captured Playwright screenshots for desktop Projects, mobile Projects, Respiratory Signal Detection detail, and Writing.
- Verified `/`, `/projects`, `/projects/respiratory-signal-detection`, `/articles`, and `/articles/building-pixnity` return HTTP 200.
- Ran `npm run lint`.
- Ran `npm run build`.
- Ran `/Users/aetheclipse/.local/bin/graphify update .`.

## 2026-05-09

### Added
- Added `docs/tasks/website-visual-polish.md` to document the Build Web Apps visual polish task before code edits.
- Added `docs/tasks/project-terminal-loop-text.md` to document the project-specific terminal loop text change before code edits.
- Added `docs/tasks/project-terminal-text-update.md` to document the project terminal text refresh before code edits.
- Added `docs/tasks/project-content-update.md` to document the project-copy refresh before code edits.
- Added `docs/tasks/optional-work-pagination.md` to document the optional Selected Work navigation and all-projects page task before code edits.
- Added `/projects` as a full project index with all portfolio projects and the existing category filters.
- Added `docs/tasks/work-scroll-panel-stops.md` to document the Selected Work panel stop/pacing task before code edits.
- Added `docs/tasks/full-page-horizontal-work-scroll.md` to document the full-viewport Selected Work scroll change before code edits.
- Added `docs/tasks/project-specific-visual-placement.md` to document the project-specific visual placement task before code changes.
- Added `docs/tasks/revert-deep-tech-visual-variation.md` to document the visual rollback before code changes.
- Added `docs/tasks/deep-tech-visual-variation.md` to document the visual variation task before code changes.
- Added `docs/tasks/frontend-content-copy-refinement.md` to document the homepage copy refinement before code changes.
- Added `docs/tasks/ui-copy-discipline-instruction.md` to document the permanent UI-copy instruction before updating project rules.
- Added `docs/tasks/modern-scroll-narrative.md` to document the vertical-horizontal-vertical homepage motion task before code changes.
- Added `src/components/ScrollNarrative/` as the new homepage shell for section tracking, the pinned project rail, and the floating context terminal.

### Changed
- Refined the shared site visual system with reusable glass panels, terminal frames, card sheen, button styles, nav link treatments, media frames, section dividers, and ambient line motion so the portfolio feels more modern while keeping the existing terminal/deep-tech direction.
- Updated the homepage scroll narrative, project cards, Projects index, project detail pages, reusable terminal, and navbar to use the new shared polish consistently.
- Replaced the reusable terminal fallback loop with neutral project-proof phrases so generic repeated text is less visible on project surfaces.
- Fixed the mobile navbar so the first viewport stays on one clean header row instead of wrapping `Contact` onto a second line.
- Added project-specific terminal loop phrases for all 17 projects and wired them into project cards, project detail pages, and the homepage work rail.
- Updated the Projects index terminal loop text so it no longer uses the repeated generic terminal fallback phrases.
- Added explicit unique terminal snippets for all 17 projects in `src/data/projects.js`.
- Replaced reused generic project-terminal fallback copy in project cards, project detail pages, and the homepage work rail with project-specific fallback text.
- Refined project summaries, descriptions, and highlights across `src/data/projects.js` so cards and detail pages better explain the actual systems, workflows, and implementation choices.
- Updated `/projects` header copy to read as a full project index across vision, signal processing, web products, systems, tools, and games.
- Tightened copy for PixNity, Respiratory Signal Detection, First Responders Alliance, RoboWars, ViDuo, Noteker, JNU Sayz, Eye Controlled Mouse, Hand Gesture Mouse, PandaBot, CyBug, DevNity, Helicoptarrr, Brackeys 2025 Game Jam, Veil of the Ancients, and Detective Moo.
- Limited the homepage Selected Work rail to PixNity, Respiratory Signal Detection, ViDuo, and RoboWars.
- Added sticky pagination controls, direct project jumps, and an all-projects link so the homepage work rail can be used without relying on horizontal scroll.
- Updated the reusable Projects component with configurable labels, default category, description, and terminal title for homepage and index-page reuse.
- Added a priority image hint for the first project card on the full Projects page.
- Added hold zones and eased transitions to the Selected Work horizontal scroll so panels settle before moving to the next project.
- Increased the Selected Work scroll segment height to give each full-viewport panel enough reading time.
- Rebuilt the Selected Work scroll segment so the full work viewport moves horizontally, including the intro, terminal, project content, links, and media.
- Replaced the card-only work rail with full-viewport project panels and a static reduced-motion fallback.
- Limited `SignalBars` to the Respiratory Signal Detection project page and `DeepTechCube` to the RoboWars project page.
- Replaced generic tracking HUD usage with project-specific hand and gaze tracking visuals for Hand Gesture Mouse and Eye Controlled Mouse.
- Removed repeated Signal Bars, Deep Tech Cube, and generic tracking visuals from homepage, Writing pages, project cards, and legacy content sections.
- Updated the homepage project panel and contact visuals so the repeated technical visuals no longer appear outside project context.
- Reverted the rejected `SignalBars` and `DeepTechCube` variation pass, restoring the previous simpler bar animation and rotating cube.
- Removed the homepage visual `variant` props added by the rejected visual pass.
- Replaced homepage copy and terminal lines that described scrolling, rails, and layout mechanics with project-focused content about signals, images, products, games, source, demos, and writing.
- Added a permanent `UI Copy Discipline` rule to `AGENTS.md` so layout, formatting, scrolling, animation, or interaction requests do not cause public site copy to describe those implementation changes.
- Replaced the root homepage with a modern scroll narrative: vertical intro, scroll map, horizontal selected-work rail, then vertical stack, approach, background, and contact sections.
- Added section-aware terminal copy so the floating terminal changes title, typed script, and looping line based on the active homepage section.
- Added cursor-driven 3D parallax to the floating terminal with reduced-motion handling.
- Reworked the horizontal project rail to pin correctly, calculate movement from the rendered track width, and keep project cards visible through the full scroll segment.
- Updated global overflow handling to prevent horizontal page bleed without breaking the pinned scroll section.
- Updated task tracking after implementation and verification.

### Verification
- Verified the polished homepage, Projects index, mobile homepage, and DevNity detail page with Playwright screenshots.
- Verified `/`, `/projects`, `/projects/devnity`, and `/articles` return HTTP 200 using Node route checks after restarting the dev server.
- Attempted Browser plugin QA first, but the local tab navigation timed out on `Page.navigate`; used Playwright CLI fallback for screenshot verification.
- Ran `npm run lint`.
- Ran `npm run build`.
- Ran `/Users/aetheclipse/.local/bin/graphify update .`.
- Verified all 17 projects have terminal loop phrases, with 68 loop lines and no duplicate loop line text.
- Confirmed the repeated default phrases called out in the request do not appear in project loop data or the rendered Projects-page browser snapshots.
- Verified `/projects` loads in the in-app browser with no framework overlay or console warnings/errors, and the Tools filter changes the visible project set.
- Captured Playwright screenshots for `/projects` and `/projects/devnity` showing project-specific loop text.
- Ran `npm run lint`.
- Ran `npm run build`.
- Ran `/Users/aetheclipse/.local/bin/graphify update .`.
- Verified all 17 projects have terminal snippets, with 70 terminal lines and no duplicate terminal line text.
- Confirmed old generic terminal fallback phrases are absent from project data, project cards, project detail pages, and the homepage work rail.
- Verified `/projects` loads in the in-app browser with no framework overlay or console warnings/errors, and the Tools filter updates the visible project set.
- Captured Playwright screenshots for `/projects` and `/projects/devnity` after the Browser Playwright role-click path timed out on the local tab.
- Ran `npm run lint`.
- Ran `npm run build`.
- Ran `/Users/aetheclipse/.local/bin/graphify update .`.
- Verified `/projects` renders all 17 project cards with updated public copy.
- Verified the Computer Vision filter narrows the Projects page to 3 cards and navigation to `/projects/pixnity` works.
- Verified `/projects/pixnity` renders the updated detail-page copy.
- Captured a Playwright screenshot of the updated Projects page after Browser screenshot capture timed out.
- Ran `npm run lint`.
- Ran `npm run build`.
- Ran `/Users/aetheclipse/.local/bin/graphify update .`.
- Verified the optional Selected Work navigation in the in-app browser, including previous/next, direct jumps, all-projects navigation, and console health.
- Verified `/projects` renders all 17 projects with Playwright and browser checks.
- Captured desktop and mobile Playwright screenshots for the optional work pagination and full Projects page.
- Ran `npm run lint`.
- Ran `npm run build`.
- Ran `/Users/aetheclipse/.local/bin/graphify update .`.
- Verified the Selected Work stop zones with in-app browser DOM/console checks and Playwright scroll-position geometry checks.
- Captured desktop screenshots for intro, PixNity, and Respiratory stop positions plus a mobile PixNity stop screenshot.
- Ran `npm run lint`.
- Ran `npm run build`.
- Verified the full-viewport work scroll with in-app browser loading and Playwright desktop/mobile geometry checks.
- Captured desktop and mobile work-section screenshots for start, mid, and end scroll positions.
- Ran `npm run lint`.
- Ran `npm run build`.
- Ran `/Users/aetheclipse/.local/bin/graphify update .`.
- Confirmed `SignalBars`, `DeepTechCube`, `HandTrackingVisual`, and `EyeTrackingVisual` are only rendered through project-specific conditions with `rg`.
- Verified homepage, Writing, Respiratory, RoboWars, Hand Gesture Mouse, and Eye Controlled Mouse routes with Playwright route checks, targeted screenshots, and in-app browser checks.
- Ran `npm run lint`.
- Ran `npm run build`.
- Ran `/Users/aetheclipse/.local/bin/graphify update .`.
- Verified the restored homepage visual state with Playwright screenshot and no console warnings or errors.
- Confirmed rejected visual profile strings and `variant` usage are absent from the restored components with `rg`.
- Confirmed layout-explaining homepage phrases are absent from `src/components/ScrollNarrative/index.jsx` with `rg`.
- Verified updated homepage copy in Playwright with no console warnings or errors.
- Verified the homepage, project hash navigation, mid-rail card visibility, terminal context switching, mobile homepage rendering, cursor transform response, and console health with Playwright.
- Ran `npm run lint`.
- Ran `npm run build`.
- Ran `/Users/aetheclipse/.local/bin/graphify update .`.

## 2026-05-08

### Added
- Added `docs/tasks/smooth-terminal-animation.md` to document the terminal animation smoothing task before code edits.
- Added `docs/tasks/terminal-typing-animation.md` to document the reusable terminal animation change before code edits.
- Added `docs/tasks/homepage-readability-flow.md` to document the homepage readability pass before code changes.
- Added `docs/tasks/curated-skills-map.md` to document the recruiter-facing Skills map reduction before code changes.
- Added `docs/tasks/branching-skills-map.md` to document the one-page branching skills redesign before code changes.
- Added `docs/tasks/simplify-portfolio-framing.md` to document the project-led copy simplification before code changes.
- Added `src/components/CodeTerminal/` as a reusable animated terminal component for code and pipeline snippets.
- Added `src/components/DeepTechVisuals/` for reusable CSS-3D cube, signal bar, and vision HUD motion panels.
- Added terminal snippet data for hero, about, skills, contact, and selected projects in `src/data/projects.js`.

### Changed
- Reworked `CodeTerminal` typing around a single cursor frame to prevent stale text flashing on new lines.
- Added a same-line terminal loop that writes and erases across four short project-themed sentences after scripted lines finish.
- Reserved terminal loop-line space from the start so the terminal height does not jump when the loop begins.
- Changed `CodeTerminal` so terminal lines type in sequentially when the panel enters view, with an active-line cursor and reduced-motion fallback.
- Reordered the homepage flow so visitors move from Hero to Work, Stack, About, Background, and Contact.
- Added a compact hero `Page flow` control that mirrors the section numbering and links to the main homepage sections.
- Adjusted the hero flow buttons so longer labels wrap cleanly instead of crowding adjacent items.
- Reduced the Skills map to five high-signal items per branch and removed lower-signal inventory items.
- Removed Flutter and Dart from public app code and reframed Noteker as a product prototype rather than a Flutter/Dart skill claim.
- Replaced the Stack card grid with a central Skills node and branching skill groups for technologies, tools, and project practices.
- Added a responsive mobile version of the skills map that keeps the branching structure readable without horizontal overflow.
- Simplified public portfolio framing so the site leads with projects and writing instead of explicit AI engineering role language.
- Renamed navigation to DS, Work, Writing, Stack, About, and Contact.
- Changed the default project filter from AI Focus to Featured while preserving technical project categories.
- Shortened hero, About, Stack, Contact, and Writing copy and updated general terminal snippets to neutral project-led wording.
- Updated root metadata to `Devansh Sangule | Projects & Writing`.
- Removed leftover explicit role/hiring wording from the style-directions route.
- Overhauled the homepage visual system around terminal UI, deep-tech motion, and AI engineering role positioning.
- Updated About, Projects, Skills, Experience, Contact, project cards, project detail pages, and article routes to match the new terminal/deep-tech portfolio direction.
- Updated task tracking and the terminal overhaul task record after implementation and verification.
- Refreshed `graphify-out/` after code changes so the knowledge graph reflects the new components and route structure.

### Verification
- Verified the smoothed terminal animation with Playwright screenshots at early, scripted, and loop states.
- Checked the homepage in the in-app browser with no framework overlay and no app console warnings/errors.
- Verified terminal typing through in-app browser DOM timing checks and responsive Playwright screenshots.
- Verified homepage readability markers and the `Page flow` interaction in the in-app browser.
- Captured responsive Playwright screenshots for the updated homepage at 1440px, 390px, and 320px widths.
- Confirmed `Flutter` and `Dart` no longer appear in `src/`.
- Checked the curated Skills map in the in-app browser and captured desktop, 390px mobile, and 320px mobile screenshots.
- Checked the Skills branch map in the in-app browser DOM.
- Captured desktop, 390px mobile, and 320px mobile screenshots for the skills map with Playwright fallback.
- Verified the skills section has no horizontal overflow at 1440px, 390px, or 320px.
- Confirmed the requested public phrases were removed from `src/` with `rg`.
- Confirmed project-specific technical terms remain in project contexts.
- Checked homepage, Writing, article detail, and project detail routes in the in-app browser.
- Verified project filter interactions with Playwright Chromium fallback.
- Captured responsive screenshots for desktop, 390px mobile, and 320px mobile.
- Ran `npm run lint`.
- Ran `npm run build`.
- Ran `/Users/aetheclipse/.local/bin/graphify update .`.
- Checked homepage, project section, project detail, and article routes in the in-app browser.
- Captured Playwright screenshots for desktop, 390px mobile, and 320px mobile responsive QA.

## 2026-05-07

### Added
- Added `docs/tasks/terminal-deep-tech-site-overhaul.md` to document the selected terminal/deep-tech full-site redesign before code changes.
- Added `/style-directions` as a separate comparison board with 10 AI engineering portfolio style directions.
- Added `docs/tasks/ai-portfolio-style-directions.md` to document the 10-style screenshot comparison task before code changes.
- Added `docs/tasks/ai-engineering-role-redesign.md` to document the full-time AI engineering positioning task before code changes.
- Added `docs/tasks/employer-facing-portfolio-story.md` to document the public portfolio copy and navigation refinement before code changes.
- Added DevNity to the portfolio project catalog using Obsidian planning notes and verified public GitHub metadata.
- Added `docs/tasks/obsidian-project-copy-enrichment.md` to document the local-note research and project-copy enrichment task before code changes.
- Added `docs/tasks/unique-animated-portfolio-redesign.md` to document the redesign and additional-project implementation plan before code changes.
- Added additional public projects to the portfolio data: Noteker, JNU Sayz, LTE Signal Acquisition and Demodulation, Eye Controlled Mouse, Hand Gesture Mouse, PandaBot, CyBug, Helicoptarrr, and Brackeys 2025 Game Jam.
- Added animated project-lab visual treatment with a hero signal map, scanline card placeholders, project accents, and expanded project filters.
- Added `docs/tasks/implement-portfolio-improvements.md` to document the implementation plan before code changes.
- Added `src/data/projects.js` for structured project, profile, experience, and category data.
- Added About, Experience/Education, and Contact homepage sections.
- Added `/projects/[slug]` case-study pages for portfolio projects.
- Added `.eslintrc.json` and ESLint dependencies for non-interactive lint checks.
- Added `docs/tasks/portfolio-improvement-research.md` to document the portfolio improvement review before repository and public profile analysis.
- Added `docs/projects/portfolio-improvement-plan.md` with repository observations, public profile signals, and a prioritized improvement roadmap.
- Added root `AGENTS.md` from the project instructions so future agent sessions can discover the Markdown-first workflow.
- Created `docs/PLAN.md` to document the current workspace plan before further changes.
- Created `docs/PROJECT_README.md` to replace template-only project context with a portfolio-specific overview.
- Created `docs/tasks/workspace-documentation-alignment.md` to track this task according to AGENTS.md.
- Created `docs/tasks.md` as a task-tracking index for active and completed work.
- Created `docs/notes/workspace-inventory.md` to record source layout, scripts, and observed dirty working tree state.
- Created `docs/projects/portfolio-site.md` to document the portfolio product surface.
- Created `docs/notes/graphify.md` to document graphify requirements and setup state.
- Generated `graphify-out/` using the installed fallback graphify binary so future architecture questions can start from `graphify-out/GRAPH_REPORT.md`.

### Changed
- Rebuilt `/style-directions` from a card-grid comparison into a full-screen scroll-snap gallery with distinct typography, motion, button, HUD, terminal, dashboard, document, and CSS-3D treatments.
- Updated style-direction task records after screenshots, lint, build, graphify, and browser verification.
- Updated AI engineering redesign task records after lint, build, graphify, browser DOM checks, and visual screenshot QA completed.
- Tightened hero typography so the AI-focused first viewport remains clear on desktop and mobile.
- Reframed the homepage, metadata, skills, projects, and contact copy around full-time AI engineering roles.
- Replaced the hero project-signal map with an applied AI stack panel.
- Removed the numbered About story and replaced it with a concise AI engineering focus section.
- Changed project filtering to default to AI Focus and reprioritized applied ML, computer vision, signal-processing, and AI-product projects.
- Removed the AbstractXan profile button from public profile links.
- Updated task records after lint, build, graphify, browser DOM checks, and Playwright screenshot fallback verification completed.
- Reworked homepage, project, and case-study copy to be hiring-facing and removed public references to internal notes or planning context.
- Renamed the public articles surface to Case Studies and changed hero/project calls to action for clearer navigation.
- Added a three-step About story and shortened project-card summaries so the homepage is easier to scan.
- Enriched project copy for PixNity, Respiratory Signal Detection, RoboWars, ViDuo, LTE Signal Acquisition and Demodulation, Veil of the Ancients, and Detective Moo using project-safe details from `/Users/aetheclipse/Obsidian/Devansh`.
- Cleaned duplicate fields in the Veil of the Ancients project data while updating portfolio copy.
- Updated `docs/tasks.md` to track the Obsidian project copy enrichment task as active.
- Updated `docs/tasks.md` to track the animated portfolio redesign task as active.
- Updated the homepage and detail-page visual system to a darker animated project-lab portfolio style.
- Updated `docs/tasks/unique-animated-portfolio-redesign.md`, `docs/tasks.md`, and `docs/notes/graphify.md` after implementation and verification.
- Updated `docs/tasks.md` to track the portfolio improvement implementation task as active.
- Updated the hero, navigation, projects, skills, articles, metadata, Tailwind font config, and lint script to implement the portfolio improvement plan.
- Updated `docs/tasks/implement-portfolio-improvements.md` and `docs/tasks.md` after implementation and verification.
- Updated `docs/notes/graphify.md` after refreshing the knowledge graph for code changes.
- Updated `docs/tasks.md` to track the portfolio improvement research task as active.
- Updated `docs/tasks.md` after completing the portfolio improvement research task.
- Updated `docs/tasks/portfolio-improvement-research.md` with reviewed links and results.
- Replaced the generated root `README.md` with a concise portfolio-specific overview and links into `docs/`.
- Updated `docs/notes/graphify.md` after graph generation to record the actual output files and graph summary.
- Updated task tracking after `npm run build` completed successfully.
- Updated workspace notes after `npm run lint` prompted for ESLint setup instead of running as a non-interactive check.

### Rationale
- Portfolio implementation changes make the site more complete, proof-driven, and aligned with public Devansh Sangule project/profile signals.
- These files establish the Markdown-first project management structure required by AGENTS.md.
- Build verification confirms the documented workspace state can compile successfully.
- Lint tooling status is documented so the next task can decide whether to add ESLint configuration.

### Removed
- Removed `.DS_Store` files from source and public folders because the repository already ignores them and they add no project value.
## 2026-07-15

### Added
- Added `docs/tasks/repository-task-status.md` to document the repository task-status review.
- Added `docs/tasks/portfolio-refinement-consolidation.md` to preserve the deferred TODO and subsequent portfolio refinement history in one canonical task record.

### Changed
- Updated `docs/tasks.md` with the completed repository task-status review.
- Added a Future TODO / Backlog section to `docs/tasks.md`.
