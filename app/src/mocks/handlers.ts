// =============================================================================
// MSW Handlers — Mock all 83+ NuAyPi backend endpoints
// Enable: import { worker } from './browser' then worker.start()
// Disable: just don't import it — zero impact on production
// =============================================================================

import { http, HttpResponse } from 'msw'

const API = 'https://api.munaypi.dev/api'

// ---------------------------------------------------------------------------
// Helper: generate mock entity
// ---------------------------------------------------------------------------
const uuid = () => crypto.randomUUID()
const now = () => new Date().toISOString()

function mockEntity(overrides: Record<string, unknown> = {}) {
  return {
    id: uuid(),
    code: `CODE_${Math.random().toString(36).slice(2, 6).toUpperCase()}`,
    name: 'Mock Entity',
    description: 'Auto-generated mock',
    active: true,
    createdAt: now(),
    updatedAt: now(),
    ...overrides,
  }
}

function mockList(name: string, count = 5) {
  return Array.from({ length: count }, (_, i) =>
    mockEntity({ name: `${name} ${i + 1}` })
  )
}

function mockTranslations(entityId: string) {
  return {
    entityId,
    translations: [
      { language: 'en', name: 'English Name', description: 'English desc' },
      { language: 'es', name: 'Nombre Español', description: 'Desc español' },
      { language: 'fr', name: 'Nom Français', description: 'Desc français' },
    ],
  }
}

// ---------------------------------------------------------------------------
// Generic CRUD handler factory
// ---------------------------------------------------------------------------
function crud(endpoint: string, entityName: string) {
  const store = new Map<string, Record<string, unknown>>()
  // Seed initial data
  mockList(entityName).forEach((e) => store.set(e.id as string, e))

  return [
    // List all
    http.get(`${API}/${endpoint}`, () => {
      return HttpResponse.json(Array.from(store.values()))
    }),

    // Get by entity (multi-tenant)
    http.get(`${API}/${endpoint}/entity/:entityId`, () => {
      return HttpResponse.json(Array.from(store.values()))
    }),

    // Get by ID
    http.get(`${API}/${endpoint}/:id`, ({ params }) => {
      const item = store.get(params.id as string)
      if (!item) return new HttpResponse(null, { status: 404 })
      return HttpResponse.json(item)
    }),

    // Create
    http.post(`${API}/${endpoint}`, async ({ request }) => {
      const body = (await request.json()) as Record<string, unknown>
      const item = mockEntity(body)
      store.set(item.id as string, item)
      return HttpResponse.json(item, { status: 201 })
    }),

    // Update
    http.put(`${API}/${endpoint}/:id`, async ({ params, request }) => {
      const body = (await request.json()) as Record<string, unknown>
      const existing = store.get(params.id as string)
      if (!existing) return new HttpResponse(null, { status: 404 })
      const updated = { ...existing, ...body, updatedAt: now() }
      store.set(params.id as string, updated)
      return HttpResponse.json(updated)
    }),

    // Delete
    http.delete(`${API}/${endpoint}/:id`, ({ params }) => {
      store.delete(params.id as string)
      return new HttpResponse(null, { status: 204 })
    }),
  ]
}

// ---------------------------------------------------------------------------
// Translation handler factory
// ---------------------------------------------------------------------------
function translationHandler(endpoint: string) {
  return http.put(`${API}/${endpoint}`, async ({ request }) => {
    const body = await request.json()
    return HttpResponse.json(body)
  })
}

