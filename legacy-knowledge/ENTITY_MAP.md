# Entity Map — 94 Entities Across 12 Tiers

## Summary

| Metric | Count |
|--------|-------|
| Total Entities | 94 |
| With Translation Tables | 47 |
| Without Translation Tables | 47 |
| Total DB Tables | 265 |
| History/Audit Tables | ~12 |

---

## TIER 0 — Foundation Roots (7 entities)
No FK dependencies — create these first.

| Entity | Endpoint | Translation | Notes |
|--------|----------|:-----------:|-------|
| Language | `/api/legacy-languages` | - | PATCH only, PK is code not UUID |
| Constellation | `/api/constellations` | T | Organization groups |
| Space | `/api/spaces` | T | Module sections |
| ContentType | `/api/content-types` | T | Content classification |
| ContentCategory | `/api/content-categories` | T | Content categories |
| EducationStage | `/api/education-stages` | T | Elementary, secondary... |
| EntityCategory | `/api/entity-categories` | T | Entity classification |

## TIER 1 — Configuration & Taxonomy (10 entities)
No FK dependencies — system-wide config.

| Entity | Endpoint | Translation | Notes |
|--------|----------|:-----------:|-------|
| Tag | `/api/tags` | T | Global taxonomy |
| TagType | `/api/tag-types` | T | Tag classification |
| TagNamespace | `/api/tag-namespaces` | - | Tag grouping |
| Category | `/api/categories` | T | Generic categories |
| ResourceType | `/api/resource-types` | T | Resource classification |
| EventType | `/api/calendar-event-types` | - | Calendar events |
| FormStatusType | `/api/form-status-types` | T | Form statuses |
| FormCategory | `/api/form-categories` | T | Form groups |
| ContentComplementType | `/api/content-complement-types` | T | Complement types |
| Subject | `/api/subjects` | T | Academic subjects |

## TIER 2 — First Dependencies (7 entities)

| Entity | Endpoint | Translation | Depends On |
|--------|----------|:-----------:|------------|
| EntityOrganisation | `/api/entity-organisations` | T | Constellation |
| EducationGrade | `/api/education-grades` | T | EducationStage |
| EducationGradeAlias | `/api/education-grade-aliases` | T | EducationGrade |
| SubCategory | `/api/sub-categories` | T | Category |
| FormUsageType | `/api/form-usage-types` | - | FormCategory |
| Resource | `/api/resources` | - | ResourceType |
| ContainerCategory | `/api/container-categories` | T | (root) |

## TIER 3 — Organization Infrastructure (8 entities)

| Entity | Endpoint | Translation | Depends On |
|--------|----------|:-----------:|------------|
| EntityUnit | `/api/entity-units` | T | EntityOrganisation, EntityCategory |
| OrganisationUser | `/api/organisation-users` | - | EntityOrganisation |
| AcademicYear | `/api/academic-years` | - | EntityOrganisation |
| AcademicLevel | `/api/academic-levels` | - | EntityOrganisation |
| Program | `/api/programs` | T | EntityOrganisation |
| EducationPath | `/api/education-paths` | T | EducationGradeAlias, EntityOrganisation |
| ResourceCategoryWithOrg | `/api/resource-category-with-org` | - | EntityOrganisation |
| Cycle | `/api/cycles` | - | EntityOrganisation |

## TIER 4 — Program & Content Creation (5 entities)

| Entity | Endpoint | Translation | Depends On |
|--------|----------|:-----------:|------------|
| ProgramLevel | `/api/program-levels` | T | Program |
| Content | `/api/contents` | T | EntityOrganisation, ContentType |
| Module | `/api/modules` | T | Content |
| ResourceGroupWithOrg | `/api/resource-group-with-org` | - | ResourceCategoryWithOrg |
| ResourceThemeWithOrg | `/api/resource-theme-with-org` | - | ResourceGroupWithOrg |

## TIER 5 — Container Convergence (5 entities) ★

| Entity | Endpoint | Translation | Depends On |
|--------|----------|:-----------:|------------|
| **Container** | `/api/containers` | - | **Program + ProgramLevel + EducationPath + EntityOrganisation** (4 FKs!) |
| ContainerInstance | `/api/container-instances` | - | Container |
| ContainerInstanceModule | `/api/container-instance-modules` | - | ContainerInstance, Module |
| ContentTag | `/api/content-tags` | - | Content, Tag |
| ModuleGlobal | `/api/module-globals` | T | Module |

## TIER 6 — Content Extensions (8 entities)

| Entity | Endpoint | Translation | Depends On |
|--------|----------|:-----------:|------------|
| ContentDetails | `/api/content-details` | - | Content |
| ContentSettings | `/api/content-settings` | - | Content |
| ContentTranscript | `/api/content-transcripts` | - | Content |
| ContentEventRef | `/api/content-event-refs` | - | Content |
| ContentLiveSlot | `/api/content-live-slots` | - | Content |
| ContentIssueResolution | `/api/content-issue-resolutions` | - | Content |
| ContentPracticeGuide | `/api/content-practice-guides` | - | Content |
| ContentLexiconEntry | `/api/content-lexicon-entries` | T | Content |

