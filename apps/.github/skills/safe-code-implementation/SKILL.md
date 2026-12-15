---
name: safe-code-implementation
description: Use when implementing or modifying Aayu application code and the change must stay minimal, preserve existing work, and be grounded in verified repository behavior.
---

# Safe implementation workflow

1. Translate the request into observable behavior and identify the owning files and callers.
2. Read the current implementation, applicable path instructions, nearby patterns, and the relevant dependency/API documentation.
3. Confirm whether the behavior already exists and distinguish production code from mocks, demos, and placeholders.
4. Make the smallest coherent change; reuse local components and utilities, preserve public contracts, and avoid unrelated cleanup or dependencies.
5. Add focused tests only for changed behavior when a test framework exists; otherwise state the validation gap and run the narrowest available check.

## Aayu-specific guardrails
- Preserve unrelated local changes and inspect the current diff before touching a file with existing edits.
- Frontend visual changes must use the tokens and components in `apps/docs/DESIGN_SYSTEM_GUIDELINES.MD`, `apps/web/src/app/globals.css`, and `apps/web/src/components/ui/`.
- The audited API, database, and Python ML areas are scaffolds; do not fill architectural gaps by assumption.

## Anti-hallucination and validation
- Verify names, imports, signatures, packages, and behavior in source before referencing them.
- Do not use placeholders or success-shaped fallbacks to conceal missing behavior.
- Run and report checks that cover the actual change; never claim an unexecuted check passed.
