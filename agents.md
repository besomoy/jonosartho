# AGENTS.md

## Purpose

Team/agent conventions for building and maintaining Jonosartho with consistent architecture, naming, and quality.

## Core Principles

- Reuse before rebuild.
- Keep UI components generic and composable.
- Keep business state in Pinia stores, not scattered across pages.
- Keep changes small, typed, and testable.
- Prefer clarity over cleverness.

## Language Convention (Strict)

- Bengali: domain content only (post text, category names, location names).
- English: product interface text (buttons, labels, nav, dashboard, auth, reaction controls, system messages).

## Architecture Rules

- `pages/*` should compose features, not implement low-level UI primitives.
- `components/ui/*` should remain reusable and context-agnostic.
- Layout-level concerns stay in `layouts/*`.
- Routing/guards stay in `router/index.ts`.
- Shared domain types must live in `src/types/index.ts`.

## Pinia Store Rules

- Keep side-effect logic in store actions.
- Use derived/computed values for dashboard summaries and filtered views.
- Do not mutate unrelated store slices from a page.
- Persist only required client state (e.g., votes/reactions/auth) in localStorage.

## Component Design Rules

- Every component must have typed props/emits.
- Avoid page-specific hardcoded content in global components.
- Use Tailwind utility classes; avoid new custom CSS unless unavoidable.
- Keep rounded/light design consistent with existing system.

## Data and Mocking

- Keep mock data centralized in `src/data/mockData.ts`.
- If adding new entities, update corresponding interfaces in `src/types/index.ts`.
- Do not duplicate seed data inside pages.

## Naming Conventions

- Components: `AppPascalCase.vue`
- Stores: `useXStore` in `src/store/x.ts`
- Pages: `SomethingPage.vue`
- Keep naming semantic and feature-driven.

## Routing Conventions

- Public routes under `PublicLayout`.
- Admin routes under `AdminLayout` with guard checks.
- Auth routes under `AuthLayout`.
- Avoid route-side business logic; delegate to stores/composables.

## Code Quality Checklist

Before finalizing a change:

1. Typecheck/build passes (`npm run build`).
2. No broken imports or dead references.
3. UI text follows language convention.
4. New reusable UI is added to `admin/components` showcase.
5. README updated if architecture/flow changed.

## Git Conventions

- Use focused commits with clear intent.
- Never commit build artifacts, credentials, or environment secrets.
- Respect `.gitignore` and keep repository clean.