// ---------------------------------------------------------------------------
// All handlers
// ---------------------------------------------------------------------------
export const handlers = [
  // ── Auth ──
  http.post(`${API}/auth/login`, async ({ request }) => {
    const body = (await request.json()) as Record<string, string>
    return HttpResponse.json({
      token: 'mock-jwt-token-' + Date.now(),
      user: {
        id: uuid(),
        email: body.email || 'mock@munaypi.dev',
        username: body.email || 'mock@munaypi.dev',
        displayName: 'Mock User',
      },
      roles: ['SuperAdmins', 'EntityAdmin', 'Teacher'],
      groups: ['SuperAdmins'],
      organisationId: uuid(),
    })
  }),

  http.post(`${API}/auth/google/:lang`, () => {
    return HttpResponse.json({
      token: 'mock-jwt-google-' + Date.now(),
      user: { id: uuid(), email: 'google@munaypi.dev', username: 'google@munaypi.dev' },
      roles: ['SuperAdmins'],
      groups: ['SuperAdmins'],
      organisationId: uuid(),
      newUser: false,
    })
  }),

  // ── TIER 0: Foundation Roots ──
  ...crud('legacy-languages', 'Language'),
  ...crud('constellations', 'Constellation'),
  ...crud('spaces', 'Space'),
  ...crud('content-types', 'ContentType'),
  ...crud('content-categories', 'ContentCategory'),
  ...crud('education-stages', 'EducationStage'),
  ...crud('entity-categories', 'EntityCategory'),

  // ── TIER 1: Configuration & Taxonomy ──
  ...crud('tags', 'Tag'),
  ...crud('tag-types', 'TagType'),
  ...crud('tag-namespaces', 'TagNamespace'),
  ...crud('categories', 'Category'),
  ...crud('resource-types', 'ResourceType'),
  ...crud('calendar-event-types', 'EventType'),
  ...crud('form-status-types', 'FormStatusType'),
  ...crud('form-categories', 'FormCategory'),
  ...crud('content-complement-types', 'ContentComplementType'),
  ...crud('subjects', 'Subject'),

  // ── TIER 2: First Dependencies ──
  ...crud('entity-organisations', 'EntityOrganisation'),
  ...crud('education-grades', 'EducationGrade'),
  ...crud('education-grade-aliases', 'EducationGradeAlias'),
  ...crud('sub-categories', 'SubCategory'),
  ...crud('form-usage-types', 'FormUsageType'),
  ...crud('resources', 'Resource'),
  ...crud('container-categories', 'ContainerCategory'),

  // ── TIER 3: Organization Infrastructure ──
  ...crud('entity-units', 'EntityUnit'),
  ...crud('organisation-users', 'OrganisationUser'),
  ...crud('academic-years', 'AcademicYear'),
  ...crud('academic-levels', 'AcademicLevel'),
  ...crud('programs', 'Program'),
  ...crud('education-paths', 'EducationPath'),
  ...crud('resource-category-with-org', 'ResourceCategoryWithOrg'),
  ...crud('cycles', 'Cycle'),

  // ── TIER 4: Program & Content ──
  ...crud('program-levels', 'ProgramLevel'),
  ...crud('contents', 'Content'),
  ...crud('modules', 'Module'),
  ...crud('resource-group-with-org', 'ResourceGroupWithOrg'),
  ...crud('resource-theme-with-org', 'ResourceThemeWithOrg'),

  // ── TIER 5: Container Convergence ──
  ...crud('containers', 'Container'),
  ...crud('container-instances', 'ContainerInstance'),
  ...crud('container-instance-modules', 'ContainerInstanceModule'),
  ...crud('content-tags', 'ContentTag'),
  ...crud('module-globals', 'ModuleGlobal'),

  // ── TIER 6: Content Extensions ──
  ...crud('content-details', 'ContentDetails'),
  ...crud('content-settings', 'ContentSettings'),
  ...crud('content-transcripts', 'ContentTranscript'),
  ...crud('content-event-refs', 'ContentEventRef'),
  ...crud('content-live-slots', 'ContentLiveSlot'),
  ...crud('content-issue-resolutions', 'ContentIssueResolution'),
  ...crud('content-practice-guides', 'ContentPracticeGuide'),
  ...crud('content-lexicon-entries', 'ContentLexiconEntry'),

  // ── TIER 7: Exercise & Quiz ──
  ...crud('exercises', 'Exercise'),
  ...crud('exercise-content-links', 'ExerciseContentLink'),
  ...crud('exercise-checklist-items', 'ExerciseChecklistItem'),
  ...crud('quizzes', 'Quizz'),
  ...crud('quizz-questions', 'QuizzQuestion'),
  ...crud('quizz-content-links', 'QuizzContentLink'),
  ...crud('quizz-answers', 'QuizzAnswer'),

  // ── TIER 8: Andean Wisdom ──
  ...crud('spirits', 'Spirit'),
  ...crud('symbols', 'Symbol'),
  ...crud('archetypes', 'Archetype'),
  ...crud('lexicon-entries', 'LexiconEntry'),
  ...crud('rituals', 'Ritual'),
  ...crud('instruments', 'Instrument'),
  ...crud('origins', 'Origin'),
  ...crud('regions', 'Region'),
  ...crud('daily-applications', 'DailyApplication'),
  ...crud('reading-resources', 'ReadingResource'),
  ...crud('solutions', 'Solution'),

  // ── TIER 9: Content Links ──
  ...crud('spirit-content-links', 'SpiritContentLink'),
  ...crud('symbol-content-links', 'SymbolContentLink'),
  ...crud('archetype-content-links', 'ArchetypeContentLink'),
  ...crud('lexicon-content-links', 'LexiconContentLink'),
  ...crud('instrument-content-links', 'InstrumentContentLink'),
  ...crud('origin-content-links', 'OriginContentLink'),
  ...crud('region-content-links', 'RegionContentLink'),
  ...crud('ritual-content-links', 'RitualContentLink'),
  ...crud('daily-application-content-links', 'DailyAppContentLink'),
  ...crud('reading-content-links', 'ReadingContentLink'),
  ...crud('solution-content-links', 'SolutionContentLink'),

  // ── TIER 10: Student Learning ──
  ...crud('student-enrollments', 'StudentEnrollment'),
  ...crud('student-module-progress', 'StudentModuleProgress'),
  ...crud('student-quizz-attempts', 'StudentQuizzAttempt'),
  ...crud('student-exercise-attempts', 'StudentExerciseAttempt'),
  ...crud('student-space-progress', 'StudentSpaceProgress'),

  // ── TIER 11: Ontology & Dictionaries ──
  ...crud('ontology-families', 'OntologyFamily'),
  ...crud('ontology-concepts', 'OntologyConcept'),
  ...crud('transformation-levels', 'TransformationLevel'),
  ...crud('transformation-level-domains', 'TransformationLevelDomain'),
  ...crud('archetype-level-dicos', 'ArchetypeLevelDico'),
  ...crud('spirit-axes', 'SpiritAxis'),
  ...crud('spirit-type-dicos', 'SpiritTypeDico'),
  ...crud('spirit-plane-dicos', 'SpiritPlaneDico'),
  ...crud('spirit-polarity-dicos', 'SpiritPolarityDico'),
  ...crud('temporal-tags', 'TemporalTag'),

  // ── Translation endpoints (26+) ──
  translationHandler('constellation-translations'),
  translationHandler('education-stage-translations'),
  translationHandler('education-grade-translations'),
  translationHandler('education-grade-alias-translations'),
  translationHandler('content-type-translations'),
  translationHandler('content-category-translations'),
  translationHandler('entity-category-translations'),
  translationHandler('entity-organisation-translations'),
  translationHandler('program-translations'),
  translationHandler('program-level-translations'),
  translationHandler('content-translations'),
  translationHandler('module-translations'),
  translationHandler('module-global-translations'),
  translationHandler('education-path-translations'),
  translationHandler('entity-unit-translations'),
  translationHandler('exercise-translations'),
  translationHandler('quizz-translations'),
  translationHandler('quizz-question-translations'),
  translationHandler('spirit-translations'),
  translationHandler('symbol-translations'),
  translationHandler('archetype-translations'),
  translationHandler('lexicon-entry-translations'),
  translationHandler('ritual-translations'),
  translationHandler('instrument-translations'),
  translationHandler('origin-translations'),
  translationHandler('region-translations'),
]
