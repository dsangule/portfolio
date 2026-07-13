# Revert Deep Tech Visual Variation

## Objective
Undo the latest bar and cube visual variation changes because the updated visuals look worse in the homepage context.

## Plan
1. Restore `SignalBars` and `DeepTechCube` to the previous simpler animation implementation.
2. Remove homepage `variant` props added for the rejected visual pass.
3. Keep portfolio content and the rest of the scroll narrative unchanged.
4. Run lint, build, browser visual checks, and graphify update.

## Resources/Links
- `src/components/DeepTechVisuals/index.jsx`
- `src/components/ScrollNarrative/index.jsx`
- `docs/tasks.md`
- `docs/CHANGELOG.md`

## Output/Results
- Restored `DeepTechCube` to the previous simple rotating cube implementation.
- Restored `SignalBars` to the previous five-bar animation with the `validation: live` label.
- Removed the rejected homepage `variant` props from `ScrollNarrative`.
- Kept portfolio content and the rest of the homepage layout unchanged.
- Confirmed the rejected visual profile strings and `variant` usage are absent with `rg`.
- Verified the restored homepage with Playwright screenshot and no console warnings or errors.
- Ran `npm run lint`.
- Ran `npm run build`.
- Ran `/Users/aetheclipse/.local/bin/graphify update .`.
