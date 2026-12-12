---
name: ml-statistics-engine
description: Use when implementing or debugging Python statistical analysis, feature processing, model training, evaluation, or inference in Aayu's API/ML areas.
---

# Aayu Python ML and statistics workflow

## Current repository status
`apps/api/app/ml`, `apps/api/app/services`, and related Python modules exist as empty scaffolding. `requirements.txt`, `requirements-ml.txt`, and the API test package are also empty; no numerical or ML library, pipeline, or evaluation convention is currently verified.

## Workflow
1. Inspect the actual dataset contract, Python environment/dependency files, source modules, and tests before selecting libraries or changing a pipeline.
2. Trace the full preprocessing-to-evaluation path. Verify feature types, missing-data behavior, split strategy, target definition, and leakage risks from real inputs and code.
3. Keep data transformations and statistical assumptions explicit and reproducible; do not silently change preprocessing, metrics, thresholds, or randomization.
4. For healthcare-related outputs, describe statistical/model results accurately and do not present them as clinical decisions or validated medical advice without evidence.
5. Add focused tests for meaningful edge cases only after identifying the project's test runner and data-safe fixture conventions.

## Validation and anti-hallucination
- Verify imports and versions against the actual Python environment; empty requirements files do not establish installed packages.
- Do not invent datasets, feature names, model architectures, statistical guarantees, or clinical validity.
- Report unavailable data, dependencies, and test infrastructure as blockers or uncertainty.
