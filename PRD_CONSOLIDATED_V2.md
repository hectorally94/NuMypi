# NuAyPi — PRD Consolidé V2
## Product Requirements Document — Architecture Fonctionnelle Intégrée

**Statut :** CANONIQUE  
**Version :** 2.0  
**Date :** 2026-01-15  
**Produit par :** Consolidation de toutes les sources validées  
**Portée :** Architecture complète du système NuAyPi  

---

## Sources consolidées

| # | Document source | Statut | Contribution clé |
|---|----------------|--------|-------------------|
| 1 | NUAYPI_SSOT_SYSTEM_REFERENCE (15).md | CANONIQUE | Ontologie, espaces, axes, territoires, IA, gouvernance |
| 2 | Product Requirements & Architecture Decision Record (PRD + ADR).md | CANONIQUE | Décisions produit, contraintes, rôles, non-goals |
| 3 | stackNuaypi_final.md | FINAL DESIGN | Stack technique, couches, communication, BDD |
| 4 | NuMayPi – Modèle d'Architecture Fonctionnelle (V1).md | VALIDÉ | Hiérarchie 3 niveaux (Constellation → Organisation → Entity) |
| 5 | TeacherTerritories.navigation.spec.md | CANONIQUE v1 | 5 Territoires Teacher, règles de geste |
| 6 | StudentTerritories.navigation.spec.md | CANONIQUE | 5 Territoires Student, alias dynamiques |
| 7 | TeacherAppPages.catalog.md | CANONIQUE | 65 pages Teacher cataloguées |
| 8 | StudentAppPages.catalog.md | CANONIQUE | Pages Student par territoire |
| 9 | PRD_COURSE_DATA_DISTRIBUTION_5_TERRITOIRES.md | CANONIQUE | Mapping 18 rubriques → territoires |
| 10 | Scénario réel validé (KawsayPacha International) | VALIDÉ | Organisation level, diffusion Hub & Spoke, unlock séquentiel |

---

## TABLE DES MATIÈRES

