# Phase 1: Scaffolding

**Status:** can start now. It doesn't depend on any open decision.

**Goal:** an empty project where every quality check already works.

## Work

- Git repository, and a Next.js app with the App Router and strict TypeScript
- Tailwind CSS and shadcn/ui
- ESLint rules from `CLAUDE.md`, including the layer boundaries, and Prettier
- Vitest and React Testing Library, with the coverage thresholds
- Local Postgres through Docker Compose, with a separate database ending in `_test`
- `src/lib/env.ts` and `.env.example`
- The npm scripts listed in `CLAUDE.md`, working in PowerShell

## Needs your approval

The full dependency list with versions, before anything is installed.

## Done when

- `typecheck`, `lint`, `test` and `build` all pass
- A deliberate layer violation and a deliberate `any` are both rejected by lint
- The app starts and shows an empty page

## Not in this phase

Features, tables, sign-in or design.
