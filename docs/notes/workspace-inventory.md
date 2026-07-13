# Workspace Inventory

## Summary
The repository is a personal portfolio site built with Next.js, React, Tailwind CSS, and Motion.

## File Areas
- `src/app`: application routes, layouts, global CSS, and article pages.
- `src/components`: reusable UI sections for hero, navigation, projects, and skills.
- `src/data`: article data source.
- `public`: static assets, including project screenshots and SVG icons.
- `docs`: project management and knowledge documentation.

## Observed Source State
- `src/components/Navbar/index.jsx` is modified in the working tree.
- `src/app/articles/` is currently untracked.
- `src/data/` is currently untracked.
- These changes are treated as existing user work and should not be reverted without explicit instruction.

## Package Scripts
- `npm run dev`: starts the Next.js dev server with Turbopack.
- `npm run build`: creates a production build.
- `npm run start`: starts the production server.
- `npm run lint`: runs `next lint`.

## Risks And Follow-ups
- The articles detail route uses `params` synchronously; verify compatibility with the installed Next.js version during build.
- `npm run lint` currently opens an interactive ESLint setup prompt because the repository does not have an ESLint config.
- Root README was still the generated Next.js template before this documentation alignment pass.
