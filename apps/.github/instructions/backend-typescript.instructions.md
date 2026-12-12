---
applyTo: "api/**/*.ts,api/**/*.tsx"
---

- No backend TypeScript implementation or dependency manifest was found in the audited repository; `apps/api` is currently a Python-shaped scaffold.
- Do not introduce TypeScript, a server framework, endpoints, or a new boundary to fill that gap without an explicit requirement and verified design decision.
- If TypeScript backend files are added, inspect their actual package manifest, runtime, route/service patterns, error handling, validation, and authorization before extending them.
- Validate external input and enforce access checks server-side using established project patterns; do not invent auth behavior.
- Use only real tests and commands available for the introduced backend; report missing infrastructure instead of claiming validation.
