---
name: review-code
description: Review an Aayu change for concrete correctness, security, data-integrity, and maintainability issues without making edits.
---

# Review code

## Change to review
Specify the diff, files, or commit:

## Workflow
1. Read the complete relevant diff and enough surrounding code to verify behavior and callers.
2. Check for concrete regressions, security/privacy risks, data-integrity issues, and missing validation against established project conventions.
3. Report only actionable findings, ordered by severity, with file/line references, impact, and a concise rationale.
4. Distinguish verified defects from questions or assumptions. If there are no findings, say so and note any validation limits.
5. Do not edit files or repeat stylistic preferences as defects.
