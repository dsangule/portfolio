# Portfolio Project README

## Overview
This repository contains Devansh Sangule's personal portfolio website. It presents a hero introduction, project portfolio, skills showcase, and an articles section.

## Product Goals
- Present software development, game development, and research-oriented projects clearly.
- Provide a polished personal landing page for portfolio visitors.
- Support article-style content through Next.js App Router routes.
- Keep implementation and project management decisions documented in Markdown.

## Technical Stack
- Framework: Next.js 15.1.11 with App Router.
- UI: React 19 components and Tailwind CSS utility classes.
- Animation: Motion for skills animations.
- Icons: React Icons plus static SVG assets in `public/`.
- Package manager: npm with `package-lock.json`.

## Important Paths
- `src/app/page.js`: home page composition.
- `src/app/layout.js`: root layout and metadata.
- `src/app/articles/`: articles list and detail routes.
- `src/components/Hero/`: landing hero section.
- `src/components/Navbar/`: shared navigation links.
- `src/components/Projects/`: projects grid and project card component.
- `src/components/Skills/`: skills animation and responsive skills display.
- `src/data/articles.js`: article metadata and HTML content.
- `public/projects/`: project image assets.
- `docs/`: project management documentation.

## Local Commands
```bash
npm run dev
npm run build
npm run start
npm run lint
```

## Current Notes
- The root `README.md` should stay concise and point to this document for project context.
- Existing uncommitted source changes include the articles feature and Navbar updates.
- Architecture and codebase questions should first consult `graphify-out/GRAPH_REPORT.md` after graphify has been generated.
