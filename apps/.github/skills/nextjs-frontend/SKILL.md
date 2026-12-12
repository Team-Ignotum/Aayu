---
name: nextjs-frontend
description: Use when editing Aayu's `apps/web` Next.js routes, React components, styling, navigation, or frontend data flow.
---

# Aayu frontend workflow

1. Inspect the target route and its direct components, relevant shared UI, and current package/configuration before changing behavior.
2. Follow `apps/web/AGENTS.md`; this project requires version-matched Next.js guidance from `apps/web/node_modules/next/dist/docs/` before Next.js code changes.
3. Preserve the App Router structure in `apps/web/src/app`, including the existing `(platform)` route group. Keep shared UI in the existing component areas unless the local feature pattern shows otherwise.
4. Keep pages as Server Components by default; add `"use client"` only where state, event handlers, effects, or browser-only APIs require it. Check client/server boundaries when moving code.
5. Use existing shared controls and Aayu design tokens. Read `apps/docs/DESIGN_SYSTEM_GUIDELINES.MD` before styling changes; do not create a parallel palette or component system.
6. Trace actual data sources. The audited frontend has no established API client/auth flow; demo and mock data are not production contracts.

## Validation
- Run the relevant frontend CI checks from `apps/web`: `npm run lint`, `npx tsc --noEmit`, and, for build-affecting changes, `npm run build`.
- Check keyboard access, labels, empty/error states, and responsive behavior when changing interactive UI.

## Anti-hallucination
- Verify framework APIs against the installed Next.js docs and installed package versions.
- Do not invent route handlers, cache behavior, server actions, API clients, auth, or data contracts.
