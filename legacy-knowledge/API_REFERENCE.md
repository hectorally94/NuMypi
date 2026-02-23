# Backend API Reference

## Base URLs

| Environment | URL |
|-------------|-----|
| **Local Dev** | `http://localhost:8087/api` |
| **Production** | `https://api.munaypi.dev/api` |
| **Swagger** | `https://api.munaypi.dev/swagger-ui/index.html` |
| **Chat API** | `https://api.munaypi.dev/chat/api` (Fastify/MongoDB) |

---

## Authentication

### Google OAuth
```
POST /api/auth/google/{lang}
Body: { "idToken": "...", "platform": "flutter_web" }
Returns: { "token": "jwt", "user": {...}, "roles": [...], "groups": [...], "organisationId": "uuid" }
```

### Email/Password
```
POST /api/auth/login
Body: { "email": "...", "password": "..." }
Returns: { "token": "jwt", "user": {...}, "roles": [...], "groups": [...], "organisationId": "uuid" }
```

### JWT Structure
```
Header: Authorization: Bearer {token}

Claims: {
  sub: "user-uuid",
  email: "user@email.com",
  username: "username",
  roles: ["SuperAdmins", "EntityAdmin", "Teacher", ...],
  groups: ["SuperAdmins", "Mentor"],
  organisationId: "uuid",
  exp: 1771932724  // 24h
}
```

---

## CRITICAL: Multi-Tenant Rule

**Every API call MUST include entity context:**

```
GET  /api/contents/entity/{entityId}        // List by entity
POST /api/contents  { "entityId": "uuid" }  // Create with entity
PUT  /api/contents/{id}  { "entityId": "uuid" }  // Update with entity
```

---

## Standard CRUD Pattern (all 83+ entities)

```
GET    /api/{entity-plural}                    // List all
GET    /api/{entity-plural}/{id}               // Get by ID
GET    /api/{entity-plural}/entity/{entityId}  // Filter by entity
POST   /api/{entity-plural}                    // Create (returns 201)
PUT    /api/{entity-plural}/{id}               // Update (returns 200)
DELETE /api/{entity-plural}/{id}               // Delete (returns 204)
```

---

## Endpoints by Category

### Organization & Users
```
/api/entities                     # Entity Organizations
/api/entity-organisations         # Entity Organisation Details
/api/entity-categories            # Entity Categories
/api/entity-units                 # Entity Units (sub-divisions)
/api/organisation-users           # Organisation Users
/api/constellations               # Constellations (org groups)
```

### Educational Structure
```
/api/education-stages             # Education Stages (elementary, secondary...)
/api/education-grades             # Grades within stages
/api/education-grade-aliases      # Grade aliases
/api/education-paths              # Education Paths
/api/academic-years               # Academic Years
/api/academic-levels              # Academic Levels
```

### Programs & Modules
```
/api/programs                     # Programs (courses)
/api/program-levels               # Levels within programs
/api/modules                      # Modules (units within content)
/api/module-globals               # Module global settings
/api/spaces                       # Spaces (sections within modules)
```

### Content Management
```
/api/contents                     # Main Content
/api/content-details              # Content metadata
/api/content-settings             # Content configuration
/api/content-tags                 # Content tagging
/api/content-media                # Media files
/api/content-transcripts          # Transcriptions
/api/content-types                # Content type classification
/api/content-categories           # Content categories
/api/content-complement-types     # Complement types
```

### Content Extensions
```
/api/content-event-refs           # Event references
/api/content-live-slots           # Live broadcast scheduling
/api/content-issue-resolutions    # Issue resolution
/api/content-practice-guides      # Practice guides
/api/content-lexicon-entries      # Lexicon links
/api/content-rituals              # Ritual links
```

### Containers (Class Sections)
```
/api/containers                   # Containers (class groups)
/api/container-instances          # Container instances (sections)
/api/container-instance-modules   # Module assignments
/api/container-categories         # Container categories
```

### Exercises & Quizzes
```
/api/exercises                    # Exercises
/api/exercise-content-links       # Exercise -> Content links
/api/exercise-checklist-items     # Checklist items
/api/quizzes                      # Quizzes
/api/quizz-content-links          # Quiz -> Content links
```

### Andean Wisdom Domain
```
/api/spirits                      # Spirits
/api/symbols                      # Symbols
/api/archetypes                   # Archetypes
/api/lexicon-entries              # Dictionary entries
/api/rituals                      # Rituals
/api/instruments                  # Sacred instruments
/api/origins                      # Geographic origins
/api/regions                      # Regions
/api/daily-applications           # Daily applications
/api/reading-resources            # Reading resources
/api/solutions                    # Solutions
```

### Content Links (Junction Tables)
```
/api/spirit-content-links
/api/symbol-content-links
/api/archetype-content-links
/api/lexicon-content-links
/api/instrument-content-links
/api/origin-content-links
/api/region-content-links
/api/ritual-content-links
/api/daily-application-content-links
/api/reading-content-links
/api/solution-content-links
```

### Student Progress
```
/api/student-sessions             # Sessions
/api/student-content-interactions # Interactions
/api/student-exercise-attempts    # Exercise attempts
/api/student-practice-maps        # Practice maps
/api/student-daily-app-logs       # Daily app logs
```

### Config & Dictionaries
```
/api/legacy-languages             # Languages (PATCH, not PUT)
/api/tags                         # Global tags
/api/tag-types                    # Tag types
/api/tag-namespaces               # Tag namespaces
/api/resource-types               # Resource types
/api/resource-category-with-org   # Resource categories (org-scoped)
/api/resource-group-with-org      # Resource groups (org-scoped)
/api/resource-theme-with-org      # Resource themes (org-scoped)
/api/form-status-types            # Form status types
/api/form-categories              # Form categories
/api/calendar-event-types         # Event types
```

### AI & Analytics
```
/api/ai/transcription             # Transcription analysis
/api/ia-suggestions               # IA suggestions
/api/ai-model-performances        # Model metrics
/api/ai-prediction-outcomes       # Prediction outcomes
```

---

## Translation Pattern (CRITICAL)

**26+ entities have translation tables.** Two-step save:

**Step 1: Save base entity**
```
POST /api/contents
{ "entityId": "uuid", "name": "English Name", ... }
```

**Step 2: Save translations**
```
PUT /api/content-translations
{
  "contentId": "uuid",
  "translations": [
    { "language": "fr", "name": "Nom", "description": "..." },
    { "language": "es", "name": "Nombre", "description": "..." }
  ]
}
```

**Supported languages**: `en`, `es`, `fr`, `zh`, `qu` (Quechua), `ay` (Aymara)
**Always lowercase** — never `EN` or `FR`

---

## Error Responses

```json
{
  "error": "ENTITY_NOT_FOUND",
  "message": "Entity with ID {id} not found",
  "timestamp": "2026-02-23T10:30:00Z"
}
```

| Status | Meaning |
|--------|---------|
| 200 | Success (GET, PUT) |
| 201 | Created (POST) |
| 204 | Deleted (DELETE) |
| 400 | Bad request / validation error |
| 401 | Unauthorized (missing/expired JWT) |
| 404 | Entity not found |
| 500 | Server error |
