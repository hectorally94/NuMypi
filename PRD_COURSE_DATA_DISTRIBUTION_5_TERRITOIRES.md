# PRD — Répartition des données de cours dans les 5 Territoires NuAyPi

**Document** : PRD_COURSE_DATA_DISTRIBUTION_5_TERRITOIRES.md  
**Statut** : Draft v1  
**Date** : 2026-02-23  
**Auteur** : NuAyPi Architecture  
**Scope** : Teacher + Student  
**Référence source** : Instruction V3 Enrichie (18 rubriques) × 5 Territoires × 2 univers (Teacher/Student)

---

## 1) Contexte & Objectif

### 1.1 Problème

Les cours (Module 3, Classes 1–3 et au-delà) produisent des fiches structurées en **18 rubriques** (V3 Enrichie). Ces rubriques contiennent des données de nature très différente : identification, contenu pédagogique, pratique, relation, savoir symbolique, intégration personnelle.

Aujourd'hui, **aucune règle canonique** ne définit :
- dans quel Territoire chaque rubrique est **créée/gérée** (Teacher),
- dans quel Territoire chaque rubrique est **vécue/consultée** (Student),
- quelles rubriques traversent plusieurs Territoires.

### 1.2 Objectif

Définir une **matrice de répartition canonique** qui :
1. Mappe chaque rubrique de cours vers un ou plusieurs Territoires (Teacher + Student),
2. Respecte le principe « classer par **geste**, pas par écran »,
3. Reste conforme à l'architecture 5 Territoires existante,
4. Permet la construction technique (pages, API, composants).

### 1.3 Non-objectifs

- Ce PRD ne redéfinit pas les 5 Territoires (ils sont stables).
- Ce PRD ne modifie pas la structure V3 des fiches Résumé.
- Ce PRD ne traite pas de l'UI/design (couleurs, animations).

---

## 2) Rappel — Les 18 rubriques d'un cours (V3 Enrichie)

| # | Rubrique | Nature des données |
|---|----------|--------------------|
| 1 | **Titre du cours** | Identification |
| 2 | **Résumé court** | Compréhension rapide |
| 3 | **Résumé long** (axes pédagogiques) | Colonne vertébrale du cours |
| 4 | **Origines** | Lignée, tradition, culture |
| 5 | **Régions** | Ancrage géographique symbolique/réel |
| 6 | **Lexique** | Termes, définitions, catégories |
| 7 | **Esprits** | Consciences mobilisées |
| 8 | **Instruments** | Supports opératifs |
| 9 | **Symboles** | Clés de lecture transversales |
| 10 | **Archétypes** | Postures intérieures |
| 11 | **Lectures** | Prolongements, corpus |
| 12 | **Rituels** | Séquences codifiées, répétables |
| 13 | **Exercices** | Entraînement opératif structuré |
| 14 | **Application quotidienne** | Intégration vie réelle |
| 15 | **Résolution** | Résolution de situations concrètes |
| 16 | **Tags** | Indexation + IA |
| 17 | **Quiz** | Validation de l'intégration |
| 18 | **Statut éditorial** | Brouillon / Relu / Approuvé / Obsolète |

---

## 3) Rappel — Les 5 Territoires (Teacher + Student)

### 3.1 Côté Student

| # | Essence | Alias public | Fonction |
|---|---------|-------------|----------|
| T1 | ORIENTATION | Explorer | Percevoir l'appel, le moment |
| T2 | ENGAGEMENT | Agir | Pratiquer, transformer |
| T3 | LIEN | Relier | Se relier à l'autre |
| T4 | SAVOIR VIVANT | Comprendre | Transmettre, mémoriser |
| T5 | IDENTITÉ | Devenir | Intégrer, donner sens |

### 3.2 Côté Teacher

| # | Élément | Verbe | Fonction |
|---|---------|-------|----------|
| T1 | 🌬️ Vent | Observer | Lire les dynamiques sans agir |
| T2 | 🔥 Feu | Forger | Créer, structurer, paramétrer |
| T3 | 🌱 Terre | Relier | Assembler en chemins, curriculum |
| T4 | 💧 Eau | Clarifier | Faire circuler le sens |
| T5 | ✨ Cosmos | Accompagner | Soutenir le devenir, se retirer |

