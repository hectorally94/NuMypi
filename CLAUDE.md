# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Repository Purpose

This is the **documentation and specification repository** for **NuAyPi** — a transformational education platform. It contains no source code. The repository holds canonical PRD documents, course transcriptions, translation instructions, and structured course summaries (fiches RESUMER) that define the platform's architecture and pedagogical content.

## Key Files

### Canonical Architecture
- **PRD_CONSOLIDATED_V2.md** — The **canonical, authoritative** Product Requirements Document (v2.0, 2026-01-15). Single source of truth for the entire NuAyPi system: hierarchy, governance, territories, spaces, repositories, IA, tech stack, DB strategy, phases.
- **PRD_COURSE_DATA_DISTRIBUTION_5_TERRITOIRES.md** — Canonical mapping of the 18-rubric course structure across the 5 Territories for both Teacher and Student sides. Includes concrete examples from Module 3 and development phase priorities.

### Translation & Content Production
- **Instruction pour la traduction et fiche Resumer – V3 Enrichie (munay Pi) – 2026-02-23.md** — Production guidelines for RESUMER fiches. Defines the V3 Enrichie structure (18 rubrics), writing rules, and the distinction between ritual / exercise / daily application. Key reference for content creation workflow.

### Course Transcriptions (Module 3 — Pampamissayoq to Altomissayoq)
Raw class transcriptions by Claudia Rodriguez:
- **Transcripcion M3.C1.FR.md** — Class 1: Interaction with spiritual beings, channeling, biological preparation, inner world creation
- **Transcripcion M3.C2.FR.md** — Class 2: Karpays (initiations), levels of Missayuq, energetic impregnation, order vs decree
- **Transcripcion M3.C3.FR.md** — Class 3: SICO protocol (emotional resolution), authority over spirits, collective rituals

### Structured Summaries (Fiches RESUMER — V3 Enrichie)
Processed fiches following the 18-rubric structure:
- **Transcripcion M3.C1.FR.RESUMER.md** — FR summary: "Apprendre a impregner l'intention et ordonner le vivant"
- **Transcripcion M3.C2.FR.RESUMER.md** — FR summary: "Impregner, ordonner et capturer : l'autorite operative du Pampamissayoq"
- **Transcripcion M3.C2.ES.RESUMER.md** — ES translation of C2 summary
- **Transcripcion M3.C3.FR.RESUMER.md** — FR summary: "Ordonner les esprits et preparer la biologie a l'autorite vibratoire"
- **Transcripcion M3.C3.ES.RESUMER.md** — ES translation of C3 summary

## Core Concepts

**NuAyPi is not an LMS or course platform** — it is a "sacred container for transformation" (sacred = intentional, protected, non-trivial; not religious). The architecture is universally applicable to any transformation domain, with Andean cosmovision as its first instantiation.

### 6-Level Multi-Tenant Hierarchy
```
PLATFORM (SuperAdmin) → CONSTELLATION (knowledge universe)
  → ORGANISATION (governance) → ENTITY (school)
    → MODULE (pedagogical unit) → CONTENT (course)
```

Governance rule: "SuperAdmin defines POSSIBLE → Entity defines ACTIVATED → Teacher OPERATES → Student USES." Inheritance is strictly top-down; no upward override.

