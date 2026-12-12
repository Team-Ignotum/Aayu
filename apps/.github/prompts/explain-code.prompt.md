---
name: explain-code
description: Explain Aayu code or a data flow using verified source, with clear boundaries between implementation and assumptions.
---

# Explain code

## Question
Name the symbol, files, behavior, or flow to explain:

## Workflow
1. Locate the requested code and inspect its direct callers, dependencies, and relevant types.
2. Explain what happens in execution order, including inputs, outputs, side effects, and error paths that are present in source.
3. Link important statements to concrete files/symbols and distinguish verified behavior from inferred intent.
4. Call out missing backend, data, auth, persistence, or test details rather than filling gaps with assumptions.
5. Keep the explanation scoped to the question; do not modify files.
