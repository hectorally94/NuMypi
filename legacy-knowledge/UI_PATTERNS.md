# UI Patterns — Navigation, Screens & Components

## Navigation Structure (Sidebar)

```
MUNAYPI (All Users)
├── Dashboard

GLOBAL (SuperAdmin)
├── Education
├── Languages
├── Constellations
├── Content Categories
├── Entity Categories
├── Referentiels (Hub)
└── Ontologies

ORGANIZATION (SuperAdmin, EntityAdmin)
├── Organisation

USER MANAGEMENT (SuperAdmin)
├── User Management

TEACHING (SuperAdmin, EntityAdmin, Teacher)
├── Dashboard
├── Contents
├── Containers
└── Container Instances

STUDENT (All Users)
├── Student

SOCIAL (All Users)
├── Social Hub

BILLING (SuperAdmin)
├── Payments / Subscriptions

ANALYTICS (SuperAdmin, EntityAdmin)
├── Overview / Reports

SYSTEM (SuperAdmin)
├── Progress Tracker
├── Project Tracker
└── Project Tracker All
```

**Role-based visibility**: SuperAdmin sees everything. Items have `visibleForGroups` array checked against JWT `groups` claim.

---

## Screen Types

### 1. Hub Screen (Grid of Cards)
Entry point for a feature area. Shows clickable cards.

```
React equivalent:
- Grid layout with Card components
- Each card: icon + title + subtitle + onClick → navigate
- Responsive: 3 cols desktop, 2 tablet, 1 mobile
```

### 2. List Screen (Data Table)
Shows all items for an entity with search, sort, filter.

```
React equivalent:
- TanStack Table with sorting, filtering, pagination
- Search bar at top
- Create button (opens form)
- Row click → detail or edit panel
- Pull-to-refresh / auto-refetch
```

### 3. Form Screen (Create/Edit)
Centered form with validation.

```
React equivalent:
- React Hook Form + Zod schema
- Max-width 720px, centered
- Cancel + Save buttons (+ optional Save & New)
- Form sections with cards
- Dropdown selects for FK relationships (fetch parent entity list)
```

### 4. Detail Screen (Tabs)
Single entity with multiple tab sections.

```
React equivalent:
- Tabs component (shadcn/ui)
- Example: Content has 8 tabs:
  General | Availability | Access | Translation | Resources | Links | Storyboard | Timeline
```

### 5. Panel/Modal (Slide-in Edit)
Side panel for quick edit without leaving list.

```
React equivalent:
- Sheet/Drawer component (shadcn/ui)
- Slides in from right
- Contains form
- On success: close panel + refetch list
```

---

## Layout Structure

```
┌─────────────────────────────────────────────────────┐
│ AppBar (logo, search, theme toggle, user menu)       │
├──────────┬──────────────────────────────────────────┤
│ Sidebar  │ Content Area                              │
│ 240px    │ (max-width: 900-1440px responsive)        │
│          │                                           │
│ Groups   │  [Hub / List / Form / Detail]             │
│  Items   │                                           │
│          │                                           │
│ Collapse │                                           │
│ to 72px  │                                           │
└──────────┴──────────────────────────────────────────┘
```

**Breakpoints**:
- `>= 2000px` → content max 1440px
- `>= 1700px` → content max 1280px
- `>= 1400px` → content max 1100px
- `< 1400px` → content max 900px
- `< 1024px` → sidebar collapses

---

## Translation Editing UI Pattern

For entities with translations (47 of 94):

```
┌─────────────────────────────────────────┐
│ Edit Constellation                       │
│                                         │
│ Language: [EN ▼] [ES] [FR]              │  ← tab or dropdown
│                                         │
│ Name:        [Andean Wisdom________]    │  ← changes per language
│ Description: [Ancient knowledge...__]   │  ← changes per language
│                                         │
│ Code:        [ANDEAN_01___________]     │  ← same for all languages
│ Active:      [✓]                        │  ← same for all languages
│                                         │
│          [Cancel]  [Save]               │
└─────────────────────────────────────────┘
```

**Implementation**:
1. Load entity + all translations in one call
2. Store in `Record<string, { name, description }>` keyed by lang code
3. Tab/dropdown switches displayed language
4. On save: PUT entity + PUT translations (TWO API calls)

---

## Design Tokens

### Colors
```css
/* Light */
--primary: #0056D2;
--secondary: #6B7280;
--surface: #F8FAFC;
--surface-alt: #E2E8F0;

/* Dark */
--bg: #0F172A;
--surface-dark: #1E293B;
--card-dark: #334155;
```

### Typography
```css
font-family: 'Manrope', sans-serif;
font-weights: 300, 400, 500, 600, 700;
base: 14px / 1.5;
```

### Spacing
```css
--padding-sm: 8px;
--padding-md: 16px;
--padding-lg: 24px;
--sidebar-width: 240px;
--sidebar-collapsed: 72px;
```

---

## Generic CRUD Hook Pattern (React)

```typescript
// hooks/useCrud.ts
function useCrud<T>(endpoint: string, entityId?: string) {
  const list = useQuery({
    queryKey: [endpoint, entityId],
    queryFn: () => api.get(`${endpoint}/entity/${entityId}`),
  });

  const create = useMutation({
    mutationFn: (data: Partial<T>) => api.post(endpoint, { ...data, entityId }),
    onSuccess: () => queryClient.invalidateQueries({ queryKey: [endpoint] }),
  });

  const update = useMutation({
    mutationFn: ({ id, data }: { id: string; data: Partial<T> }) =>
      api.put(`${endpoint}/${id}`, { ...data, entityId }),
    onSuccess: () => queryClient.invalidateQueries({ queryKey: [endpoint] }),
  });

  const remove = useMutation({
    mutationFn: (id: string) => api.delete(`${endpoint}/${id}`),
    onSuccess: () => queryClient.invalidateQueries({ queryKey: [endpoint] }),
  });

  return { list, create, update, remove };
}

// Usage:
const { list, create, update, remove } = useCrud<Language>('/api/legacy-languages');
```
