# Lessons Learned — Mistakes to Avoid in React

> Extracted from 3+ weeks of Flutter development. These are real bugs that cost hours.

---

## API & Backend

1. **Backend runs on port 8087** (not 8088). Always check.
2. **`ddl-auto=none`** — tables must be created manually via SQL. Hibernate does NOT auto-create.
3. **Language entity uses PATCH** (not PUT) — the only entity with this exception.
4. **EntityUnit.category_id is UUID** in DB but EntityCategory PK is Long — mismatch requires raw column mapping.
5. **Always kill old Java processes** before restarting: `ps aux | grep java`
6. **Backend requires env vars**: `DB_URL`, `DB_USERNAME`, `DB_PASSWORD` (defaults in application.properties are wrong).
7. **Translation language codes MUST be lowercase**: `en`, `es`, `fr` — NEVER `EN` or `FR`.

## Multi-Tenant

8. **EVERY entity-scoped API call needs `entityId`** — forgetting this returns wrong data silently.
9. **Separate API clients for separate backends**: Spring Boot API vs Chat/Fastify API. Don't mix base URLs.

## Translation Pattern

10. **Two API calls to save translatable entities**: First save the entity, THEN PUT the translations. If you only do one call, translations are lost silently.
11. **Load ALL translations into a map** (`{ en: {...}, es: {...}, fr: {...} }`), switch languages from the map, don't refetch on each language switch.
12. **Force component re-render on language switch** — use a key that includes the language code (React: `key={lang}` on the form component).

## UI / UX

13. **Never cache JS files long-term for Flutter/React web** — service workers + immutable cache headers = users stuck on old code forever. Always set `no-cache` for `.js`, `index.html`, `version.json`.
14. **Forms must return success signal** — when closing a create/edit form, return `true` so the parent list knows to refresh.
15. **Check `mounted` before state updates** — in Flutter this was `if (!mounted) return;`. In React, use cleanup in `useEffect` or abort controllers for async operations.
16. **Max form width 720px** — wider forms are hard to read. Center them.
17. **Responsive sidebar**: 240px default, collapse to icon-only (72px) on screens < 1024px.

## Data Model

18. **Freezed/model fields MUST match backend Response fields exactly** — one missing field = data lost silently. In React/TypeScript, define interfaces that match the API response exactly.
19. **shared_core repos: URL path must match backend @RequestMapping exactly** — `/api/legacy-languages` not `/api/languages`.
20. **Container has 4 FK dependencies** — it's the most complex entity. Program + ProgramLevel + EducationPath + EntityOrganisation all must exist first.

## Deployment

21. **Nginx cache-busting headers are CRITICAL** for web apps:
    - `no-cache` for: `index.html`, all `.js`, `version.json`, `manifest.json`
    - `7d cache` for: images, fonts, CSS
22. **Always `flutter clean` / `rm -rf dist`** before production builds.
23. **VPS deployment**: Clean old files BEFORE uploading new ones (`rm -rf /var/www/site/*` then `scp`).

## Architecture

24. **Don't over-engineer** — 3 similar lines of code is better than a premature abstraction.
25. **Generic CRUD pattern works for 80% of entities** — build one generic hook/component, then customize only the special cases.
26. **Hub screens (grid of cards) are the entry point** — don't dump users into a data table. Show them a navigation hub first.
27. **Role-based visibility is simple** — just check if user's `groups` array includes the required group. SuperAdmin bypasses all checks.
