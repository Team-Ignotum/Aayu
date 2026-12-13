---
name: backend-prisma-postgres
description: Use only when a task explicitly involves backend TypeScript, Prisma schemas or migrations, PostgreSQL persistence, or database access in Aayu.
---

# Backend and database workflow

## Current repository status
The audited `apps/api` is a Python-shaped scaffold with empty implementation and dependency files. No backend TypeScript, Prisma schema, migrations, PostgreSQL configuration, or database access convention was found. Do not interpret this skill's name as evidence that those technologies are installed or selected.

## Workflow
1. Locate and inspect the actual schema, migrations, connection configuration, access layer, and callers before designing a change.
2. Verify package versions and established migration commands from manifests, lockfiles, and CI. If the requested technology or contract is absent, identify that gap before creating architecture.
3. Preserve existing constraints, relations, and migration history. Make schema and code changes together only when explicitly required, and explain migration implications.
4. Validate inputs and enforce authorization on the server using a verified project pattern; never rely on client-side checks.
5. Use non-destructive validation first. Never reset a database or alter production data without explicit approval.

## Validation and anti-hallucination
- Validate with the repository's actual type checks, tests, and migration-status tooling once they exist.
- Do not invent Prisma models, SQL columns, endpoints, environment variables, auth rules, or migration commands.
- If no schema or database config exists, report that limitation instead of generating a speculative schema.
