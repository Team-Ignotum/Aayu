---
name: testing-debugging
description: Use when diagnosing an Aayu bug or test/build failure, reproducing behavior, choosing validation commands, or adding focused regression coverage.
---

# Aayu testing and debugging

## Workflow
1. Capture the exact symptom, reproduction steps, expected behavior, and relevant error output.
2. Trace the failing path from its entrypoint through state/data transformations to the observed result; inspect only directly related callers and tests.
3. Form a root-cause hypothesis from evidence, then test it with the narrowest available check before editing.
4. Make a focused fix and add a regression test only if an established test runner and suitable location exist.
5. Re-run the failing check and adjacent relevant validation; report command, result, and any unverified behavior.

## Aayu validation facts
- The frontend CI runs `npm run lint`, `npx tsc --noEmit`, and `npm run build` with `apps/web` as the working directory.
- `apps/api/tests` currently contains only an empty package initializer; Python requirement files and API source files are empty. No Python runner or test convention is established.
- `apps/web/src/app/ci-test/page.tsx` is an application route, not evidence of an automated test suite.

## Anti-hallucination
- Do not claim a bug is reproduced without a reproduction or test result.
- Do not invent test files, test scripts, fixtures, or backend commands; inspect manifests and CI first.
- Separate pre-existing failures from regressions caused by the patch.
