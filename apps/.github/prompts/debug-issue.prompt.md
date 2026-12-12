---
name: debug-issue
description: Diagnose an Aayu issue from reproducible evidence, trace its root cause, and verify a focused fix.
---

# Debug an issue

## Issue and evidence
Describe the symptom, steps to reproduce, expected result, actual result, and logs:

## Workflow
1. Reproduce the issue or identify what evidence is missing; do not claim reproduction without evidence.
2. Trace the failing path through the relevant source and tests, following actual data and state changes.
3. State a root-cause hypothesis and the smallest check that can confirm or reject it.
4. Make a minimal fix only after confirming the cause; add a focused regression test if an established test harness exists.
5. Re-run relevant checks and report commands, results, remaining uncertainty, and any pre-existing failures.
