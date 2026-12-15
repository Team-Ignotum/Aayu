---
name: codebase-architecture
description: Use when a task crosses Aayu applications, when deciding where code belongs, or when API, authentication, persistence, or module boundaries must be verified before implementation.
---

# Aayu architecture orientation

## Verified map
- `apps/web` contains the Next.js App Router UI under `src/app`, shared components under `src/components`, and utilities under `src/lib`.
- `apps/api` has a Python package-shaped scaffold (`app/api`, `app/ml`, `app/graph`, and related folders), but its current source and requirement files are empty.
- `apps/docs/DESIGN_SYSTEM_GUIDELINES.MD` is the frontend styling authority. Frontend CI is described in `.github/workflows/design-system-compliance.yml`.
- No implemented API contract, authentication flow, database schema, Prisma setup, or backend tests were present in the audit. These are unknowns, not implied future choices.

## Workflow
1. Identify the smallest relevant route, feature, service, and shared utility set from the request; inspect those files and their direct callers.
2. Trace the actual data path across applications. Separate present UI behavior, mocks, and placeholders from implemented backend behavior.
3. Check applicable `AGENTS.md`, package manifests, CI workflows, and authoritative design docs before proposing a boundary or dependency.
4. If the task requires a missing API, database, auth, or ML decision, state the gap and ask for the needed decision rather than defining a new architecture implicitly.

## Validation
- Confirm claims against source and configuration, not folder names or screen labels.
- Run only checks relevant to changed applications; use the commands recorded in their manifests/CI.
- Report unknown or unimplemented layers explicitly.

## Anti-hallucination
- Do not infer backend functionality from the Python directory structure or infer a GNN from UI labels.
- Do not invent endpoint names, payloads, database fields, auth providers, or deployment services.
- Cite the concrete source/configuration used when describing architecture.
