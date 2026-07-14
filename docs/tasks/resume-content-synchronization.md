# Resume Content Synchronization

## Objective
Sync portfolio-visible copy with the Master Resume (`Devansh Master Resume.pdf`) so the site content reflects the same work history, project scope, and certifications.

## Plan
1. Extract structured sections from the provided resume: education, experience, skills, projects, certifications.
2. Update the shared portfolio data source used by About, Experience, Projects, and article/scroll pages.
3. Refresh key section copy to keep wording consistent with resume priorities (AI Engineer / SDE direction, project-first proof).
4. Record all documentation updates in `docs/tasks.md` and `docs/CHANGELOG.md`.

## Resources/Links
- `src/data/projects.js`
- `src/components/About/index.jsx`
- `src/components/ScrollNarrative/index.jsx`
- `src/components/Projects/` (as rendered source of truth for content changes)
- `/Users/aetheclipse/Documents/Resume_Application_Hub/Resume/Devansh Master Resume.pdf`

## Output/Results
- Updated experiences, education, certifications, and project entries in `src/data/projects.js` from resume content.
- Added a resume-backed project entry for the Void Bot multimodal RAG assistant.
- Updated About and narrative copy to reflect resume-grade positioning around AI engineering and shipped software.
