# Get in touch button target update

## Objective
Make the global "Get in touch" navigation button open LinkedIn instead of launching an email client.

## Plan
1. Locate the shared navbar component where the CTA button is rendered.
2. Replace the mailto target with the LinkedIn profile URL.
3. Preserve existing styling/spacing and ensure it opens in a new tab.
4. Document the change in changelog and task tracker.

## Resources/Links
- `src/components/site/Nav.jsx`
- `docs/CHANGELOG.md`
- `docs/tasks.md`

## Output/Results
- Updated navbar CTA href from `mailto:dsangule@gmail.com` to `https://in.linkedin.com/in/dsangule`.
- Added `target="_blank"` and `rel="noreferrer"` so the LinkedIn profile opens in a new tab.
- Logged the change in project changelog and task tracker.
