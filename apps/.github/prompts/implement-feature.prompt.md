---
name: implement-feature
description: Implement a requested Aayu feature with a small, source-grounded change and relevant verification.
---

# Implement a feature

## Request
Describe the feature, expected behavior, and acceptance criteria:

## Workflow
1. Identify the affected application and inspect only its relevant implementation, callers, local instructions, and tests.
2. Summarize the existing data flow and conventions; call out missing contracts or decisions before assuming them.
3. Propose the smallest coherent change, including files and behavior that should remain unchanged.
4. Implement the change without unrelated refactoring or new dependencies.
5. Run the narrowest relevant tests/checks and report exact outcomes, changed files, and unresolved limitations.