---

## 4) Matrice de répartition — Côté TEACHER

Le Teacher **crée, structure et gère** les données. Chaque rubrique a un Territoire principal (geste dominant) et parfois un Territoire secondaire.

| # | Rubrique | Territoire principal | Geste Teacher | Territoire secondaire | Notes |
|---|----------|---------------------|---------------|----------------------|-------|
| 1 | Titre du cours | 🔥 **FORGER** | Créer / nommer | — | Matière de base, identité du contenu |
| 2 | Résumé court | 🔥 **FORGER** | Rédiger / structurer | — | Construction interne du contenu |
| 3 | Résumé long | 🔥 **FORGER** | Rédiger / structurer | 💧 Clarifier | Si reformulation post-vécu nécessaire |
| 4 | Origines | 🌱 **RELIER** | Rattacher à une lignée | 🔥 Forger | Lien vers référentiel Origins |
| 5 | Régions | 🌱 **RELIER** | Ancrer géographiquement | 🔥 Forger | Lien vers référentiel Regions |
| 6 | Lexique | 🔥 **FORGER** | Définir les termes | 🌱 Relier | Forge = création des définitions ; Relier = rattachement au répertoire global |
| 7 | Esprits | 🔥 **FORGER** | Documenter les esprits | 🌱 Relier | Forge = données ; Relier = lien vers Spirits repository |
| 8 | Instruments | 🔥 **FORGER** | Documenter les supports | 🌱 Relier | Forge = données ; Relier = lien vers Instruments repository |
| 9 | Symboles | 🔥 **FORGER** | Documenter les symboles | 🌱 Relier | Forge = données ; Relier = lien vers Symbols repository |
| 10 | Archétypes | 🔥 **FORGER** | Identifier les postures | 🌱 Relier | Forge = données ; Relier = lien vers Archetypes repository |
| 11 | Lectures | 🌱 **RELIER** | Connecter aux corpus | 🔥 Forger | Principalement un acte de liaison |
| 12 | Rituels | 🔥 **FORGER** | Concevoir les séquences | ✨ Accompagner | Forge = structure ; Accompagner = suivi du vécu |
| 13 | Exercices | 🔥 **FORGER** | Construire l'entraînement | 🌬️ Observer | Forge = création ; Observer = suivi statistique |
| 14 | Application quotidienne | 🔥 **FORGER** | Définir les consignes | ✨ Accompagner | Forge = consignes ; Accompagner = suivi de l'intégration |
| 15 | Résolution | 🔥 **FORGER** | Structurer les méthodes | 💧 Clarifier | Forge = création ; Clarifier = faire comprendre |
| 16 | Tags | 🌱 **RELIER** | Indexer / catégoriser | 🔥 Forger | Tags = acte de liaison par essence |
| 17 | Quiz | 🔥 **FORGER** | Construire l'évaluation | 🌬️ Observer | Forge = création ; Observer = lecture des résultats |
| 18 | Statut éditorial | 🔥 **FORGER** | Valider le workflow | — | Gestion interne du contenu |

### 4.1 Synthèse par Territoire Teacher

#### 🌬️ T1 — OBSERVER (lecture seule)
Le Teacher **ne crée rien** dans Observer. Il **lit** :
- Statistiques d'exercices (completion, régularité, abandons)
- Résultats de quiz (scores, tendances, seuils)
- Signaux faibles liés à la pratique (application quotidienne non faite, rituels abandonnés)
- Preview Student (voir le rendu final du cours avec toutes ses rubriques)

**Pages impliquées** : TeacherPracticeStatsPage, TeacherEngagementOverviewPage, TeacherStudentPreviewContentDetailsPage

#### 🔥 T2 — FORGER (création)
Le territoire principal. Le Teacher **crée la matière** :
- Titre, Résumés (court + long)
- Lexique (définitions)
- Esprits, Instruments, Symboles, Archétypes (données descriptives)
- Rituels (séquences)
- Exercices (structure multi-jours, validation, réflexion)
- Application quotidienne (consignes)
- Résolution (méthode + indicateurs)
- Quiz (QCM, V/F, mises en situation)
- Statut éditorial

