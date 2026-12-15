# Aayu Copilot Instructions

## Repository map
- `apps/web` is the Next.js App Router frontend (Next.js 16.4.6, React 19.3); its package manifest and lockfile are in that directory.
- `apps/api` is a Python-shaped scaffold. Its API, ML, graph, dependency, and test files are currently empty; do not infer a running backend or installed Python stack.
- `apps/docs/DESIGN_SYSTEM_GUIDELINES.MD` and the frontend's `src/app/globals.css` and `src/components/ui/` define the current UI design authority.
- No Prisma schema, migration, database configuration, implemented API/auth convention, or automated test suite was found. Re-check the relevant files before relying on this snapshot.

## Working rules
- Treat the checked-in source and its current dependencies as authoritative. Inspect only the files needed for the task; verify symbols, API shapes, versions, and conventions before using them. Mark unknowns instead of fabricating details.
- Make the smallest change that solves the requested problem. Reuse existing components and utilities; do not add dependencies, architecture layers, or unrelated refactors without a demonstrated need.
- For frontend work, follow `apps/web/AGENTS.md` and consult the relevant version-matched documentation under `apps/web/node_modules/next/dist/docs/` before changing Next.js code.
- Protect secrets and patient data. Validate untrusted inputs and follow verified server-side authorization patterns; client-side checks are not authorization. Do not make clinical claims unsupported by the implementation.
- Do not create or alter database schemas, migrations, production data, or persistence choices based on assumptions. Confirm the existing schema and migration strategy first.
- Preserve unrelated and uncommitted changes. Do not commit, push, reset, rebase, or discard work unless explicitly asked.
- Validate the changed behavior with the narrowest applicable checks. The frontend CI runs `npm run lint`, `npx tsc --noEmit`, and `npm run build` from `apps/web`. No Python test command or test suite is configured in the audited scaffold; identify an established runner before using one.

## Implementation workflow
1. Restate the outcome and inspect only the relevant implementation, instructions, and tests.
2. Identify dependencies and unresolved design or data questions; ask when a decision cannot be safely inferred.
3. Make the smallest coherent change and keep directly dependent call sites consistent.
4. Run relevant validation, report exact results, and distinguish verified behavior from remaining uncertainty.
