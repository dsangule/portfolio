# Work Scroll Panel Stops

## Objective
Add pacing to the Selected Work horizontal scroll so each full panel has a clear stop before the next panel transitions in.

## Plan
1. Keep the existing full-viewport horizontal work stage.
2. Map vertical scroll progress through hold zones and eased transitions between panels.
3. Add enough vertical scroll distance for each panel to settle without changing public copy to explain the layout.
4. Preserve reduced-motion behavior.
5. Verify with lint, build, browser checks, geometry checks, screenshots, and graphify update.

## Resources/Links
- `src/components/ScrollNarrative/index.jsx`
- `docs/tasks/full-page-horizontal-work-scroll.md`

## Output/Results
- Added `WORK_PANEL_SCROLL_VH` and `WORK_PANEL_HOLD_RATIO` constants to control the vertical distance and hold timing for each work panel.
- Added eased stop-zone scroll mapping so each panel holds before and after the transition between panels.
- Kept the public copy unchanged and project-focused.
- Verified that the intro panel, PixNity panel, Respiratory panel, and mobile PixNity panel settle as intended.
- Verified with `npm run lint`, `npm run build`, in-app browser DOM/console checks, Playwright geometry checks, Playwright screenshots, and `/Users/aetheclipse/.local/bin/graphify update .`.
