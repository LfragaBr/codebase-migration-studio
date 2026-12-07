# Project memory

## Product intent & audience

- Vite + React website; no deeper product intent inferred yet.

## Brand personality & voice

- Not yet inferred.

## Visual design & UX direction

- Not yet inferred.

## Decisions, constraints & rationale

- Environment cannot run a long-lived dev server or a browser; verify health via production build + test suite instead.
- npm fails with an internal resolver loop on peer dependencies; fixed project-wide by adding an `.npmrc` with `legacy-peer-deps=true` so Bolt's default `npm install` (run before the preview server starts) succeeds without manual flags.
- `vite.config.ts` and `package.json` are correct; do not manually set port/host — Bolt injects them automatically.
- "Working on it" stuck preview was caused by the npm install failure, not the Vite config.
- Production build passes; test suite: 23 tests, all passing — treat as current green baseline.

## Open questions & assumptions

- Preview should now load after `.npmrc` fix; follow up if user still reports "Working on it".
- Actual product purpose, audience, branding, and design direction still unknown.