**Pages impliquées** : TeacherContentEditorPage, TeacherContentDetailsEditorPage, TeacherEvaluationBuilderPage, TeacherExercisesBuilderPage, TeacherRitualsBuilderPage

#### 🌱 T3 — RELIER (liaison)
Le Teacher **relie** les objets forgés à l'écosystème :
- Origines → rattacher le cours à une lignée/tradition
- Régions → ancrer géographiquement
- Lectures → connecter aux corpus de référence
- Tags → indexer pour l'IA et la recherche
- Tous les référentiels (lexique, esprits, instruments, symboles, archétypes) → branchement vers les repositories globaux

**Pages impliquées** : TeacherContentLinksPage, TeacherPathwayBuilderPage, TeacherProgramDetailsPage

#### 💧 T4 — CLARIFIER (sens)
Le Teacher **intervient quand le flou bloque** :
- Reformulation du résumé long si l'expérience vécue révèle des ambiguïtés
- Clarification post-résolution (ajuster le langage)
- Ponts conceptuels entre cours (M3.C1 → C2 → C3)
- Ajustement de formulations lexique si piégeantes

**Pages impliquées** : TeacherSynthesisBroadcastsPage, TeacherAnswerComposerPage

#### ✨ T5 — ACCOMPAGNER (devenir)
Le Teacher **soutient le processus** :
- Suivi de l'intégration des rituels (retours, difficultés comme les témoignages M3.C3)
- Accompagnement des exercices multi-jours (présence ajustée)
- Reconnaissance des passages (ex : première canalisation réussie)
- Retrait progressif quand l'autonomie s'installe

**Pages impliquées** : TeacherReflectionsInboxPage, TeacherFeedbackInboxPage, TeacherCollectiveRitualsPage

---

## 5) Matrice de répartition — Côté STUDENT

Le Student **vit, consulte, pratique et intègre** les données. La logique est très différente du Teacher : ici c'est l'expérience qui prime.

| # | Rubrique | Territoire principal | Vécu Student | Territoire secondaire | Notes |
|---|----------|---------------------|-------------|----------------------|-------|
| 1 | Titre du cours | 🧭 **ORIENTATION** | Percevoir l'appel | — | Visible sur le dashboard, catalogue |
| 2 | Résumé court | 🧭 **ORIENTATION** | Comprendre vite | — | Lecture ≤ 30s, première découverte |
| 3 | Résumé long | 🧭 **ORIENTATION** | Approfondir l'appel | 📚 Savoir vivant | Orientation = première lecture ; Savoir = relecture |
| 4 | Origines | 📚 **SAVOIR VIVANT** | Chercher la lignée | — | Repository Origins |
| 5 | Régions | 📚 **SAVOIR VIVANT** | Ancrage géographique | — | Repository Regions |
| 6 | Lexique | 📚 **SAVOIR VIVANT** | Stabiliser le sens | — | Repository Lexicon |
| 7 | Esprits | 📚 **SAVOIR VIVANT** | Connaître les consciences | ⚡ Engagement | Savoir = consultation ; Engagement = invocation pratique |
| 8 | Instruments | 📚 **SAVOIR VIVANT** | Comprendre les supports | ⚡ Engagement | Savoir = connaissance ; Engagement = utilisation |
| 9 | Symboles | 📚 **SAVOIR VIVANT** | Clés de lecture | — | Repository Symbols |
| 10 | Archétypes | 📚 **SAVOIR VIVANT** | Se situer intérieurement | 🪞 Identité | Savoir = consultation ; Identité = appropriation |
| 11 | Lectures | 📚 **SAVOIR VIVANT** | Prolonger | — | Repository Readings |
| 12 | Rituels | ⚡ **ENGAGEMENT** | Pratiquer | 🪞 Identité | Engagement = faire ; Identité = intégrer l'effet |
| 13 | Exercices | ⚡ **ENGAGEMENT** | S'entraîner | 🪞 Identité | Engagement = faire ; Identité = noter la réflexion |
| 14 | Application quotidienne | ⚡ **ENGAGEMENT** | Appliquer au réel | 🪞 Identité | Engagement = action ; Identité = trace (reflectionUser) |
| 15 | Résolution | ⚡ **ENGAGEMENT** | Résoudre | 📚 Savoir vivant | Engagement = pratiquer la méthode ; Savoir = comprendre |
| 16 | Tags | — (invisible) | — | — | Utilisé par l'IA, pas affiché directement |
| 17 | Quiz | ⚡ **ENGAGEMENT** | Valider | 🧭 Orientation | Engagement = répondre ; Orientation = voir son score |
| 18 | Statut éditorial | — (invisible) | — | — | Système interne uniquement |

