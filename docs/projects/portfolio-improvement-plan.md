# Portfolio Improvement Plan

## Objective
Improve Devansh Sangule's portfolio so it presents a clearer professional story, uses public proof links, and gives visitors enough context to evaluate software, ML/data, and game development work.

## Evidence Reviewed
- Local repository structure and components.
- `graphify-out/GRAPH_REPORT.md`, which currently has low graph signal: 25 nodes, 11 edges, no communities, and no god nodes.
- Public GitHub profile: https://github.com/dsangule
- LinkedIn public profile/search result: https://in.linkedin.com/in/dsangule
- GitHub repositories:
  - https://github.com/dsangule/PixNity
  - https://github.com/dsangule/void-hack-genesis
  - https://github.com/dsangule/RoboWars
  - https://github.com/dsangule/ViDuo
  - https://github.com/dsangule/digital-garden
  - https://github.com/dsangule/PandaBot
  - https://github.com/dsangule/eye-controlled-mouse
- Game/profile links:
  - https://dsangule.itch.io/robowars
  - https://itch.io/jam/brackeys-12/rate/2974149
  - https://abstractxan.itch.io/detective-moo-ep1

## Current Repository Observations
- The site is a Next.js 15 App Router portfolio with a home page composed from `Hero`, `Projects`, and `Skills`.
- The navigation links to `#about` and `#contact`, but those sections do not exist yet.
- Project content is embedded directly in `src/components/Projects/index.jsx`, which makes content updates harder than necessary.
- The articles feature exists, but the current article data is generic placeholder content about Next.js, Tailwind, and web trends.
- Project cards support only one link, which limits useful proof links such as source, live demo, itch page, paper, and case study.
- Several strong public projects are not represented or are underrepresented, including ViDuo, digital garden, accessibility/vision-control experiments, and GitHub/itch links for game work.
- The portfolio has a strong base, but the story is still generic: it says "software development" without clearly positioning the blend of web apps, ML/data, research, and game development.

## Public Profile Signals
- GitHub shows 28 public repositories, with public stack signals across C, C++, C#, CSS, HTML, JavaScript, Python, TypeScript, Next.js, React, Node.js, Firebase, MySQL, Unity, Arduino, and related tooling.
- LinkedIn public data points to MPOnline Limited experience, Jawaharlal Nehru University education, several Python/data/web certifications, a PixNity project, and a respiratory signal detection research project using HPSS, XGBoost, LightGBM, Borderline SMOTE, and Bayesian Optimization.
- GitHub and repository metadata show stronger project evidence than the current homepage communicates:
  - PixNity: PyQt6, OpenCV, NumPy desktop image-processing app.
  - First Responders Alliance / void-hack-genesis: emergency response coordination prototype using Next.js, Firebase, maps/geolocation, and Vercel.
  - RoboWars: Unity multiplayer FPS using Photon Unity Networking.
  - ViDuo: Next.js/Tailwind video platform concept with planned recommendations, upload, search, profiles, Flask, Meilisearch, Cloudinary, and ML.
  - Game jams: Godot games on itch.io, including Veil of the Ancients and Detective Moo.

## Recommended Positioning
Use a sharper headline and narrative:

> Devansh Sangule builds web apps, ML/data tools, and interactive games.

Supporting copy should mention public evidence: JNU, MPOnline Limited, PixNity, respiratory signal research, Unity/Godot games, and hackathon work.

## Priority 1: Fix Missing Portfolio Basics
1. Add real `About` and `Contact` sections or remove the nav links until they exist.
2. Add visible external profile links in the hero and contact areas:
   - GitHub
   - LinkedIn
   - itch.io
   - Email/contact form
   - Resume PDF, if available
3. Replace the generic hero paragraph with a direct role statement and proof-driven summary.
4. Add an experience/education strip:
   - MPOnline Limited
   - Jawaharlal Nehru University
   - Selected certifications, grouped rather than listed as a long wall.
5. Add SEO metadata and Open Graph fields for the homepage and article/project pages.

## Priority 2: Turn Projects Into Case Studies
Move project data to `src/data/projects.js` and support multiple links per project:

- Source
- Live demo
- Play link
- Paper/abstract/poster
- Case study
- Screenshots

Recommended featured case studies:

