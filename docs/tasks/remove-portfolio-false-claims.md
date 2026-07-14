# Remove Inaccurate Portfolio Claims

## Objective
Align portfolio language with verifiable work and remove incorrect claims visible to recruiters.

## Plan
1. Remove project and capability claims about custom game engine/tooling.
2. Remove references implying inspectable work that does not have a public inspection path (notably the respiratory classifier phrasing in hero ethos text).
3. Fix timeline metadata in Experience and Education to reflect overlap and accurate dates:
   - B.Tech: 2022–2026.
   - Respiratory abstract: presented in 2025.
4. Ensure background timeline sort/order reflects overlapping periods.

## Resources/Links
- `src/components/home/Home.jsx`
- `src/data/projects.js`
- `docs/tasks.md`
- `docs/CHANGELOG.md`

## Output/Results
- Updated homepage ethos/capability text to remove custom game-engine/tooling claims and uninspectable example claims.
- Corrected B.Tech and research presentation dates in shared data.
- Changed DevNity entry to explicitly avoid custom game-engine and tooling language.
- Updated timeline ordering logic so overlapping periods render in a date-aware order.