### 5.1 Synthèse par Territoire Student

#### 🧭 T1 — ORIENTATION (Explorer)
L'étudiant **perçoit l'appel**, découvre ce qui est vivant maintenant :
- **Titre du cours** — première accroche sur le dashboard
- **Résumé court** — compréhension immédiate de l'axe de conscience
- **Résumé long** — approfondissement avant de s'engager
- Scores / progression (retour des quiz) — savoir où j'en suis

**Pages** : StudentHomePage, StudentCoursesPage, StudentCourseDetailsPage
**Exemple M3** : « Assumer l'autorité spirituelle et ordonner la manifestation » → l'étudiant comprend l'appel avant de plonger.

#### ⚡ T2 — ENGAGEMENT (Agir)
L'étudiant **passe à l'acte**, pratique et transforme :
- **Rituels** — séquences pratiques (ex : Invocation Apu Taqeyoq, SICO)
- **Exercices** — entraînement structuré multi-jours (ex : création du monde intérieur, 30 répétitions)
- **Application quotidienne** — décisions, parole, hygiène énergétique dans le réel
- **Résolution** — appliquer la méthode sur une situation concrète
- **Quiz** — valider la compréhension opérative

**Pages** : StudentDailyApplicationsPage, StudentExercisesPage, StudentRitualsPage, StudentQuizzPage, StudentResolutionsPage
**Exemple M3.C3** : Le protocole SICO (5 étapes) est un exercice d'Engagement. L'invocation collective de Taqeyoq est un rituel d'Engagement.

#### 🤝 T3 — LIEN (Relier)
L'étudiant **se relie aux autres** dans l'expérience :
- Partage des témoignages (comme Ximena, Luisa, Ceska dans M3.C3)
- Discussions de groupe sur les effets des rituels
- Soutien mutuel lors de difficultés (blocages en canalisation, effets physiques)
- Échanges sur les résolutions vécues

**Pages** : StudentGroupsPage, StudentDiscussionsPage
**Exemple M3.C3** : Le partage de Ceska (pierre de la vésicule désintégrée) est un acte de Lien. La question de Ximena sur la réciprocité (ayni) est vécue en Lien.

> **Note** : Aucune rubrique de la fiche Résumé ne mappe directement vers LIEN. Le Lien naît de l'usage, pas du contenu structuré. C'est un espace **émergent**.

#### 📚 T4 — SAVOIR VIVANT (Comprendre)
L'étudiant **consulte, approfondit, mémorise** :
- **Lexique** — termes quechua (Pampamissayuq, Altomissayuq, Llankay, Noqankani…)
- **Esprits** — fiche Apu Taqeyoq, Apu Kuntur, Manco Capac, Mama Ocllo…
- **Instruments** — or monoatomique, argent monoatomique, quartz, bouteilles programmées…
- **Symboles** — chiffres 1–9, brins d'ADN en or, œuf zygotique alchimique…
- **Archétypes** — Paqo vs Layka, Missayuq vs Altomissayuq, avatar, Kuraq Akulleq
- **Origines** — lignée andine Q'ero, tradition inca, alchimie
- **Régions** — Cusco, Marcachea, Q'ero, Kallacancha Pucara
- **Lectures** — corpus M1, M2, transmissions antérieures