1. PixNity
   - Emphasize desktop GUI, image-processing filters, custom convolution kernels, Sobel edge detection, thresholding, color quantization, and NumPy optimization.
   - Add screenshot gallery and a short "what I built" breakdown.
2. Respiratory Signal Detection using HPSS and Gradient Boosting
   - Treat this as a research/ML case study, not just another card.
   - Add a methodology diagram: HPSS, feature extraction, balancing, Bayesian optimization, XGBoost/LightGBM, results.
   - Include the 92.35% result only with enough context and a source/citation.
3. First Responders Alliance
   - Add problem, team, constraints, user flows, stack, and demo link.
   - Current site only links to GitHub; add the deployed Vercel link from the repository metadata.
4. RoboWars
   - Add both GitHub and itch links.
   - Emphasize Unity, Photon PUN multiplayer, room joining, FPS controls, and mentorship-program context.
5. Game Jam Work
   - Group Veil of the Ancients and Detective Moo into a "Game Jams and Prototypes" section unless each has enough detail for a full case study.
   - Mention engine, team role, scope, assets disclosure, and what was learned.
6. ViDuo
   - Include only as "in progress" unless the implementation has advanced beyond the README's stated early-stage status.
   - It can still be useful as a product/ML roadmap artifact if clearly labeled.

## Priority 3: Replace Placeholder Articles
Replace `src/data/articles.js` placeholder posts with articles that reinforce the same evidence:

1. "Building PixNity: PyQt6, OpenCV, and Real-Time Image Filters"
2. "Respiratory Signal Detection with HPSS and Gradient Boosting"
3. "What I Learned Building a Multiplayer FPS in Unity with Photon"
4. "Designing an Emergency Response Prototype for a Hackathon"
5. "Godot Game Jam Notes: Scope, Dialogue, Combat, and Shipping"

Longer term, migrate article content from raw HTML strings to MDX or Markdown files under `content/articles/`.

## Priority 4: Improve UX and Visual Proof
1. Add project screenshots for ML projects using diagrams, notebooks, result charts, or poster images.
2. Use a consistent card model with compact metadata: role, stack, year, status, links.
3. Add filters or tabs for `Web`, `ML/Data`, `Games`, and `Research`.
4. Make the skill section less decorative and more scannable:
   - Frontend: React, Next.js, Tailwind, TypeScript.
   - Backend/Data: Node.js, Firebase, Python, Flask, MySQL.
   - ML/Research: XGBoost, LightGBM, OpenCV, NumPy, feature extraction.
   - Games/Interactive: Unity, Godot, C#, GDScript.
5. Add a compact timeline of major work from 2023 to 2026.

## Priority 5: Technical Cleanup
1. Add ESLint configuration or replace `next lint` because current Next.js versions no longer support it in the same way as older setups.
2. Remove committed or untracked `.DS_Store` files and rely on the existing `.gitignore` entry.
3. Add a typed or validated content schema for projects and articles.
4. Add link validation for external URLs.
5. Add project page generation with stable slugs.
6. Avoid `dangerouslySetInnerHTML` for article content if articles become user-authored or externally sourced.
7. Add basic accessibility checks for nav, contrast, image alt text, focus states, and mobile text layout.

## Suggested Implementation Order
1. Content data refactor: create `src/data/projects.js` and enrich project links.
2. Homepage sections: add About, Contact, Experience/Education, and stronger hero CTAs.
3. Project cards: support multiple links, metadata badges, and category filtering.
4. Articles: replace placeholders with portfolio-specific posts or draft outlines.
5. Case-study pages: add `/projects/[slug]` for the strongest 3 to 5 projects.
6. Technical hygiene: ESLint, link checks, `.DS_Store` cleanup, metadata, accessibility pass.

## Open Questions
- Confirm the exact degree/program at Jawaharlal Nehru University before publishing education details beyond the institution.
- Confirm whether MPOnline Limited should be described as current experience, internship, project work, or another role.
- Confirm whether the ISoE-2025 respiratory signal project has a paper, abstract page, poster, certificate, or repository that can be linked.
- Confirm preferred contact method and whether a resume PDF should be added to `public/`.
- Confirm whether ViDuo should be presented as active work, paused work, or omitted until more complete.

