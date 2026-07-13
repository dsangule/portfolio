# Obsidian Project Copy Enrichment

## Objective
Use notes from `/Users/aetheclipse/Obsidian/Devansh` to improve portfolio project writing so descriptions, highlights, and case-study copy are more specific to Devansh Sangule's actual work.

## Plan
1. Search the Obsidian vault for project names and related terms.
2. Read only relevant Markdown notes and avoid exposing private or sensitive content.
3. Extract safe project details, decisions, features, and implementation context.
4. Update portfolio project copy in `src/data/projects.js`.
5. Document which notes informed the changes without copying sensitive private content.
6. Run lint/build and refresh graphify after code changes.

## Resources/Links
- Obsidian vault: `/Users/aetheclipse/Obsidian/Devansh`
- Project data: `src/data/projects.js`

## Output/Results
- Searched the Obsidian vault for project notes related to PixNity, Respiratory Signal Detection/HPSS, ViDuo, RoboWars, LTE/WCMC, Detective Moo, Veil of the Ancients, and DevNity.
- Used only project-safe technical and product details; private daily-note context and unrelated personal material were excluded from the portfolio copy.
- Updated `src/data/projects.js` with more concrete summaries, descriptions, stacks, and highlights for:
  - PixNity
  - Respiratory Signal Detection
  - RoboWars
  - ViDuo
  - LTE Signal Acquisition and Demodulation
  - Veil of the Ancients
  - Detective Moo
- Added DevNity as a Systems project after confirming the public GitHub repository exists.
- Cleaned duplicate keys in the Veil of the Ancients project object while editing the same data file.
- Follow-up rewrite removed internal note-source wording from public copy while preserving technical project details.
- Verified with `npm run lint`, `npm run build`, graphify update, and browser checks.
