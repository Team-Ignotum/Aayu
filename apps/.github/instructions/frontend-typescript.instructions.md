---
applyTo: "web/src/**/*.ts,web/src/**/*.tsx"
---

- Follow `apps/web/AGENTS.md` and consult the relevant installed Next.js documentation in `apps/web/node_modules/next/dist/docs/` before changing framework code.
- Preserve the App Router layout and route groups. Default to Server Components; use `"use client"` only for client state, events, effects, or browser APIs.
- Reuse components under `apps/web/src/components/` and utilities under `apps/web/src/lib/`; verify a component's actual API before using it.
- Follow `apps/docs/DESIGN_SYSTEM_GUIDELINES.MD`, the tokens in `src/app/globals.css`, and the shared components under `src/components/ui/`.
- Do not assume an API client, backend contract, or authentication flow exists. Verify current data sources and handle errors explicitly.
- Validate frontend changes with the narrowest applicable CI checks from `apps/web`: lint, TypeScript, and build as appropriate.
