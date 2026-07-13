# Smooth Terminal Animation

## Objective
Fix terminal typing glitches and add a smooth same-line write/erase loop across several short sentences.

## Plan
1. Replace the current per-line typed text array with one cursor state so stale text cannot flash onto the next line.
2. Remove line-level entrance animation that competes with character typing.
3. Add an idle terminal prompt that types and erases between 3-4 short project-themed sentences.
4. Keep reduced-motion behavior readable and non-animated.
5. Verify with lint, build, graphify update, browser timing checks, and screenshots.

## Resources/Links
- `src/components/CodeTerminal/index.jsx`
- Current page: `http://localhost:3000/`

## Output/Results
- Replaced the per-line typed text array with a single cursor frame keyed by terminal content, preventing stale text from flashing when a new line or new terminal content starts.
- Removed the line-level entrance animation from terminal rows so it no longer competes with character-by-character typing.
- Added a reserved same-line loop that writes and erases across four short project-themed sentences after the scripted terminal lines complete.
- Preserved reduced-motion behavior by rendering completed terminal text without the looping animation.
- Verified with `npm run lint`, `npm run build`, browser console checks, and Playwright screenshots at early, scripted, and loop states.
