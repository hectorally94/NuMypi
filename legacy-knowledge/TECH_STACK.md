# Recommended React Tech Stack

## Core

| Tool | Why |
|------|-----|
| **React 19** + **Vite 6** | Instant HMR (<100ms), no SSR overhead |
| **TypeScript** | Type safety for 94 entities |
| **TanStack Router** | Type-safe file-based routing |
| **TanStack Query v5** | Server state, caching, auto-refetch |
| **Zustand** | Lightweight global state (auth, theme, locale) |

## UI

| Tool | Why |
|------|-----|
| **Tailwind CSS v4** | Rapid styling, dark mode built-in |
| **shadcn/ui** | Pre-built components (tables, forms, modals, tabs) |
| **Lucide React** | Icon library (matches Material Icons coverage) |
| **React Hook Form + Zod** | Form validation with type inference |

## Data & API

| Tool | Why |
|------|-----|
| **Axios** | HTTP client with interceptors for JWT |
| **TanStack Table** | Headless data tables (sort, filter, paginate) |

## Dev Tools

| Tool | Why |
|------|-----|
| **Biome** | Fast linter + formatter (replaces ESLint + Prettier) |
| **TanStack Query DevTools** | Debug API state |

## NOT Recommended

| Tool | Why Not |
|------|---------|
| **Next.js** | SSR/RSC overhead unnecessary for admin dashboard |
| **Redux** | Too verbose for this project size — Zustand is simpler |
| **Material UI** | Heavy bundle, slow — shadcn/ui is lighter and customizable |
| **Styled Components** | Runtime CSS-in-JS is slow — Tailwind is faster |

## Project Structure

```
src/
├── api/                    # API client, endpoints, types
│   ├── client.ts           # Axios instance with JWT interceptor
│   ├── auth.ts             # Login, Google OAuth
│   ├── entities/           # One file per entity group
│   │   ├── languages.ts
│   │   ├── constellations.ts
│   │   ├── contents.ts
│   │   └── ...
│   └── types/              # TypeScript interfaces (from backend)
│       ├── language.ts
│       ├── constellation.ts
│       └── ...
├── components/             # Reusable UI components
│   ├── layout/             # Sidebar, AppBar, 3-pane
│   ├── forms/              # Generic form components
│   ├── tables/             # Data table wrappers
│   └── ui/                 # shadcn/ui customizations
├── features/               # Feature modules (screens)
│   ├── auth/               # Login, register
│   ├── dashboard/          # Main dashboard
│   ├── languages/          # CRUD screens
│   ├── constellations/
│   ├── contents/
│   └── ...
├── hooks/                  # Custom hooks
│   ├── useAuth.ts
│   ├── useEntity.ts        # Generic CRUD hook
│   └── useTranslation.ts   # Translation editing hook
├── stores/                 # Zustand stores
│   ├── authStore.ts
│   ├── themeStore.ts
│   └── localeStore.ts
├── lib/                    # Utilities
│   ├── constants.ts
│   └── utils.ts
└── App.tsx
```

## Init Commands

```bash
npm create vite@latest numypi-admin -- --template react-ts
cd numypi-admin
npm install @tanstack/react-query @tanstack/react-router zustand axios
npm install tailwindcss @tailwindcss/vite
npx shadcn@latest init
npm install react-hook-form @hookform/resolvers zod
npm install lucide-react
npm install -D @biomejs/biome
```
