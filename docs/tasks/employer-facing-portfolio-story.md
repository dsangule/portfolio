# Employer-Facing Portfolio Story

## Objective
Refine the portfolio so it reads like a public hiring-facing website: clear, confident, easy to navigate, and focused on Devansh Sangule's project knowledge without exposing internal research-note wording.

## Plan
1. Remove public-site phrasing that mentions vault notes, planning notes, portfolio treatment, or what a project "should" become.
2. Rewrite project summaries, descriptions, highlights, article labels, and navigation copy in employer-facing language.
3. Improve the page story from first impression to project evidence to skills and experience without overcrowding.
4. Keep technical specificity available progressively through project detail pages.
5. Run lint, build, browser QA, and graphify update after code changes.

## Resources/Links
- Homepage components: `src/components/Hero`, `src/components/About`, `src/components/Projects`, `src/components/Experience`
- Project data: `src/data/projects.js`
- Article data and page: `src/data/articles.js`, `src/app/articles/page.jsx`

## Output/Results
- Removed internal/source-process language from public portfolio copy in `src/data/projects.js` and `src/data/articles.js`.
- Rewrote project descriptions in employer-facing language that emphasizes systems built, technical decisions, and outcomes.
- Renamed public article navigation to "Case Studies" and changed the hero CTA from "Read notes" to "Read case studies".
- Changed the project section heading from "Project Lab" to "Selected Work" while keeping the animated project-signal visual.
- Added a concise three-step story in the About section: start with the user, work through the system, ship visible proof.
- Reduced project-card density with line clamping and moved deeper technical detail to individual project pages.
- Verified with `npm run lint`, `npm run build`, graphify update, in-app browser DOM checks, and Playwright fallback screenshots after the in-app screenshot capture timed out.
