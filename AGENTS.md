# Repository Guidelines

## Project Structure & Module Organization
This repository is an Astro content site for Agent interview materials. Route files live in `src/pages`, including dynamic pages under `src/pages/questions`, `src/pages/articles`, `src/pages/topics`, and `src/pages/tags`. Reusable UI belongs in `src/components`, shared layout wrappers in `src/layouts`, and helpers in `src/lib`. Content is stored as Markdown in `src/content/questions`, `src/content/articles`, and `src/content/topics`, with schemas enforced by `src/content.config.ts`. Site-wide metadata lives in `src/config/site.ts`. Writing templates and publishing SOPs are in `docs/process`. Treat `dist/` as generated output and do not edit it by hand.

## Build, Test, and Development Commands
Use Node `>=20.12.0` locally.

- `npm install`: install project dependencies.
- `npm run dev`: start the Astro dev server for local editing.
- `npm run check`: run Astro and TypeScript validation, including content schema checks.
- `npm run build`: produce a production build in `dist/`.
- `npm run preview`: serve the built site locally for final review.

For contributor validation, run `npm run check && npm run build` before opening a PR.

## Coding Style & Naming Conventions
Follow the existing code style: 2-space indentation, ES modules, and double quotes in TypeScript and Astro files. Use `PascalCase` for component and layout filenames such as `QuestionCard.astro`, and `camelCase` for exported helpers. Content filenames should be kebab-case slugs like `workflow-vs-agent.md`. Keep Markdown frontmatter aligned with the schema and the templates in `docs/process/question-template.md` and `docs/process/article-template.md`.

## Testing Guidelines
There is no separate automated test suite yet. The minimum quality gate is:

- `npm run check` for schema and type validation.
- `npm run build` to catch route, rendering, or content integration issues.
- `npm run preview` for spot-checking page layout and generated links when UI or content structure changes.

## Commit & Pull Request Guidelines
The repository currently has no established commit history, so use short, imperative messages and prefer Conventional Commit prefixes, for example `feat: add memory topic page` or `docs: update article template`. PRs should summarize scope, mention affected content collections or routes, note any config changes, and include screenshots for visible UI changes. If deployment behavior changes, call out updates related to `.github/workflows/deploy.yml`, `SITE_URL`, or `BASE_PATH`.
