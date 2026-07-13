# Graphify Notes

## Requirement
The AGENTS.md workflow requires a graphify knowledge graph under `graphify-out/`. If it is missing, graphify should be installed or run with `/Users/aetheclipse/.local/bin/graphify`.

## Current Status
- `graphify-out/` was not present at the start of this alignment pass.
- `/Users/aetheclipse/.local/bin/graphify update .` generated `graphify-out/` on 2026-05-07.
- Generated outputs include `graphify-out/GRAPH_REPORT.md`, `graphify-out/graph.json`, `graphify-out/graph.html`, and `graphify-out/manifest.json`.
- Initial graph generation showed 25 nodes, 11 edges, and 0 inferred or ambiguous edges.
- After portfolio improvement implementation, `graphify update .` refreshed the report to 36 nodes, 21 edges, 1 detected community, and 2 inferred edges.
- After the animated portfolio redesign, `graphify update .` refreshed the report to 37 nodes, 22 edges, 1 detected community, and 2 inferred edges.
- No `graphify-out/wiki/index.md` file was generated.

## Usage Rules
- Read `graphify-out/GRAPH_REPORT.md` before answering architecture or codebase questions.
- Prefer `graphify-out/wiki/index.md` when it exists.
- After modifying code files, run `graphify update .`.
