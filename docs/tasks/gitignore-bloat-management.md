# Gitignore Bloat Control

## Objective
Add repository ignore rules for generated or ephemeral files to prevent future bloat in git history and keep source history focused on code and authored content.

## Plan
1. Identify currently uncommitted non-source directories/files that are typically generated (`node_modules`, build caches, logs, editor artifacts, package-manager caches).
2. Update `.gitignore` with project-appropriate patterns for these artifacts.
3. Document the change in task tracking and changelog files to preserve the decision and outcome.

## Resources/Links
- [Next.js `.gitignore` defaults](https://nextjs.org/docs/app/api-reference/config/next-config-js/gitignore)
- Repository root `.gitignore` for existing ignore rules.

## Output/Results
- Added common generated artifact ignore patterns:
  - Package and dependency caches (`node_modules`, `.yarn/*`, `.pnpm-store`, `.npm`).
  - Build outputs (`.next`, `out`, `dist`, `build`, `.turbo`, `.parcel-cache`, `.cache`).
  - Temporary artifacts (`tmp`, `temp`), lock/debug logs, editor/OS scratch files, and environment/local config artifacts.
- Logged the task in `docs/tasks.md` and `docs/CHANGELOG.md`.
- Prepared changes for commit so ignored files stop entering future history.
