# Project memory

## Product intent & audience

- Project is a website (Vite + React) whose main goal this turn was to install dependencies and show a working preview; no deeper product intent inferred yet.

## Brand personality & voice

- Not yet inferred.

## Visual design & UX direction

- Not yet inferred.

## Decisions, constraints & rationale

- Use **bun** as package manager (project has `bun.lock`); npm fails with an internal resolver loop on peer dependencies for this project.
- Environment cannot run a long-lived dev server or a browser; verify health via production build + test suite instead.
- Production build passes; test suite: 23 tests, all passing — treat as current green baseline.

## Open questions & assumptions

- Bolt's preview server should work now that dependencies are installed; assume healthy unless user reports otherwise.
- Actual product purpose, audience, branding, and design direction still unknown.