# Curated Skills Map

## Objective
Tighten the Stack section so it shows a smaller, recruiter-facing set of strong skills rather than a full inventory. Remove Flutter and Dart because they should not be presented as known skills.

## Plan
1. Reduce the skills map to about half the current number of skill pills.
2. Keep the strongest project-backed technologies and practices that are likely to catch recruiter attention.
3. Remove Flutter and Dart from the Skills section.
4. Remove Flutter and Dart from public Noteker project stack/copy so the portfolio does not imply fluency.
5. Run lint, build, graphify update, phrase checks, and browser/responsive QA.

## Resources/Links
- Skills section: `src/components/Skills/index.jsx`
- Project data: `src/data/projects.js`

## Output/Results
- Reduced the Skills map to five high-signal items per branch, cutting the visible list to roughly half.
- Removed Flutter and Dart from the Skills section.
- Removed Flutter and Dart from the public Noteker project role, summary, description, and stack.
- Kept recruiter-facing, project-backed items such as Next.js, React, TypeScript, Python, Flask, Node.js, Firebase, MySQL, XGBoost, LightGBM, HPSS, OpenCV, NumPy, PyQt6, C/C++, OpenGL, Unity, Photon PUN, Godot, feature extraction, recommendations, and multiplayer networking.
- Verified `rg -n "Flutter|Dart" src` returns no public app-code matches.
- Ran `npm run lint`.
- Ran `npm run build`.
- Ran `/Users/aetheclipse/.local/bin/graphify update .`.
- Checked the Skills map in the in-app browser at `/#skills`.
- Captured responsive screenshots: `/tmp/portfolio-skills-curated-desktop.png`, `/tmp/portfolio-skills-curated-mobile.png`, and `/tmp/portfolio-skills-curated-320.png`.