## TIER 7 — Exercise & Quiz (7 entities)

| Entity | Endpoint | Translation | Depends On |
|--------|----------|:-----------:|------------|
| Exercise | `/api/exercises` | T | EntityOrganisation |
| ExerciseContentLink | `/api/exercise-content-links` | - | Exercise, Content, Module |
| ExerciseChecklistItem | `/api/exercise-checklist-items` | T | Exercise |
| Quizz | `/api/quizzes` | T | EntityOrganisation |
| QuizzQuestion | `/api/quizz-questions` | T | Quizz |
| QuizzContentLink | `/api/quizz-content-links` | - | Quizz, Content, Module |
| QuizzAnswer | `/api/quizz-answers` | T | QuizzQuestion |

## TIER 8 — Andean Wisdom Entities (11 entities)
All depend on EntityOrganisation. All have translations.

| Entity | Endpoint |
|--------|----------|
| Spirit | `/api/spirits` |
| Symbol | `/api/symbols` |
| Archetype | `/api/archetypes` |
| LexiconEntry | `/api/lexicon-entries` |
| Ritual | `/api/rituals` |
| Instrument | `/api/instruments` |
| Origin | `/api/origins` |
| Region | `/api/regions` |
| DailyApplication | `/api/daily-applications` |
| ReadingResource | `/api/reading-resources` |
| Solution | `/api/solutions` |

## TIER 9 — Content Links (11 junction tables)
All link an Andean entity to Content. No translations (except LexiconContentLink).

| Entity | Endpoint | Depends On |
|--------|----------|------------|
| SpiritContentLink | `/api/spirit-content-links` | Spirit, Content |
| SymbolContentLink | `/api/symbol-content-links` | Symbol, Content |
| ArchetypeContentLink | `/api/archetype-content-links` | Archetype, Content |
| LexiconContentLink | `/api/lexicon-content-links` | LexiconEntry, Content |
| InstrumentContentLink | `/api/instrument-content-links` | Instrument, Content |
| OriginContentLink | `/api/origin-content-links` | Origin, Content |
| RegionContentLink | `/api/region-content-links` | Region, Content |
| RitualContentLink | `/api/ritual-content-links` | Ritual, Content |
| DailyAppContentLink | `/api/daily-application-content-links` | DailyApplication, Content |
| ReadingContentLink | `/api/reading-content-links` | ReadingResource, Content |
| SolutionContentLink | `/api/solution-content-links` | Solution, Content |

## TIER 10 — Student Learning (5 entities)
No translations.

| Entity | Endpoint | Depends On |
|--------|----------|------------|
| StudentEnrollment | `/api/student-enrollments` | Content |
| StudentModuleProgress | `/api/student-module-progress` | Module, StudentEnrollment |
| StudentQuizzAttempt | `/api/student-quizz-attempts` | Quizz, Content |
| StudentExerciseAttempt | `/api/student-exercise-attempts` | Exercise |
| StudentSpaceProgress | `/api/student-space-progress` | Space |

## TIER 11 — Ontology & Dictionaries (10 entities)

| Entity | Endpoint | Translation | Depends On |
|--------|----------|:-----------:|------------|
| OntologyFamily | `/api/ontology-families` | T | (root) |
| OntologyConcept | `/api/ontology-concepts` | T | (root) |
| TransformationLevel | `/api/transformation-levels` | T | (root) |
| TransformationLevelDomain | `/api/transformation-level-domains` | - | TransformationLevel |
| ArchetypeLevelDico | `/api/archetype-level-dicos` | - | (root, PK: code) |
| SpiritAxis | `/api/spirit-axes` | - | (root) |
| SpiritTypeDico | `/api/spirit-type-dicos` | - | (root, PK: code) |
| SpiritPlaneDico | `/api/spirit-plane-dicos` | - | (root, PK: code) |
| SpiritPolarityDico | `/api/spirit-polarity-dicos` | - | (root, PK: code) |
| TemporalTag | `/api/temporal-tags` | - | (root) |

---

## Key Dependency Chains

```
Program Chain:    Language → Constellation → EntityOrganisation → Program → ProgramLevel
Education Chain:  EducationStage → EducationGrade → GradeAlias → EducationPath
Content Chain:    EntityOrganisation + ContentType → Content → Module → Spaces
Container:        Program + ProgramLevel + EducationPath + EntityOrganisation → Container (convergence!)
Andean Chain:     EntityOrganisation → Spirit/Symbol/Archetype/etc → ContentLinks → Content
Student Chain:    Content → StudentEnrollment → StudentModuleProgress
```
