---
applyTo: "api/**/*.prisma,api/prisma/migrations/**"
---

- No Prisma schema, migration history, PostgreSQL configuration, or ORM dependency was found in the audited repository.
- Do not introduce Prisma/PostgreSQL or create models based solely on this instruction's file scope; first confirm the requested persistence choice and inspect existing database configuration.
- When a schema exists, preserve its real relations, constraints, naming, and migration history. Inspect all affected callers before changing fields.
- Explain migration and deployment implications before schema changes. Use non-destructive validation; never reset or modify production data without explicit approval.
- Do not fabricate fields, SQL behavior, environment variables, or Prisma commands. Verify the installed version and project scripts first.