### 5 Territories (Paired Teacher/Student)
| # | Teacher (Element / Verb) | Student (Essence / Alias) | Quechua |
|---|---|---|---|
| T1 | Wind / Observer (Pachaq Qhaway) | ORIENTATION / Explorer | Pacha |
| T2 | Fire / Forger (Llank'ay Kamachiq) | ENGAGEMENT / Agir | Llankay |
| T3 | Earth / Relier (Munay Tinkuy) | LIEN / Relier | Munay |
| T4 | Water / Clarifier (Yachay Apay) | SAVOIR VIVANT / Comprendre | Yachay |
| T5 | Cosmos / Accompagner (Runa Yanapay) | IDENTITE / Devenir | Runa/Noqankani |

Classification principle: **by gesture (geste), not by screen**. A same object can appear in multiple territories, but each action belongs to exactly one.

### 18 Rubrics per Course (V3 Enrichie)
1. Title, 2. Short summary, 3. Long summary (pedagogical axes), 4. Origins, 5. Regions, 6. Lexicon, 7. Spirits, 8. Instruments, 9. Symbols, 10. Archetypes, 11. Readings, 12. Rituals, 13. Exercises, 14. Daily Application, 15. Resolution, 16. Tags, 17. Quiz, 18. Editorial Status

Each rubric maps to a primary Territory (Teacher side) with optional secondary. Key distribution:
- **FORGER** (T2): creates content — titles, summaries, lexicon definitions, rituals, exercises, quiz, resolution, editorial status
- **RELIER** (T3): connects to ecosystem — origins, regions, readings, tags, repository links
- **OBSERVER** (T1): read-only — statistics, quiz results, weak signals
- **CLARIFIER** (T4): post-experience reformulations, conceptual bridges
- **ACCOMPAGNER** (T5): ritual integration tracking, passage recognition

Student side: ORIENTATION receives titles/summaries, ENGAGEMENT receives practice rubrics, SAVOIR VIVANT receives all repositories, LIEN is emergent (never pre-filled), IDENTITE receives reflectionUser traces.

### 8 Non-Negotiable Principles (Rules in Marble)
- **P1** — Governance Foundation: SuperAdmin→Entity→Teacher→Student chain
- **P2** — Unidirectional Inheritance: top-down only, no upward override
- **P3** — IA as Mirror: reads, reformulates, suggests — never decides
- **P4** — Entity Isolation: no cross-tenant data leakage
- **P5** — Progressive Revelation: nothing available immediately, everything earned
- **P6** — Spaces = Personal Book: cannot be created/deleted/locked by Entity or Teacher
- **P7** — No Mission: mission is emergent coherence via the Triad (Depuis ou / Par ou / Jusqu'ou)
- **P8** — No Dark Patterns: no autoplay, respect accessibility

### Key Distinctions
- **Ritual vs Exercise vs Daily Application**: A ritual is a codified, repeatable sequence with opening/closing. An exercise develops a specific measurable competence (may be multi-day). A daily application integrates learning into everyday life (decisions, speech, relationships).
- **Order vs Decree**: An order is direct and immediate. A decree is slower, inscribed in conscious/preconscious, requires controlled vibrational frequency.
- **Paqo vs Layka**: Harmonious growth vs destructive growth — power is never neutral.
- **Catalogue vs Instance**: Catalogue = what is possible (SuperAdmin). Instance = what is activated and operated (Entity + Teacher).

### Content Production Workflow
Transcription → Translation (adapted, never literal) → RESUMER fiche (V3, 18 rubrics) → Mapping to Territories → Integration into platform. Quechua words stay untranslated in parentheses. Language must be clear, embodied, non-academic.

### Exercise Structure (V3 Architecture-Compatible)
Each exercise must specify: identification (code, title, type), competence worked, temporality (one-time/multi-day/recurring with day-by-day breakdown), intra-day recurrence, integration structure (intention/state before/after/observation/intensity 0-10), and validation method. This enables automatic agenda generation, progress tracking, and reflectionUser structuring.

## Planned Tech Stack (from PRD)

The actual codebase is in a separate repository. The PRD specifies:
- **Backend:** Spring Boot 3.x (core domain), Flask+Python (AI/ML/NLP), Fastify/Node.js (real-time chat/social)
- **Frontend:** React+Vite (web SPA), Flutter (mobile, offline-first)
- **Data:** PostgreSQL (structure/governance/permissions), MongoDB (content/social/IA profiles, sharding key: `{orgId:1, createdAt:1}`), Redis (sessions/cache/pub-sub)
- **Identity:** Keycloak (multi-tenant SSO, realms per constellation, fine-grained permissions)
- **Messaging:** RabbitMQ/Kafka (event bus), Spring Cloud Gateway (API gateway)
- **Storage:** MinIO/S3 (media files)

## Languages

Documents are primarily in **French**, with content in **FR, ES, EN, and QU** (Quechua romanized). Quechua terms are never translated — they remain in parentheses. Translation must be adapted (culturally meaningful), never literal. Each Entity owns its primary language; translations are controlled by the Organisation (Hub & Spoke model) or autonomous (Federated).

## Module 3 Context (Current Content)

All transcriptions and summaries in this repository cover **Module 3: Pampamissayoq to Altomissayoq** (spiritual sphere), authored by Claudia Rodriguez. Key themes:
- **C1**: Spiritual being interaction, channeling preparation, Homo luminous concept, inner world creation (30+ repetitions exercise)
- **C2**: Karpay initiations, Pampamissayoq authority, energetic impregnation techniques, order/decree distinction, vibrational frequency modulation
- **C3**: SICO protocol (Sensation→Intention→Conscience→Ouverture→Synthese), authority over spirits (Apu Taqeyoq), biological preparation (monatomic gold/silver, crystals), Paqo vs Layka distinction

Key vocabulary: Pampamissayoq, Altomissayoq, Paqo, Layka, Karpay, Apu, Missa, Despacho, Noqankani, Kuraq Akulleq.