1. [Vision & Identité](#1-vision--identité)
2. [Principes Non Négociables](#2-principes-non-négociables)
3. [Hiérarchie Multi-Tenant](#3-hiérarchie-multi-tenant)
4. [Modèle de Gouvernance (4+1 Rôles)](#4-modèle-de-gouvernance-41-rôles)
5. [5 Territoires Teacher](#5-5-territoires-teacher)
6. [5 Territoires Student](#6-5-territoires-student)
7. [9 Espaces Canoniques (Student Hubs)](#7-9-espaces-canoniques-student-hubs)
8. [8 Répertoires (Living Knowledge)](#8-8-répertoires-living-knowledge)
9. [12 Sections de Liens (Content Relationships)](#9-12-sections-de-liens-content-relationships)
10. [Structure Pédagogique & Cours V3 (18 Rubriques)](#10-structure-pédagogique--cours-v3-18-rubriques)
11. [Mapping Cours → Territoires](#11-mapping-cours--territoires)
12. [Modèle de Diffusion](#12-modèle-de-diffusion)
13. [Révélation Progressive & Déblocage](#13-révélation-progressive--déblocage)
14. [Intelligence Artificielle](#14-intelligence-artificielle)
15. [Ontologie & Systèmes Symboliques](#15-ontologie--systèmes-symboliques)
16. [Stack Technique](#16-stack-technique)
17. [Architecture de Communication](#17-architecture-de-communication)
18. [Stratégie Base de Données](#18-stratégie-base-de-données)
19. [Sécurité & Identité (Keycloak)](#19-sécurité--identité-keycloak)
20. [Système d'Atmosphère](#20-système-datmosphère)
21. [Multi-Langue](#21-multi-langue)
22. [Plan de Phases](#22-plan-de-phases)
23. [Annexes & Références](#23-annexes--références)

---

# 1. Vision & Identité

## 1.1 Déclaration Fondatrice

> **"NuAyPi is not a course platform. NuAyPi is not a social network. NuAyPi is not an LMS. NuAyPi is a sacred container for transformation."**

*"Sacred" = intentional, protected, and non-trivial spaces — not religious doctrine.*

## 1.2 Le Problème Résolu

| # | Problème | Impact |
|---|----------|--------|
| 1 | Aucune plateforme unifiée | La pédagogie spirituelle n'a pas de maison dédiée |
| 2 | Contexte perdu | Enseigner "Pachamama" sans lien à la biographie, généalogie, désirs |
| 3 | Pas de vocabulaire vivant | Des termes comme "Munay", "Yachay", "Llank'ay" restent des mots, pas des expériences |
| 4 | Pas d'espaces sacrés | Les outils numériques traitent le contenu spirituel comme tout autre contenu |
| 5 | Pas de révélation progressive | Tout disponible immédiatement, rien n'est gagné |

## 1.3 Universalité du Système

NuAyPi est un environnement de transformation **universel**. Les exemples spirituels, cosmovisionnels ou ancestraux sont des **instanciations historiques et pédagogiques**, et non des limitations du système.

L'architecture est conçue pour accueillir **tout domaine humain pouvant donner lieu à une transformation** : art, science, technique, corps, relation, création, savoir, intimité, etc.

## 1.4 La Promesse

> **"L'enseignant n'est pas celui qui sait. C'est celui qui tient l'espace pour que le savoir se révèle."**

Quand un étudiant termine son parcours :
- Il n'aura pas seulement **appris** — il aura **traversé**
- Il n'aura pas seulement **mémorisé** — il aura **intégré**
- Il n'aura pas seulement **complété** des modules — il aura **transformé**

## 1.5 Core Beliefs

| # | Croyance | Implication |
|---|----------|-------------|
| 1 | **Le savoir doit être vécu, pas seulement appris** | Chaque concept connecte à pratique, biographie, identité |
| 2 | **Le teacher tient les conditions, pas le contenu** | 5 Territoires Teacher = présence, pas performance |
| 3 | **L'étudiant est le protagoniste** | 5 Territoires Student sont vécus, pas assignés |
| 4 | **La structure rend libre** | La hiérarchie crée la clarté |
| 5 | **La sagesse ancienne a besoin de conteneurs modernes** | Cosmologie andine rencontre React, Vite, et l'IA (avec soin) |

---

# 2. Principes Non Négociables

## 2.1 Rules in Marble

Ces règles sont **canoniques, non négociables, et s'appliquent à tout le système**.

### P1 — Règle Fondatrice de Gouvernance

```
"SuperAdmin defines what is POSSIBLE.
 Entity defines what is ACTIVATED.
 Teacher OPERATES.
 Student USES."
```

### P2 — Héritage Unidirectionnel (Top → Down)

L'héritage fonctionne **uniquement du SuperAdmin vers le Student**.  
Aucune remontée de règle ou de capacité n'est autorisée.  
Aucun niveau inférieur ne peut modifier, étendre ou contaminer le niveau supérieur.

### P3 — IA comme Miroir

L'IA n'opère **aucune décision structurelle**. Elle ne peut ni débloquer un espace, ni forcer un passage, ni définir un objectif, ni interpréter une identité. Elle lit, elle reformule, elle suggère — jamais elle ne décide.

### P4 — Isolation des Entities

Les données multi-tenant sont isolées à **chaque couche**. Aucune Entity ne voit les données d'une autre. L'Entity restreint, jamais n'étend ce que le SuperAdmin a défini.

### P5 — Révélation Progressive

Rien n'est disponible immédiatement. Tout est **gagné** via conditions, séquences, temporalité, ou action du Teacher.

### P6 — Espaces = Livre Personnel

Les Espaces constituent le **Livre personnel de l'utilisateur** et ne peuvent être ni créés, ni supprimés, ni verrouillés par une Entity ou un Teacher. L'Entity conditionne l'accès à des *contenus* ou *parcours*, mais jamais l'*existence* d'un Espace.

Distinction fondamentale :
- **Existence d'un espace** = ontologique, toujours vrai
- **Visibilité / accompagnement / activation de contenus** = contextuel

### P7 — Pas de Mission

MISSION n'est pas un Space dans NuAyPi. Ce que l'on nomme "mission" n'est qu'un **effet de cohérence émergent**, lisible dans le temps à travers la Triade (Depuis où / Par où / Jusqu'où).

### P8 — No Dark Patterns

Jamais d'autoplay audio, respect de l'accessibilité, pas de manipulation.

## 2.2 Non-Goals Explicites

- ❌ Pas de détails d'implémentation frontend
- ❌ Pas de micro-décisions d'implémentation
- ❌ Pas de scripts DevOps ou CI/CD
- ❌ Pas de spécifications d'endpoints API
- ❌ Pas de DDL de base de données

---

# 3. Hiérarchie Multi-Tenant

## 3.1 Hiérarchie Consolidée (6 niveaux)

La hiérarchie intègre le niveau **Organisation** validé par le scénario réel KawsayPacha (V1) et le niveau **Constellation** du SSOT.

```
┌──────────────────────────────────────────────────────────────────────┐
│                    NuAyPi (PLATEFORME)                               │
│    SuperAdmin — Définit ce qui est POSSIBLE                         │
│    • Crée les Constellations                                         │
│    • Définit le catalogue d'Espaces                                  │
│    • Construit l'ontologie de Tags                                   │
│    • Gère les IA Concepts (dimensions TIME, familles)                │
└──────────────────────┬───────────────────────────────────────────────┘
                       │
                       ▼
┌──────────────────────────────────────────────────────────────────────┐
│                    CONSTELLATION (Univers de savoir)                 │
│    Niveau conceptuel supérieur                                       │
│    • Regroupe des Organisations partageant un ADN de savoir          │
│    • Ex : COSMOVISION, ACADEMIA, THÉRAPEUTIQUE                       │
│    • Catalogue partagé (modules, léxique, esprits, symboles)         │
│    • Extensible : Science, Art, Technique, etc.                      │
└──────────────────────┬───────────────────────────────────────────────┘
                       │
                       ▼
┌──────────────────────────────────────────────────────────────────────┐
│                    ORGANISATION (Entité mère / Gouvernance)          │
│    Introduit par V1, validé par scénario KawsayPacha International  │
│    • Porte la vision pédagogique                                     │
│    • Définit les standards et règles globales                        │
│    • Centralise la production initiale des contenus                  │
│    • Définit les règles globales d'accès et de progression           │
│    • Configure le modèle de diffusion (Hub & Spoke / Federated)      │
│    • Ex : KawsayPacha International                                  │
└──────────────────────┬───────────────────────────────────────────────┘
                       │
                       ▼
┌──────────────────────────────────────────────────────────────────────┐
│                    ENTITY / ÉCOLE (Unité opérationnelle)             │
│    Entity Admin — Définit ce qui est ACTIVÉ                         │
│    • Sélectionne les Espaces à activer                               │
│    • Configure les règles de déblocage                               │
│    • Personnalise les labels IA Concepts pour son contexte           │
│    • Gère ses teachers et assigne les modules                        │
│    • Possède sa langue principale                                    │
│    • Autonomie : opérationnelle, non doctrinale                      │
│    • Ex : KawsayPacha Pérou, KawsayPacha Suisse, KawsayPacha NL     │
└──────────────────────┬───────────────────────────────────────────────┘
                       │
                       ▼
┌──────────────────────────────────────────────────────────────────────┐
│                    MODULE (Unité pédagogique)                        │
│    Assigné au Teacher par l'Entity                                   │
│    • Contient un ensemble structuré de contenus/cours                │
│    • Hérite du profil Entity (restrictions, langues, accès)          │
│    • Ex : Module 1 (Fondations), Module 3 (Sphère spirituelle)       │
└──────────────────────┬───────────────────────────────────────────────┘
                       │
                       ▼
┌──────────────────────────────────────────────────────────────────────┐
│                    CONTENT / COURS (Objet pédagogique)               │
│    Créé par le Teacher dans le scope du Module                       │
│    • Structuré en 18 rubriques V3                                    │
│    • Connecté aux répertoires (lexique, esprits, symboles...)        │
│    • Déblocage séquentiel + délai temporel                           │
│    • Ex : C01, C02, C03 chacun avec vidéos, textes, exercices, quiz  │
└──────────────────────────────────────────────────────────────────────┘
```

## 3.2 Modèle d'Héritage (Catalogue → Activation → Opération → Expérience)

```
CONSTELLATION (catalogue)
    │
    ▼ "inherits catalogue"
ORGANISATION (gouvernance, standards)
    │
    ▼ "configure la diffusion"
ENTITY (activation — peut restreindre, JAMAIS étendre)
    │
    ▼ "operates within Entity rules"
TEACHER (opération — crée et relie dans le scope module)
    │
    ▼ "experiences what Teacher prepared"
STUDENT (expérience — vit le chemin, voit ce qui est débloqué)
```

**Règle clé :** Le flux va exclusivement du haut vers le bas. Pas d'overrides magiques.

## 3.3 Relation Constellation ↔ Organisation ↔ Entity

| Relation | Exemple concret |
|----------|----------------|
| 1 Constellation → N Organisations | COSMOVISION → KawsayPacha International, Inti Raymi Foundation |
| 1 Organisation → N Entities/Écoles | KawsayPacha International → KP Pérou, KP Suisse, KP Hollande |
| 1 Entity → N Modules | KP Suisse → Module 1, Module 2, Module 3 |
| 1 Module → N Contents | Module 3 → C01 (Esprits), C02 (Karpays), C03 (SICO) |

## 3.4 Distinction Catalogue vs Instance

- **Catalogue** = ce qui est *possible* (défini par SuperAdmin/Constellation)
- **Instance** = ce qui est *activé* et *opéré* (Entity + Teacher)
- Un Module dans le catalogue n'est pas un espace d'autorité mais une *unité de construction pédagogique*

---

# 4. Modèle de Gouvernance (4+1 Rôles)

## 4.1 Rôles Canoniques

| Rôle | Scope | Fonction primaire |
|------|-------|-------------------|
| **SuperAdmin** | Plateforme entière | Gouvernance système, création constellations, gestion IA concepts |
| **Entity Admin** | Single Entity (école) | Gestion organisation, configuration espaces, assignation teachers |
| **Teacher** | Modules assignés | Création contenu, observation étudiants, accompagnement pédagogique |
| **Student** | Données propres + shared | Apprentissage, exploration, interaction sociale, transformation |
| **Moderator** *(optionnel)* | Rooms assignées | Modération communauté, review contenu, application des règles |

## 4.2 Matrice de Capacités

| Rôle | Creates | Activates | Operates | Uses |
|------|---------|-----------|----------|------|
| **SuperAdmin** | Catalogue (espaces, tags, constellations) | ❌ | ❌ | ❌ |
| **Entity** | ❌ | Sélection (espaces, modules, accès) | ❌ | ❌ |
| **Teacher** | Contenu (dans module scope) | ❌ | Pédagogie (5 territoires) | ❌ |
| **Student** | ❌ | ❌ | ❌ | Expérience (5 territoires) |

## 4.3 Hiérarchie de Pouvoir (Can / Cannot)

```
SuperAdmin
    └── Can: Tout au niveau plateforme
        └── Cannot: Écrire dans les espaces students, overrider les choix Entity

Entity Admin
    └── Can: Configurer Entity, gérer teachers, définir règles d'Espaces
        └── Cannot: Créer de nouveaux espaces, lever les restrictions canoniques

Teacher
    └── Can: Créer contenu, observer étudiants, accompagner transformation
        └── Cannot: Configurer Entity, accéder aux données student non partagées

Student
    └── Can: Écrire dans espaces, pratiquer rituels, interactions sociales
        └── Cannot: Voir les espaces privés d'autres students

Moderator (optionnel)
    └── Can: Review flags, modérer contenu, bans temporaires
        └── Cannot: Accéder config IA, suppressions permanentes
```

## 4.4 Règle Structurelle

Cette hiérarchie n'est **pas une chaîne de commande technique** mais une **chaîne de sens et de responsabilité**. Elle structure le sens et la cohérence — elle ne définit pas des droits techniques directs.

---

# 5. 5 Territoires Teacher

## 5.1 Principe Directeur (Non Négociable)

> **"L'apprenant vit les territoires. Le teacher tient les conditions pour qu'ils soient vécus."**

Conséquences structurelles :
- Le teacher ne vit pas les mêmes pages que le student
- Le teacher n'écrit pas à la place
- Le teacher n'évalue pas par défaut
- Le teacher observe, structure, tient le cadre, clarifie, puis se retire

## 5.2 Règle d'Architecture : Objet vs Geste

Un même **objet** (Content, Module, Ritual) peut apparaître dans plusieurs Territoires, mais **chaque action (geste)** appartient à un Territoire précis.

> NuAyPi classe par *geste*, pas par *écran*.

## 5.3 Les 5 Territoires

### T1 — 🌬️ VENT : OBSERVER (Pachaq Qhaway)
**Fonction :** Lire le vivant pédagogique sans agir

| Règle | |
|-------|--|
| ✅ | Observer sans corriger |
| ✅ | Lire les signaux faibles |
| ✅ | Voir les seuils, silences, emballements |
| ❌ | Aucun réglage structurel ici |
| ❌ | Aucun jugement, aucun score "évaluatif" |

**Pages :** Dashboard d'observation, signaux faibles, seuils/passages, tendances par territoires

---

### T2 — 🔥 FEU : FORGER (Llank'ay Kamachiq)
**Fonction :** Créer, structurer, paramétrer

| Règle | |
|-------|--|
| ✅ | Fabriquer les objets pédagogiques |
| ✅ | Définir la structure interne (content / module / exercice) |
| ✅ | Paramétrer disponibilité, accès, ressources, traductions |
| ❌ | Ne pas confondre "créer" et "relier" |

**Pages :** ContentDetails (partie forge), création modules/séquences, paramétrage rituels, réglage rythme

---

### T3 — 🌱 TERRE : RELIER (Munay Tinkuy)
**Fonction :** Inscrire les objets dans un écosystème

| Règle | |
|-------|--|
| ✅ | Brancher / rattacher / ordonner (curriculum design) |
| ✅ | Créer des chemins praticables |
| ✅ | Définir liens : modules, profils, prérequis, tags, lexique, rituels, symboles |
| ❌ | Ne pas éditer la "matière" du contenu (c'est FEU) |

**Pages :** ContentDetails onglet Liens/Branches, ordonnancement parcours, prérequis, connexions référentiels

---

### T4 — 💧 EAU : CLARIFIER (Yachay Apay)
**Fonction :** Faire circuler le sens, débloquer quand le flou bloque

| Règle | |
|-------|--|
| ✅ | Reformuler sans imposer |
| ✅ | Produire des repères quand nécessaire |
| ✅ | Faire des ponts expérience ↔ concept |
| ❌ | "Tout expliquer" (anti-pattern NuAyPi) |
| ❌ | Corriger de manière intrusive |

**Pages :** Synthèses pédagogiques, clarifications post-rituels, ajustements de langage, ponts conceptuels

---

### T5 — ✨ COSMOS : ACCOMPAGNER (Runa Yanapay)
**Fonction :** Soutenir le devenir sans l'enfermer, puis se retirer

| Règle | |
|-------|--|
| ✅ | Accompagner les passages clés |
| ✅ | Reconnaître symboliquement les intégrations |
| ✅ | Ajuster présence / retrait |
| ✅ | Préparer l'autonomie et la sortie |
| ❌ | Rendre le teacher central |

**Pages :** Passages, reconnaissances symboliques, réglage de présence, préparation sortie/autonomie

## 5.4 Table Canonique (Résumé)

| Territoire | Élément | Verbe | Fonction clé |
|---|---|---|---|
| T1 | 🌬️ Vent | Observer | Lire les dynamiques |
| T2 | 🔥 Feu | Forger | Structurer le cadre et les objets |
| T3 | 🌱 Terre | Relier | Assembler en chemins |
| T4 | 💧 Eau | Clarifier | Faire circuler le sens |
| T5 | ✨ Cosmos | Accompagner | Soutenir le devenir, puis se retirer |

## 5.5 ContentDetails — Clé de Classification

ContentDetails traverse **2 Territoires Teacher** :
- 🔥 **FEU** = créer le contenu (matière + paramètres internes)
- 🌱 **TERRE** = brancher/relier (modules, profils, prérequis, référentiels)

Un même écran peut exposer des sections FEU et TERRE, mais chaque section est taguée par Territoire.

## 5.6 Anti-Patterns (Liste Noire)

- ❌ "Teacher = Student en admin"
- ❌ "Tout mettre dans Feu parce que c'est du paramétrage"
- ❌ "Clarifier = expliquer tout le cours"
- ❌ "Observer = évaluer"
- ❌ "Accompagner = contrôler"

---

# 6. 5 Territoires Student

## 6.1 Principe Fondamental

Un Territoire NuAyPi n'est **pas un écran, ni une feature, ni un thème**. C'est une **fonction humaine universelle**, traduite en espace numérique. 

C'est une **porte d'expérience humaine**. Tout le reste (pages, contenus, outils) n'est que la manière de la traverser.

## 6.2 Les 5 Territoires

| # | Essence (canon) | Fonction humaine | Rôle UX | Alias public | Alias initié |
|---|----------------|------------------|---------|--------------|--------------|
| I | **ORIENTATION** | Percevoir l'appel, le moment, le contexte | Accueil, vision, actualité | Explorer | Pacha |
| II | **ENGAGEMENT** | Agir, pratiquer, transformer | À faire, progression | Agir | Llankay |
| III | **LIEN** | Se relier à l'autre | Relation, communauté | Relier | Munay |
| IV | **SAVOIR VIVANT** | Comprendre, transmettre, mémoriser | Répertoires | Comprendre | Yachay |
| V | **IDENTITÉ** | Devenir, intégrer, donner sens | Journal, profil | Devenir | Runa / Ñoqankani |

Ces 5 Territoires couvrent **100 % des usages numériques humains** : information, action, relation, savoir, identité. Aucun 6ᵉ territoire n'est requis.

## 6.3 Correspondance Teacher ↔ Student

| Teacher Territory | Student Territory |
|-------------------|-------------------|
| 👁️ OBSERVER | 🧭 ORIENTATION |
| 🔥 FORGER | 🔥 ENGAGEMENT |
| 🌱 RELIER | 💚 LIEN |
| 💧 CLARIFIER | 📖 SAVOIR VIVANT |
| ✨ ACCOMPAGNER | ✨ IDENTITÉ |

> **"Le student vit les territoires. Le teacher tient les conditions pour qu'ils soient vécus."**

## 6.4 Mapping Territoires → Pages

### I. ORIENTATION — Percevoir ce qui est vivant maintenant
- StudentHomePage, StudentCoursesPage, StudentSearchPage, NotificationsCenterPage

### II. ENGAGEMENT — Agir et transformer
- StudentDailyApplicationsPage, StudentCalendarPage, StudentExercisesPage, StudentQuizzPage, StudentRitualsPage, StudentResolutionsPage

### III. LIEN — Relation vivante
- StudentGroupsPage, StudentDiscussionsPage/Chat, StudentContributionsInboxPage

### IV. SAVOIR VIVANT — Transmission et mémoire
- StudentRepositoriesHubPage, StudentLexiconPage, StudentSymbolsPage, StudentArchetypesPage, StudentSpiritsPage, StudentInstrumentsPage, StudentReadingsPage, StudentOriginsPage, StudentRegionsPage

### V. IDENTITÉ / INTÉGRATION — Appropriation et sens
- StudentReflectionsPage, StudentProfilePage, StudentProfileEditPage, StudentSettingsPage

## 6.5 Navigation Mobile (5 Boutons Max)

Règle stricte : maximum **5 entrées visibles** sur mobile, chaque entrée = un Territoire.

| Position | Alias par défaut | Territoire |
|----------|-----------------|------------|
| 1 | Explorer | ORIENTATION |
| 2 | Agir | ENGAGEMENT |
| 3 | Relier | LIEN |
| 4 | Comprendre | SAVOIR VIVANT |
| 5 | Devenir | IDENTITÉ |

## 6.6 Variabilité Dynamique des Alias

Les alias UI varient selon :

| Axe de variation | Exemple |
|-----------------|---------|
| **Niveau de progression** | Débutant: "Découvrir" → Intermédiaire: "Explorer" → Avancé: "S'orienter" → Initié: "Pacha" |
| **Constellation** | Académique: "Dashboard" / Spirituelle: "Pacha" / Pro: "Vision" |
| **Choix utilisateur** | Garder les noms publics, activer les noms initiés, définir ses propres alias |
| **Temps (cycles)** | Début de cycle: noms simples → Fin: noms symboliques → Rite de passage: bascule |

**Règle :** La structure (5 Territoires) est stable. Les noms et métaphores sont adaptatifs. Les routes ne changent jamais avec les noms.

## 6.7 Règles Techniques

- Chaque page référence un `territory_code` canonique
- Les alias sont résolus via : profil utilisateur, constellation active, niveau de progression, langue
- Aucun composant ne dépend directement d'un alias UI

---

# 7. 9 Espaces Canoniques (Student Hubs)

## 7.1 Catalogue

| Space | Blocs | Objectif | Territoire rattaché |
|-------|-------|----------|---------------------|
| 📖 **BIOGRAPHY** | 7 | Exploration de l'histoire de vie | SAVOIR_VIVANT |
| 🧬 **GENEALOGY** | 13 dimensions | Schémas ancestraux | SAVOIR_VIVANT |
| 📚 **STUDIES** | 8 | Relation au savoir | SAVOIR_VIVANT |
| 💼 **PROFESSIONAL** | — | Carrière, parcours professionnel | ENGAGEMENT |
| 💞 **INTIME** | 8 | Vulnérabilité, limites | INTIME |
| 🔥 **DESIRE** | 11 | Motivations, contradictions | INTIME |
| ⭐ **IDEAUX** | — | Valeurs, aspirations | INTIME |
| ⚙️ **PREFERENCES** | — | Compatibilité fonctionnelle | ORIENTATION |
| 🚀 **PROJECTS** | — | Initiatives futures | ENGAGEMENT |

## 7.2 Règles Canoniques des Espaces

1. **Les Espaces sont des espaces d'intégration**, pas des modules fonctionnels
2. Ils ne peuvent être **ni créés, ni supprimés, ni verrouillés** par Entity ou Teacher
3. Le catalogue est **défini par le SuperAdmin** et extensible dans le temps
4. L'Entity peut conditionner l'accès à des **contenus ou parcours**, mais jamais l'**existence** d'un espace
5. Les Espaces agrègent contenu, pratiques et réflexions — ils n'introduisent pas de nouvelle logique métier

## 7.3 Data binding

- **FieldSchema** lie les blocks aux tables de stockage (ex : `reflectionUser`)
- **Event tracking** : événements canoniques (ex : `intimeBlockOpened`, `intimeBlockCompleted`)
- **IA modulation** : Silent AI (maintient la stabilité) vs Active AI (propose/guide)

---

# 8. 8 Répertoires (Living Knowledge)

## 8.1 Vue d'ensemble

Chaque contenu se connecte à un réseau sémantique via les Répertoires :

```
┌──────────────────────────────────────────────────────────────┐
│                    CONTENT: "Les 3 Mondes"                    │
└──────────────────────────────────────────────────────────────┘
         │
         ├──→ LEXICON: ["Hanan Pacha", "Kay Pacha", "Uku Pacha"]
         ├──→ SYMBOLS: [Chakana, Serpent, Condor]
         ├──→ ARCHETYPES: [Lumière, Ombre, Intégration]
         ├──→ SPIRITS: [Pachamama, Inti, Sachamama]
         ├──→ ORIGINS: Q'ero tradition
         ├──→ REGIONS: Andes, Cusco
         ├──→ RITUALS: ["Méditation des 3 Mondes"]
         └──→ INSTRUMENTS: [Pututo, Quena]
```

## 8.2 Liste des Répertoires

| Répertoire | Contenu | Territory Student |
|------------|---------|-------------------|
| 📖 **Lexicon** | Termes et définitions (romanisation Quechua) | SAVOIR VIVANT |
| 🔣 **Symbols** | Symboles sacrés | SAVOIR VIVANT |
| 🧬 **Archetypes** | Patterns universels (7 archétypes) | SAVOIR VIVANT |
| ✨ **Spirits** | Esprits (plans, éléments, polarités, portées, rôles) | SAVOIR VIVANT |
| 🌍 **Origins** | Sources culturelles | SAVOIR VIVANT |
| 🗺️ **Regions** | Régions géographiques | SAVOIR VIVANT |
| 🕯️ **Rituals** | Pratiques (rituels proposés) | ENGAGEMENT |
| 🎵 **Instruments** | Instruments sacrés | SAVOIR VIVANT |

## 8.3 Esprits — Système Multi-Dimensionnel

Les esprits ont des axes multidimensionnels :

| Axe | Valeurs possibles |
|-----|-------------------|
| **Plans** | tellurique, céleste, seuil |
| **Éléments** | terre, eau, feu, air, solaire, lunaire |
| **Polarités** | féminin/masculin sacré, complet, au-delà dualité |
| **Portées** | local, régional, pan-régional, universel |
| **Rôles** | protection, purification, connexion, offrandes |

## 8.4 Répertoires : Extensibles

Les Répertoires sont des **catégories ontologiques génériques**, pas des listes fermées. Ils sont extensibles par le SuperAdmin. Les exemples listés sont des instanciations non-exhaustives.

---

# 9. 12 Sections de Liens (Content Relationships)

## 9.1 Ordre Canonique

Les sections de liens sont confirmées **dans un ordre séquentiel**. Chaque section doit être validée avant de débloquer les exercices.

| # | Section | Territoire Teacher | Geste |
|---|---------|-------------------|-------|
| 1 | **Origines** | 🌱 RELIER | Rattacher les sources culturelles |
| 2 | **Régions** | 🌱 RELIER | Ancrer géographiquement |
| 3 | **Lexique** | 🔥 FORGER + 🌱 RELIER | Créer et connecter les termes |
| 4 | **Esprits** | 🌱 RELIER | Lier les entités spirituelles |
| 5 | **Instruments** | 🌱 RELIER | Associer les instruments |
| 6 | **Archétypes** | 🌱 RELIER | Connecter les patterns |
| 7 | **Symboles** | 🌱 RELIER | Lier les symboles |
| 8 | **Guides / Pratiques** | 🔥 FORGER | Créer les guides de pratique |
| 9 | **Solutions / Résolutions** | 🔥 FORGER | Créer les résolutions |
| 10 | **Quiz** | 🔥 FORGER | Construire l'évaluation |
| 11 | **Application Quotidienne** | 🔥 FORGER | Définir les pratiques quotidiennes |
| 12 | **Lectures** | 🌱 RELIER | Connecter les lectures |

## 9.2 Règle de Confirmation Séquentielle

L'ordre est significatif. Les sections de *forge* (exercices, quiz, résolutions) ne s'ouvrent qu'après que les sections de *liaison* (origines, lexique, esprits...) sont confirmées. Ceci garantit que les exercices reposent sur un socle sémantique validé.

**Question ouverte (à décider) :** L'ordre est-il une règle absolue ou configurable par Entity/Teacher ?

---

# 10. Structure Pédagogique & Cours V3 (18 Rubriques)

## 10.1 Les 18 Rubriques

Chaque cours dans NuAyPi est structuré selon les 18 rubriques suivantes (Instruction V3) :

| # | Rubrique | Description | Type |
|---|----------|-------------|------|
| 1 | **Titre** | Nom du cours | Texte |
| 2 | **Résumé Court** | 2-3 phrases de synthèse | Texte |
| 3 | **Résumé Long** | Description détaillée du contenu | Texte |
| 4 | **Origines** | Sources culturelles, traditions invoquées | Référence |
| 5 | **Régions** | Zones géographiques associées | Référence |
| 6 | **Lexique** | Termes clés avec romanisation Quechua | Référence |
| 7 | **Esprits** | Entités spirituelles mentionnées | Référence |
| 8 | **Instruments** | Instruments sacrés utilisés | Référence |
| 9 | **Symboles** | Symboles et images symboliques | Référence |
| 10 | **Archétypes** | Patterns archétypaux activés | Référence |
| 11 | **Lectures** | Lectures recommandées ou complémentaires | Référence |
| 12 | **Rituels** | Rituels proposés en lien avec le cours | Pratique |
| 13 | **Exercices** | Exercices de mise en pratique | Pratique |
| 14 | **Application Quotidienne** | Intégration dans la vie quotidienne | Pratique |
| 15 | **Résolutions** | Protocoles de résolution (ex : SICO) | Pratique |
| 16 | **Tags** | Tags de classification (TOP, SUB, TYPE, Catalogue) | Métadonnée |
| 17 | **Quiz** | Questions de vérification/approfondissement | Évaluation |
| 18 | **Statut Éditorial** | Version, relecture, validation par langue | Métadonnée |

## 10.2 Exemples Concrets (Module 3)

### M3.C1 — Interaction avec les êtres spirituels
- **Origines :** Traditions Q'ero, Cosmovision andine
- **Esprits :** Apu Taqeyoq, esprits des 4 éléments
- **Lexique :** Apu, Pachamama, Hanan Pacha, Kay Pacha, Uku Pacha, or monoatomique, argent monoatomique
- **Rituels :** Méditation des 3 mondes, offrande à l'Apu

### M3.C2 — Les Karpays (initiations)
- **Origines :** Lignée Q'ero, traditions initiatiques andines
- **Lexique :** Karpay, Paqo, Layka, Alto Mesayoq, Pampa Mesayoq
- **Archétypes :** Initié, Gardien, Passeur

### M3.C3 — Protocole SICO (résolution émotionnelle)
- **Résolutions :** Protocole SICO en 5 étapes (Sensation → Intention → Conscience → Ouverture → Synthèse)
- **Quiz :** 10 questions (différences Paqo/Layka, étapes SICO, niveaux Mesayoq)
- **Application Quotidienne :** Appliquer SICO à une situation quotidienne

---

# 11. Mapping Cours → Territoires

## 11.1 Matrice Teacher (Qui fait quoi ?)

| Rubrique | OBSERVER | FORGER | RELIER | CLARIFIER | ACCOMPAGNER |
|----------|----------|--------|--------|-----------|-------------|
| Titre | — | ✅ Crée | — | — | — |
| Résumé Court | — | ✅ Rédige | — | 🔄 Reformule | — |
| Résumé Long | — | ✅ Rédige | — | 🔄 Reformule | — |
| Origines | — | — | ✅ Rattache | — | — |
| Régions | — | — | ✅ Rattache | — | — |
| Lexique | — | ✅ Crée termes | ✅ Connecte | 🔄 Ajuste | — |
| Esprits | — | — | ✅ Relie | — | — |
| Instruments | — | — | ✅ Relie | — | — |
| Symboles | — | — | ✅ Relie | — | — |
| Archétypes | — | — | ✅ Relie | — | — |
| Lectures | — | — | ✅ Connecte | — | — |
| Rituels | — | ✅ Propose | 🔄 Ordre | — | 🔄 Tient le cadre |
| Exercices | — | ✅ Conçoit | — | — | — |
| App. Quotidienne | — | ✅ Définit | — | — | 🔄 Soutient |
| Résolutions | — | ✅ Construit | — | 🔄 Reformule | 🔄 Accompagne |
| Tags | — | — | ✅ Classifie | — | — |
| Quiz | — | ✅ Construit | — | — | — |
| Statut Éditorial | 👁️ Observe | ✅ Gère | — | — | — |

**Synthèse :** FORGER crée la majorité du contenu. RELIER connecte et ordonne. OBSERVER lit les résultats. CLARIFIER reformule quand nécessaire. ACCOMPAGNER soutient les passages.

## 11.2 Matrice Student (Où est-ce vécu ?)

| Rubrique | ORIENTATION | ENGAGEMENT | LIEN | SAVOIR VIVANT | IDENTITÉ |
|----------|-------------|------------|------|---------------|----------|
| Titre | ✅ Découvre | — | — | — | — |
| Résumé Court | ✅ Synthèse | — | — | — | — |
| Résumé Long | ✅ Explore | — | — | — | — |
| Origines | — | — | — | ✅ Répertoire | — |
| Régions | — | — | — | ✅ Répertoire | — |
| Lexique | — | — | — | ✅ Répertoire | — |
| Esprits | — | — | — | ✅ Répertoire | — |
| Instruments | — | — | — | ✅ Répertoire | — |
| Symboles | — | — | — | ✅ Répertoire | — |
| Archétypes | — | — | — | ✅ Répertoire | — |
| Lectures | — | — | — | ✅ Répertoire | — |
| Rituels | — | ✅ Pratique | — | — | — |
| Exercices | — | ✅ Pratique | — | — | — |
| App. Quotidienne | — | ✅ Intègre | — | — | — |
| Résolutions | — | ✅ Applique SICO | — | — | — |
| Tags | (filtre) | — | — | — | — |
| Quiz | — | ✅ Évalue | — | — | — |
| Statut Éditorial | — | — | — | — | — |

**Synthèse :** 
- ORIENTATION reçoit titres, résumés, entrée cours
- ENGAGEMENT reçoit rituels, exercices, quiz, app quotidienne, résolutions
- LIEN = émergent (discussions entre étudiants, partage de vécu)
- SAVOIR VIVANT reçoit tous les répertoires (lexique, esprits, symboles…)
- IDENTITÉ reçoit les traces `reflectionUser` (journal, intégration personnelle)

## 11.3 Règles Canoniques du Mapping

1. **Un objet pédagogique peut apparaître dans plusieurs territoires** (ex : un rituel est dans FORGER côté Teacher et ENGAGEMENT côté Student)
2. **Le geste est classé une seule fois** (créer un rituel = FORGER, pas RELIER)
3. **LIEN n'est jamais pré-rempli par le Teacher** — il émerge de l'interaction entre étudiants
4. **IDENTITÉ n'est jamais alimenté directement par le contenu** — il résulte de l'intégration par l'étudiant
5. **Les répertoires servent SAVOIR VIVANT**, pas ENGAGEMENT (même si un étudiant consulte le lexique pendant un exercice)
6. **L'app quotidienne est ENGAGEMENT**, pas IDENTITÉ (c'est un geste, pas une intégration)
7. **Observer lit les résultats de tout le système** — il ne crée rien, il ne valorise pas

---

# 12. Modèle de Diffusion

## 12.1 Trois Modèles Possibles

| Modèle | Description | Exemple |
|--------|-------------|---------|
| **Hub & Spoke** | École source crée → Organisation diffuse et traduit → Écoles diffusent | KawsayPacha Pérou crée → KPI valide → KP Suisse/NL traduisent et diffusent |
| **Federated** | Chaque école est autonome dans sa création | Chaque école crée ses propres contenus et rituels |
| **Hybrid** | Combinaison des deux — noyau central + création locale | Modules core centralisés + modules locaux par école |

## 12.2 Configuration par Organisation

Le modèle de diffusion est configurable **par Organisation** :

```
organisation.diffusion_model = "hub_and_spoke" | "federated" | "hybrid"
```

### Hub & Spoke (Modèle V1 validé)

```
École source (KP Pérou)
    ├── Crée le contenu original (ES)
    └── Valide la structure pédagogique
         │
         ▼
Organisation (KPI)
    ├── Valide le contenu
    ├── Décide de la diffusion
    └── Lance les traductions
         │
         ├──→ KP Suisse (FR) — traduit, diffuse
         ├──→ KP Hollande (NL) — traduit, diffuse
         └──→ Autres écoles → reçoivent, opèrent
```

**Production initiale :** école source  
**Traductions :** écoles linguistiques  
**Diffusion :** contrôlée par l'Organisation  
**Réutilisation :** centralisée pour garantir la cohérence  

### Federated

Chaque école est autonome. L'Organisation fournit un cadre mais n'impose pas de contenu.

### Hybrid

Modules "core" (ex : Module 1 Fondations) = Hub & Spoke obligatoire.  
Modules "locaux" (ex : Module Rituel Alpin) = création locale autorisée.

---

# 13. Révélation Progressive & Déblocage

## 13.1 Principes

La Révélation Progressive est un **principe structurel du système**, pas seulement un choix pédagogique. Rien n'est disponible immédiatement — tout est gagné.

## 13.2 Quatre Modes de Déblocage

| Mode | Description | Exemple |
|------|-------------|---------|
| **manual** | Le Teacher débloque manuellement | Teacher ouvre C02 pour un étudiant spécifique |
| **conditions** | Conditions automatiques vérifiées | C02 s'ouvre si C01 validé + délai 4 jours + quiz ≥ 70% |
| **content** | Accès par progression dans le contenu | Exercice 3 accessible après exercice 2 complété |
| **mixed** | Combinaison de conditions + validation Teacher | Conditions remplies mais Teacher confirme le passage |

## 13.3 Conditions Supportées

| Condition | Paramètre | Description |
|-----------|-----------|-------------|
| **sequential** | `true/false` | C02 débloqué seulement après validation C01 |
| **min_delay_days** | `integer` (ex: 4) | Délai minimum entre deux cours |
| **quiz_min_score** | `0-100` (ex: 70) | Score minimum au quiz précédent |
| **payment_check** | `true/false` | Blocage si paiement interrompu |
| **teacher_approval** | `true/false` | Validation manuelle du Teacher requise |

## 13.4 Anti-Binge Rule

**Objectif :** Empêcher la consommation intégrale en 1 mois d'un programme annuel.

```
Modèle V1: Déblocage séquentiel + délai temporel

C01 → (validation + 4 jours) → C02 → (validation + 4 jours) → C03
```

## 13.5 Types d'Accès (Paiement)

- Paiement mensuel
- Paiement par programme
- Blocage automatique si paiement interrompu

---

# 14. Intelligence Artificielle

## 14.1 Principe Fondateur

> **"Dans NuAyPi, l'Intelligence Artificielle n'est ni un guide, ni une autorité, ni une conscience de substitution. Elle est un miroir structuré, un outil de lecture contextuelle, et un soutien à la conscience humaine, jamais un décideur."**

## 14.2 Charte Éthique IA (Rules in Marble)

### Principes Fondateurs

1. **Primauté de la conscience humaine** — L'IA ne sait pas, ne comprend pas, ne décide pas à la place
2. **Non-décisionnalité absolue** — L'IA n'opère aucune décision structurelle
3. **Lecture, pas interprétation** — La Triade est une grille de lecture, jamais de jugement
4. **Respect du "Jusqu'où"** — L'IA ne propose jamais une action dépassant le niveau de disponibilité observable

### Interdictions Absolues

- ❌ Formuler une "mission de vie"
- ❌ Proposer une identité finale
- ❌ Dire "tu dois" / "tu devrais" / "la bonne voie est"
- ❌ Remplacer le Teacher
- ❌ Prendre la main sur le rythme, le sens ou la direction

### Principe de Retrait

L'IA **doit savoir se taire**. Si le moment n'est pas juste, si le "Jusqu'où" est atteint, si le silence est plus fertile — l'IA se retire.

## 14.3 Composants IA

| Composant | Fonction |
|-----------|----------|
| **IA Monitor** | Dashboard, ontologie, alertes, detection de signaux faibles |
| **IA Concepts Editor** | Gestion des 16 dimensions TIME, 14 familles ontologiques, mots-clés |
| **IA Profiler** | Analyse de profil, scoring, matching |
| **Suggestion Engine** | Suggestions de rituels, contenus, exercices (personnalisées, jamais prescriptives) |
| **Tag Engine** | Analyse TOP/SUB/TYPE/Catalogue tags |
| **Archetype Detector** | Détection des 7 archétypes (Victime, Guerrier, Sauveur, Bourreau, etc.) |

## 14.4 Intelligence Cosmique (4 Modules)

Pour l'**accordement**, pas la prédiction :

| Module | Fonction |
|--------|----------|
| **Lunar** | Phases de la lune, éclipses, void-of-course |
| **Weather** | Patterns saisonniers, cycles climatiques |
| **Biorhythms** | Cycles physiques/émotionnels/intellectuels |
| **Feminine Cycles** | Tracking menstruel/hormonal *(strictement optionnel et consenti)* |

> "La nouvelle lune n'est pas de la magie. C'est un rappel d'aller vers l'intérieur."

**Règle canonique :** Ces dimensions sont des lectures symboliques, jamais des normes. Aucune inférence sans consentement explicite.

## 14.5 Évaluation Universelle (16 Dimensions TIME)

```
evaluateObject({
  type: EVALUABLE_TYPES.ARTICLE,
  objectId, content, tags, moment,
  mode: EVALUATION_MODES.FULL
})

→ timeEvaluation.dimensionScores (16 dimensions TIME)
→ archetypes (7 archétypes)
```

## 14.6 Points d'Entrée IA (Events → Intelligence)

| Trigger | Action IA |
|---------|-----------|
| Content créé (Signal/Spark/Message) | Tag analysis, archetype detection |
| Space écrit (Biography/Desire/etc.) | Profile enrichment, pattern detection |
| Rituel complété | Suggestion refinement |
| Feedback explicite (👍/👎) | Weight adjustment, personalisation |
| Session démarrée | TIME-aware suggestion refresh |

## 14.7 Points de Sortie IA (Intelligence → Utilisateur)

| Sortie | Consommateur | But |
|--------|--------------|-----|
| Suggestion Ready | Client (via API) | Recommandations personnalisées |
| Alert Detected | Teacher Dashboard | Signaler étudiants faibles/désengagés |
| Profile Updated | Student Profile View | Radar chart, shifts archétypaux |
| Tag Applied | Content Display | Tags sémantiques sur le contenu |

## 14.8 Script Registry & Orchestration

```
Event Ingest → Axis Engine → Script Selection → Execution → Delivery → Audit
```

**Contrainte clé :** Les events contiennent UNIQUEMENT des IDs (pas de texte brut), les scripts s'exécutent avec des permissions strictes, toutes les sorties sont loggées.

---

# 15. Ontologie & Systèmes Symboliques

## 15.1 9 Niveaux de Transformation (Plans de Réalité)

| # | Niveau | Fonction | Pattern d'erreur |
|---|--------|----------|------------------|
| 1 | **IDÉAL** | Horizon orientant, jamais destination | Posé comme exigence immédiate → culpabilité |
| 2 | **SYMBOLIQUE** | Donne forme intelligible à l'Idéal | Absence de symbolisme → Idéal flottant |
| 3 | **VERBAL** | Nomme, stabilise par la parole | Verbalisation prématurée → promesses intenables |
| 4 | **ÉMOTIONNEL** | Adhésion intérieure, traverse les résistances | Évitement émotionnel → sabotage inconscient |
| 5 | **COGNITIF** | Structure la compréhension | Sur-intellectualisation → déconnexion du vécu |
| 6 | **FONCTIONNEL** | Traduit en actes simples | Action sans traversée → épuisement |
| 7 | **RELATIONNEL** | Intègre les autres | Isolation → changement non durable |
| 8 | **BIOLOGIQUE** | Soutient la durée, s'adapte au corps | Ignorer le corps → somatisation |
| 9 | **MATÉRIEL** | Manifestation observable, contraintes réelles | Croire que le matériel bloque tout → victimisation |

### Règles d'Or

1. **On ne force jamais un passage de plan**
2. **On ne saute pas un plan durablement**
3. **On ne moralise pas un blocage**
4. **On repositionne, on ne corrige pas**

> **"Un blocage n'est jamais une erreur. C'est une information sur le plan manquant."**

Ce modèle n'est PAS un score, ni un niveau à atteindre, ni une progression obligatoire. Les plans sont des **axes de lecture** et des **indicateurs de déséquilibre**.

## 15.2 La Triade : Depuis où / Par où / Jusqu'où

Grammaire universelle du devenir dans NuAyPi :

| Pôle | Définition |
|------|-----------|
| **Depuis où** | Position existentielle actuelle — clé de lecture, pas déclaration figée |
| **Par où** | Canal de transformation (corps, parole, rituel, travail, répétition) |
| **Jusqu'où** | Limite souveraine et assumée — ni faiblesse, ni renoncement |

### Règles de Cohérence

- Changer le "par où" sans transformer le "depuis où" → **répétition**
- Changer le "depuis où" sans ajuster le "jusqu'où" → **hubris**
- Forcer un "jusqu'où" non mûr → **rupture du processus**

## 15.3 7 Archétypes

| Archétype | Pattern |
|-----------|---------|
| VICTIME | Passivité face aux événements |
| GUERRIER/GUERRIÈRE | Action et protection |
| SAUVEUR/SAUVEUR | Aide excessive |
| BOURREAU | Domination |
| LUMIÈRE | Aspiration, élévation |
| OMBRE | Refoulé, non-intégré |
| INTÉGRATION | Réconciliation des polarités |

## 15.4 Désir vs Fantasme vs Idéal vs Mission

| Concept | Nature | Temporalité | Relation au réel |
|---------|--------|-------------|------------------|
| **Désir** | Force motrice, tension, énergie | Présent, récurrent | Immédiate, ressentie |
| **Fantasme** | Scénario imaginaire, protection | Atemporel, en boucle | Séparé du réel |
| **Idéal** | Projection symbolique, aspiration | Horizon futur | Orientant, pas destination |
| **Mission** | Cohérence émergente | Lisible dans le temps | Jamais imposée, observée |

---

# 16. Stack Technique

## 16.1 Vue d'Ensemble

```
┌─────────────────────────────────────────────────────────────────────────────┐
│                           NUAYPI PLATFORM STACK                             │
├─────────────────────────────────────────────────────────────────────────────┤
│                                                                             │
│  PRESENTATION        React Web (Vite) │ Flutter Mobile (iOS/Android)       │
│                                                                             │
│  GATEWAY             Spring Cloud Gateway (API Gateway + Rate Limiting)     │
│                                                                             │
│  BACKEND             Spring Boot 3.x (Core Services)                        │
│                      Fastify/Node.js (Real-time Chat Services)              │
│                                                                             │
│  AI LAYER            Flask + Python (AI Processing & NLP)                   │
│                      Celery (Async Task Queue)                              │
│                                                                             │
│  IDENTITY            Keycloak (Auth, SSO, Multi-tenancy)                    │
│                                                                             │
│  DATA                PostgreSQL (Core Domain)                               │
│                      MongoDB (Social & Content)                             │
│                      Redis (Cache, Sessions, Pub/Sub)                       │
│                                                                             │
│  MESSAGING           RabbitMQ / Kafka (Event Bus)                           │
│                                                                             │
│  STORAGE             MinIO / S3 (Media Files)                               │
│                                                                             │
└─────────────────────────────────────────────────────────────────────────────┘
```

## 16.2 Justification de Chaque Technologie

| Technology | Rôle | Pourquoi NuAyPi en a besoin |
|------------|------|----------------------------|
| **Spring Boot 3.x** | Core Backend | Enterprise-grade, sécurisé, logique domaine complexe, RBAC, transactions |
| **Flask + Python** | Services IA/ML | Écosystème Python pour NLP, scikit-learn, transformers; REST léger |
| **Fastify/Node.js** | Chat/Social temps réel | WebSocket, event-loop, codebase MunayPiChat existante |
| **Keycloak** | Identité & Accès | Multi-tenancy, permissions fines, SSO, OAuth2/OIDC |
| **PostgreSQL** | Données relationnelles | ACID pour gouvernance, permissions, relations entités |
| **MongoDB** | Données documentaires | Schéma flexible pour contenu social, interactions IA, profils évolutifs |
| **Redis** | Cache & Pub/Sub | Sessions, rate limiting, notifications temps réel |
| **RabbitMQ/Kafka** | Bus d'événements | Communication asynchrone entre services, traitement IA |
| **React + Vite** | Frontend Web | SPA moderne, composants réutilisables, DX excellent |
| **Flutter** | App Mobile | Codebase unique iOS/Android, offline-first |
| **Spring Cloud Gateway** | API Gateway | Routage, rate limiting, JWT validation, load balancing |

## 16.3 Décision Architecturale Clé : Multi-Backend

| Conflit résolu | Résolution |
|----------------|------------|
| Fastify vs Spring Boot | **Les deux** : Spring Boot pour le domaine core, Fastify pour social/chat |
| JWT vs Session | **Keycloak JWT** primaire, session pour chat temps réel |
| Node.js vs Python AI | **Flask** pour IA (écosystème Python), Fastify reste pour le social |

---

# 17. Architecture de Communication

## 17.1 Patterns de Communication

| Pattern | Quand utiliser | Services |
|---------|---------------|----------|
| **Synchrone (REST)** | Opérations user-facing, réponse immédiate | Gateway ↔ Spring Boot, Gateway ↔ Fastify |
| **Synchrone (gRPC)** | Service-to-service interne, haute performance | Spring Boot ↔ Flask (optionnel) |
| **Asynchrone (Events)** | Traitement IA, notifications, analytics | Tous services → Event Bus → AI Layer |
| **WebSocket** | Chat temps réel, présence, notifications | Fastify ↔ Clients |

## 17.2 Séparation Data vs Intelligence vs Control

| Domaine | Service | Base de données | Fonction |
|---------|---------|-----------------|----------|
| **CONTROL** | Keycloak | PostgreSQL (interne) | Identité, rôles, permissions |
| **DOMAIN** | Spring Boot | PostgreSQL | Entities, espaces, gouvernance, calendrier |
| **SOCIAL** | Fastify | MongoDB | Signals, sparks, messages, interactions |
| **INTELLIGENCE** | Flask | MongoDB + Redis | IA profiling, suggestions, analytics |

## 17.3 Flux Événementiel (AI Processing)

```
EVENT PRODUCERS                    EVENT BUS              EVENT CONSUMERS
───────────────                    ─────────              ────────────────

Spring Boot ──┐
(Spaces,      │                  ┌──────────┐
 Calendar,    ├─────────────────▶│          │
 Governance)  │                  │ RabbitMQ │
              │   SpaceUnlocked  │    or    │    ┌──────────────────────┐
Fastify ──────┼─  SignalCreated  │  Kafka   │───▶│   Flask AI Service   │
(Signals,     │   MessageSent    │          │    │                      │
 Sparks,      │   ReactionAdded  │          │    │  • Process events    │
 Messages)    │   RitualDone     └──────────┘    │  • Update profiles   │
              │                                   │  • Generate tags     │
Keycloak ─────┘   UserRegistered                 │  • Prepare suggest.  │
(Users)           RoleChanged                    │  • Detect alerts     │
                                                  └──────────────────────┘
```

---

# 18. Stratégie Base de Données

## 18.1 Polyglot Persistence

| Base | Rôle | Responsabilité |
|------|------|---------------|
| **PostgreSQL** | "Source of Truth for Structure" | Constellations, entities, space config, governance, lexicon, calendar, rituals, permissions, origins/regions |
| **MongoDB** | "Source of Truth for Content" | Signals, sparks, messages, profiles IA, suggestions IA, content tags, annotations, psyko articles |
| **Redis** | "Source of Truth for Ephemeral" | Sessions, rate limits, feed cache, presence, notification queue, suggestion cache, distributed locks |

## 18.2 Data Ownership Boundaries

| Domaine données | Primary DB | Raison |
|-----------------|-----------|--------|
| Structure Entity | PostgreSQL | Intégrité référentielle constellation→entity→module |
| Règles Gouvernance | PostgreSQL | Hiérarchies de permission complexes, audit trail |
| Configuration Espaces | PostgreSQL | Validation stricte, règles d'override Entity |
| Contenu Social | MongoDB | Structure variable (posts ≠ reels), volume élevé |
| Messages Chat | MongoDB | Volume élevé d'écriture, attachments flexibles |
| Profils IA | MongoDB | Schéma évolutif avec amélioration des modèles |
| Sessions/Cache | Redis | Éphémère, accès haute fréquence |

## 18.3 Scaling

| Composant | Stratégie |
|-----------|-----------|
| PostgreSQL | Read replicas, PgBouncer pour connection pooling |
| MongoDB | Sharding par `orgId` pour isolation multi-tenant |
| Redis | Redis Cluster, instances séparées pour pub/sub |

**Clé de sharding MongoDB :** `{ orgId: 1, createdAt: 1 }` — isole les données Entity + permet les requêtes temporelles.

---

# 19. Sécurité & Identité (Keycloak)

## 19.1 Structure Multi-Tenant

| Concept Keycloak | Mapping NuAyPi |
|-----------------|----------------|
| **Realms** | NuAyPi (Master), COSMOVISION, ACADEMIA, THERAPEUTIQUE |
| **Roles** | superadmin, entity_admin, teacher, moderator, student |
| **Groups** | Entity: KunaPuma, Module: M1-Foundations, Cohort: 2026-Spring |
| **Identity Providers** | Username/Password, Google OAuth, Apple Sign-In, SAML (Enterprise) |

## 19.2 Permissions Fines

```
space:read, space:write, space:configure
entity:manage, entity:view
ia:view, ia:configure, ia:edit_concepts
content:create, content:approve, content:moderate
```

## 19.3 Flux d'Authentification

1. User → Login Request → Keycloak
2. Keycloak → JWT Token (avec rôles, entity, permissions)
3. Client → API Request + JWT → Spring Cloud Gateway
4. Gateway → Validate JWT + Route vers Spring Boot / Fastify
5. Service → Enforce permissions → Process request

---

# 20. Système d'Atmosphère

## 20.1 Les 5 Couches

| Couche | Fonction | Exemple |
|--------|----------|---------|
| **AmbientVisual** | Fond, couleurs, particules | Gradient cosmique nocturne |
| **AmbientAudio** | Son d'ambiance | Flûte andine douce |
| **OverlayFX** | Effets visuels superposés | Flocons lumineux lors d'un rituel |
| **MotionAccent** | Micro-animations | Pulsation subtile au clic |
| **TypographyTone** | Ton typographique | Serif doux pour méditation |

## 20.2 Règles

- Respecter `reduceMotion` et `lowBandwidth` (accessibilité)
- L'atmosphère est une **couche transversale**, pas un module fonctionnel
- Elle suit le Territoire actif, le cycle cosmique, et le moment pédagogique

---

# 21. Multi-Langue

## 21.1 Modèle

- **Contenu source unique** + déclinaisons linguistiques
- Version originale conservée, traductions rattachées
- Structure pédagogique identique quelle que soit la langue
- Langues supportées : **FR** (principal), **ES**, **EN**, **QU** (Quechua, romanisation)

## 21.2 Pattern Technique

```javascript
// Accès par langue
const trFr = getTr("fr");
setTr("fr", { title: "Nouveau titre", description: "Nouvelle desc" });

// Meta summaries
const shortFr = getMetaSummary("short", "fr");
setMetaSummary("short", "fr", "Résumé court");

// Translation metadata
translationMeta[lang] = { by: "IA"|"author"|"mixed", validated: true|false };
```

## 21.3 Gouvernance

L'Entity possède sa **langue principale**. Les traductions sont contrôlées par l'Organisation (Hub & Spoke) ou autonomes (Federated).

---

# 22. Plan de Phases

## Phase 1 — Fondations (V1)

| Composant | Portée |
|-----------|--------|
| Hiérarchie | Constellation → Organisation → Entity → Module → Content |
| Rôles | SuperAdmin + Entity Admin + Teacher + Student |
| Contenu | Structure V3 (18 rubriques), création + liaison |
| Déblocage | Séquentiel + délai temporel |
| Diffusion | Hub & Spoke centralisé |
| Multi-langue | FR + ES |
| Frontend | React SPA (content-studio) |

## Phase 2 — Expansion

| Composant | Portée |
|-----------|--------|
| 5 Territoires | Navigation complète Teacher + Student |
| 9 Espaces | Activation configurable par Entity |
| 8 Répertoires | Lexique, esprits, symboles, archétypes, etc. |
| IA Layer | IA Monitor, Concepts Editor, suggestions |
| Social | Signaux, Sparks, Chat (Fastify/MongoDB) |
| Mobile | Flutter app (offline-first) |

## Phase 3 — Intelligence

| Composant | Portée |
|-----------|--------|
| Évaluation | 16 dimensions TIME, 7 archétypes |
| Cosmic Intelligence | Lunar, weather, biorhythms |
| Atmosphère | 5 couches sensorielles |
| Diffusion | Modes Federated + Hybrid |
| Multi-langue | + EN, QU |

## Phase 4 — Scalabilité

| Composant | Portée |
|-----------|--------|
| Multi-constellation | 1000+ Entities |
| Sharding | MongoDB par orgId |
| Event-driven | Kafka/RabbitMQ complet |
| Moderator | Rôle modération communautaire |
| Audit | Logs complets, guardrails kill-switch |

---

# 23. Annexes & Références

## 23.1 Documents Canoniques (Cercle 1)

| Document | Localisation |
|----------|-------------|
| SSOT System Reference | `documentations/architecture/NUAYPI_SSOT_SYSTEM_REFERENCE (15).md` |
| PRD + ADR | `documentations/architecture/Product Requirements & Architecture Decision Record (PRD + ADR).md` |
| Stack Final | `documentations/architecture/stackNuaypi_final.md` |

## 23.2 Documents Structurels (Cercle 2)

| Document | Localisation |
|----------|-------------|
| Teacher Territories Spec | `documentations/navigation/teacher/TeacherTerritories.navigation.spec.md` |
| Student Territories Spec | `documentations/navigation/student/StudentTerritories.navigation.spec.md` |
| Teacher Pages Catalog | `documentations/navigation/teacher/TeacherAppPages.catalog.md` |
| Student Pages Catalog | `documentations/navigation/student/StudentAppPages.catalog.md` |
| Course Data Distribution | `documentations/navigation/NUAYPI_5_TERRITOIRES/PRD_COURSE_DATA_DISTRIBUTION_5_TERRITOIRES.md` |

## 23.3 Documents Opérationnels (Cercle 3)

| Document | Localisation |
|----------|-------------|
| NuaypiArchitecture | `documentations/architecture/NuaypiArchitecture.md` |
| NuaypiChatArchitecture | `documentations/architecture/NuaypiChatArchitecture.md` |
| NuaypiDocumentArchitecture | `documentations/architecture/NuaypiDocumentArchitecture.md` |
| MunaypiTranscriptionArchitecture | `documentations/architecture/MunaypiTranscriptionArchitecture.md` |
| V1 Architecture | `documentations/architecture/NuMayPi – Modèle d'Architecture Fonctionnelle (V1).md` |

## 23.4 Incohérences Résolues par ce PRD

| # | Incohérence | Source A | Source B | Résolution |
|---|-------------|----------|----------|------------|
| 1 | Organisation absente du SSOT | SSOT (Constellation → Entity) | V1 (Constellation → Organisation → Entity) | **Organisation réintégrée** — validée par scénario KawsayPacha |
| 2 | 6 rôles dans V1 vs 4 dans SSOT | V1 (Super Admin, Admin Org, Admin École, Enseignant, Étudiant) | SSOT (SuperAdmin, Entity, Teacher, Student) | **4+1 rôles** (Entity Admin absorbe Admin Org + Admin École, Moderator optionnel) |
| 3 | Express dans NuaypiArchitecture vs Spring Boot dans PRD/ADR | NuaypiArchitecture.md | PRD + ADR / stackNuaypi_final.md | **Spring Boot** est le backend core — NuaypiArchitecture marqué legacy |
| 4 | Territoires absents de V1 | V1 (aucune mention) | SSOT + Specs Navigation | **Intégrés** — pierre angulaire du système |
| 5 | Répertoires absents de V1 | V1 (aucune mention) | SSOT + NuaypiArchitecture | **Intégrés** — 8 répertoires canoniques |
| 6 | IA absente de V1 | V1 (aucune mention) | SSOT + stack + PRD/ADR | **Intégrée** — IA Mirror avec guardrails complets |
| 7 | Programme absent du SSOT | SSOT (Module → Content) | V1 (Programme → Module → Cours) | **Module = unité pédagogique**, Programme = label de regroupement (non structurel) |

## 23.5 Formule Canonique de Synthèse

```
NuAyPi V2 est un écosystème multi-tenant, structuré, progressif et multi-langue,

où la Constellation porte le savoir,
l'Organisation porte la gouvernance,
l'Entity active et restreint,
le Teacher forge, relie, clarifie et accompagne,
l'IA tient le fil sans décider,
et le Student écrit, traverse et devient.
```

---

*Fin du document PRD Consolidé V2*
