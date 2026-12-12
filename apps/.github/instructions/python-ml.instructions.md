---
applyTo: "api/**/*.py"
---

- The current API and ML Python modules, dependency files, and test package are empty scaffolding. Verify the actual interpreter, dependencies, inputs, and test runner before relying on any package or convention.
- Trace preprocessing, feature selection, target handling, splits, metrics, and inference through real source. Make leakage-sensitive or statistical choices explicit; do not infer them from module names.
- Validate untrusted inputs at the application boundary and avoid logging secrets or identifiable patient data.
- Keep statistical and ML claims limited to what the implemented data and evaluation support; do not present model output as a clinical decision.
- Add focused tests only after confirming the project's test framework and safe fixture conventions. Report unavailable infrastructure honestly.