**Pages** : StudentLexiconPage, StudentSpiritsPage, StudentSymbolsPage, StudentArchetypesPage, StudentInstrumentsPage, StudentOriginsPage, StudentRegionsPage, StudentReadingsPage
**Exemple M3.C1** : La fiche d'Apu Taqeyoq (gardien de l'ordre, premier bâton) vit dans Savoir Vivant. L'étudiant y revient pour comprendre la fonction de chaque esprit.

#### 🪞 T5 — IDENTITÉ (Devenir)
L'étudiant **intègre et donne sens** à ce qu'il vit :
- **Réflexions** (reflectionUser) — notes issues des exercices et rituels
- **Archétypes** (appropriation) — « suis-je dans la posture Paqo ou Layka ? »
- **Journal intime** — trace de transformation au fil des modules
- **Application quotidienne** (trace) — noter ce qui a changé dans le quotidien
- Profil & paramètres — « qui je deviens »

**Pages** : StudentReflectionsPage, StudentReflectionDetailsPage, StudentProfilePage
**Exemple M3.C3** : Après un exercice SICO, la note « neutralité émotionnelle atteinte / intensité avant : 8, après : 2 » se dépose dans IDENTITÉ.

---

## 6) Cartographie visuelle — Flux d'une rubrique de cours

```
TEACHER                                          STUDENT
──────                                          ───────

🔥 FORGER ──────> Création du contenu
   Titre, Résumés, Lexique,                    🧭 ORIENTATION
   Esprits, Instruments,                           ← Titre, Résumés
   Symboles, Archétypes,                           ← Découvrir l'appel
   Rituels, Exercices,
   Quiz, Résolution,                            ⚡ ENGAGEMENT
   Statut éditorial                                 ← Rituels, Exercices
                                                    ← Quiz, Résolution
🌱 RELIER ──────> Liaison aux référentiels         ← Application quotidienne
   Origines, Régions, Tags,
   Lectures, Liens repositories               📚 SAVOIR VIVANT
                                                    ← Lexique, Esprits
🌬️ OBSERVER ───> Lecture des dynamiques            ← Symboles, Archétypes
   Stats exercices, Quiz results,                   ← Instruments, Origines
   Signaux faibles                                  ← Régions, Lectures

💧 CLARIFIER ──> Sens en circulation            🤝 LIEN
   Reformulations, Ponts                            ← Discussions, Groupes
                                                    ← Témoignages, Soutien
✨ ACCOMPAGNER ─> Soutenir le passage
   Suivi rituels, Présence,                    🪞 IDENTITÉ
   Reconnaissances                                  ← Réflexions, Journal
                                                    ← Archétypes (appropriation)
                                                    ← Trace de progression
```

---

## 7) Exemples concrets — Module 3

### 7.1 M3.C1 — Interaction avec les êtres spirituels

