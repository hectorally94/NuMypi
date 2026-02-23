# Legacy Knowledge — From Flutter/Spring Boot to React

> Extracted from the existing NuAyPi monorepo (265 DB tables, 83 CRUD entities, 50+ ViewModels)
> Purpose: Accelerate React MVP by reusing proven patterns and avoiding past mistakes

## Files

| File | What It Contains |
|------|-----------------|
| `API_REFERENCE.md` | All backend endpoints, auth flow, JWT structure, multi-tenant rules |
| `ENTITY_MAP.md` | 94 entities across 12 tiers with dependencies and translation flags |
| `UI_PATTERNS.md` | Navigation structure, screen types, component patterns, design tokens |
| `LESSONS_LEARNED.md` | Critical bugs, anti-patterns, and rules learned from Flutter development |
| `TECH_STACK.md` | Recommended React tech stack for the MVP |

## Quick Start for React Developer

1. Read `TECH_STACK.md` first — pick your tools
2. Read `API_REFERENCE.md` — understand the backend you're connecting to
3. Read `ENTITY_MAP.md` — understand the 94 entities and their relationships
4. Read `UI_PATTERNS.md` — understand what screens to build and how
5. Read `LESSONS_LEARNED.md` — avoid repeating mistakes

## Backend is LIVE

- **API**: https://api.munaypi.dev/api
- **Swagger**: https://api.munaypi.dev/swagger-ui/index.html
- **Auth**: JWT via Google OAuth or email/password
- **DB**: PostgreSQL, 265 tables, `ddl-auto=none`
