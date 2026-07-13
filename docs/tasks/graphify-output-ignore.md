# Graphify Output Ignore

## Objective
Prevent `graphify-out` generated artifacts from bloating git history while preserving the minimal files needed for occasional review.

## Plan
1. Keep only essential Graphify reference files under version control.
2. Add `graphify-out/` to `.gitignore` with explicit exceptions for `GRAPH_REPORT.md` and `.graphify_root`.
3. Record the ignore-policy change in task tracking and changelog.

## Resources/Links
- Existing repository guidance in `AGENTS.md`.
- Graphify output in local directory: `graphify-out/`.

## Output/Results
- Updated `.gitignore` to ignore the full `graphify-out` output tree while unignoring:
  - `graphify-out/.graphify_root`
  - `graphify-out/GRAPH_REPORT.md`
- Documented task completion for repository bloat control.