| Rubrique | Donnée concrète | Teacher → Territoire | Student → Territoire |
|----------|----------------|---------------------|---------------------|
| Titre | « Parler aux êtres spirituels et se faire entendre » | 🔥 Forger | 🧭 Orientation |
| Esprits | Apu Taqeyoq, Kuntur, Manco Capac, Mama Ocllo | 🔥 Forger + 🌱 Relier | 📚 Savoir vivant |
| Instruments | Or monoatomique, argent monoatomique, quartz, bouteille | 🔥 Forger + 🌱 Relier | 📚 Savoir vivant |
| Lexique | Pampamissayuq, Altomissayuq, Paqo, Layka, Kuraq Akulleq | 🔥 Forger | 📚 Savoir vivant |
| Rituels | Invocation Taqeyoq (7 jours), Noqankani (ancrage d'urgence) | 🔥 Forger | ⚡ Engagement |
| Exercice | Créer son monde intérieur (×30 répétitions min.) | 🔥 Forger | ⚡ Engagement |
| Application | Consommer or/argent monoatomique (gouttes matin/soir) | 🔥 Forger | ⚡ Engagement |
| Symboles | Brins ADN en or, œuf zygotique, carbone→silicium | 🔥 Forger + 🌱 Relier | 📚 Savoir vivant |
| Archétypes | Paqo (harmonieux) vs Layka (destructeur) | 🔥 Forger | 📚 Savoir vivant + 🪞 Identité |
| Origines | Lignée Q'ero, tradition inca, alchimie | 🌱 Relier | 📚 Savoir vivant |
| Régions | Cusco, Marcachea, Q'ero, Kallacancha Pucara | 🌱 Relier | 📚 Savoir vivant |

### 7.2 M3.C3 — Protocole SICO (résolution émotionnelle)

| Rubrique | Donnée concrète | Teacher → Territoire | Student → Territoire |
|----------|----------------|---------------------|---------------------|
| Titre | « Résoudre les conflits – Méthode SICO » | 🔥 Forger | 🧭 Orientation |
| Exercice | SICO en 5 étapes (ponctuel + multi-jours) | 🔥 Forger | ⚡ Engagement |
| Résolution | Situations types : « je répète les mêmes relations » | 🔥 Forger | ⚡ Engagement |
| Résumé long | Distinction conscient/inconscient/subconscient | 🔥 Forger | 🧭 Orientation |
| Quiz | 10 questions (QCM + V/F + mise en situation + réflexive) | 🔥 Forger | ⚡ Engagement |
| Tags | reprogrammation émotionnelle, SICO, neutralité, sabotage | 🌱 Relier | — (invisible) |
| Archétypes | VICTIME, GUERRIER + posture d'autorité consciente | 🔥 Forger | 📚 Savoir vivant + 🪞 Identité |
| Application | Parole exécutable, responsabilité verbale | 🔥 Forger | ⚡ Engagement |

---

## 8) Règles de répartition (canoniques)

### Règle 1 — Geste dominant
Chaque rubrique a **un seul Territoire principal** déterminé par le geste dominant.

### Règle 2 — Traversée autorisée
Une rubrique peut **traverser** un second Territoire, mais l'entrée principale reste fixe.

### Règle 3 — Le LIEN est émergent
Côté Student, **aucune rubrique structurée** ne mappe directement vers LIEN. Le Lien naît des discussions, partages et témoignages — il est activé par l'usage, pas par la fiche.

### Règle 4 — Les Tags et le Statut sont invisibles
Les rubriques 16 (Tags) et 18 (Statut éditorial) ne sont jamais visibles côté Student. Elles servent l'IA et le workflow Teacher uniquement.

### Règle 5 — Forge d'abord, Relie ensuite
Le Teacher **forge** (crée la matière) puis **relie** (branche aux référentiels). Jamais l'inverse. Les données naissent dans FEU et trouvent leur place dans TERRE.

### Règle 6 — L'Identité reçoit les traces
Côté Student, les données d'Identité (T5) ne sont jamais préremplies. Elles sont **générées par l'étudiant** (réflexions, notes, journal). Les rubriques Exercices, Rituels, Application quotidienne **déposent** des traces dans Identité via `reflectionUser`.

### Règle 7 — Observer ne modifie rien
Côté Teacher, le Territoire Observer (T1) **ne crée, ne modifie et ne supprime jamais** de données. C'est une lecture pure des dynamiques.

---

## 9) Impact technique — Pages et composants

### 9.1 Côté Teacher — ContentDetails mapping

Le composant ContentDetails (existant dans content-studio) expose déjà une partie de ces rubriques via des onglets. La répartition par Territoire impacte la classification des onglets :

| Onglet ContentDetails | Territoire Teacher | Rubriques couvertes |
|----------------------|-------------------|---------------------|
| Général | 🔥 Forger | Titre, Résumés, Statut éditorial |
| Disponibilité / Accès | 🔥 Forger | Règles de diffusion |
| Traductions | 🔥 Forger | i18n multi-langue |
| Liens | 🌱 Relier | Origines, Régions, Lexique, Esprits, Symboles, Archétypes, Instruments, Lectures, Tags |
| Ressources | 🔥 Forger | Vidéos, documents |
| Exercices (à créer) | 🔥 Forger | Structure exercices V3 |
| Rituels (à créer) | 🔥 Forger | Structure rituels |
| Quiz (à créer) | 🔥 Forger | QCM, V/F, mises en situation |
| Résolution (à créer) | 🔥 Forger | Méthode + situations |
| Application quotidienne (à créer) | 🔥 Forger | Consignes daily |

### 9.2 Côté Student — ContentDetails & navigation

| Zone Student | Territoire Student | Rubriques affichées |
|-------------|-------------------|---------------------|
| Course card (catalogue) | 🧭 Orientation | Titre, Résumé court |
| Course detail (header) | 🧭 Orientation | Titre, Résumé court, Résumé long |
| Onglet Liens (repos) | 📚 Savoir vivant | Lexique, Esprits, Instruments, Symboles, Archétypes, Origines, Régions, Lectures |
| Onglet Pratique | ⚡ Engagement | Rituel, Exercices, Application quotidienne |
| Onglet Quiz | ⚡ Engagement | Quiz avec score |
| Onglet Résolution | ⚡ Engagement | Situations + méthode |
| Page Réflexions | 🪞 Identité | reflectionUser (notes post-exercice/rituel) |
| Groupes / Chat | 🤝 Lien | Discussions liées au cours |

---

## 10) Priorisation (phases de développement)

### Phase 1 — Socle (v1)
- [ ] Implémenter la matrice FORGER → RELIER côté Teacher (ContentDetails onglets existants)
- [ ] Ajouter les onglets manquants dans ContentDetails : Exercices, Rituels, Quiz, Résolution, Application quotidienne
- [ ] Côté Student : afficher Titre + Résumés dans ORIENTATION (pages existantes)
- [ ] Côté Student : afficher les liens/repositories dans SAVOIR VIVANT (pages existantes)

### Phase 2 — Engagement Student
- [ ] Créer StudentDailyApplicationsPage (application quotidienne liée au cours)
- [ ] Intégrer les exercices multi-jours avec agenda automatique
- [ ] Intégrer le quiz avec scoring et tentatives
- [ ] Résolution : page de situations + méthode
- [ ] reflectionUser : structurer les notes post-exercice (intention, état avant/après, intensité)

### Phase 3 — Observer & Accompagner Teacher
- [ ] TeacherPracticeStatsPage : statistiques exercices / rituels par cours
- [ ] Résultats Quiz agrégés dans Observer
- [ ] TeacherReflectionsInboxPage : réflexions visibles liées au cours
- [ ] Accompagnement : feedback ciblé sur les passages

### Phase 4 — Lien & Clarifier
- [ ] Groupes de cours avec discussions liées
- [ ] Clarifications post-séquence (synthèses Teacher)
- [ ] Ponts conceptuels entre cours d'un même module

---

## 11) Critères de succès

| Critère | Mesure |
|---------|--------|
| 100 % des rubriques V3 sont mappées | Aucune rubrique orpheline |
| Chaque geste Teacher est classé par Territoire | Vérifiable via la matrice §4 |
| Chaque rubrique Student a un point d'entrée clair | Vérifiable via la matrice §5 |
| Les Tags et Statut sont invisibles Student | Aucun affichage UI |
| Le LIEN reste émergent | Pas de rubrique forcée dans LIEN |
| Les réflexions se déposent dans IDENTITÉ | reflectionUser → T5 |
| Observer ne crée rien | Aucune mutation dans T1 Teacher |

---

## 12) Références

- [NUAYPI_5_TERRITOIRES_EXPERIENCE.md](NUAYPI_5_TERRITOIRES_EXPERIENCE.md) — Règle fondatrice des 5 Territoires
- [TeacherTerritories.navigation.spec.md](../teacher/TeacherTerritories.navigation.spec.md) — Spec navigation Teacher
- [StudentTerritories.navigation.spec.md](../student/StudentTerritories.navigation.spec.md) — Spec navigation Student
- [TeacherAppPages.catalog.md](../teacher/TeacherAppPages.catalog.md) — Catalogue pages Teacher (65 pages)
- [StudentAppPages.catalog.md](../student/StudentAppPages.catalog.md) — Catalogue pages Student
- Instruction V3 Enrichie — Structure des 18 rubriques de fiche Résumé
- Transcriptions M3.C1, M3.C2, M3.C3 — Contenu concret de référence

---

*Document PRD — v1 — 2026-02-23*
