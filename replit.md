# Workspace

## Overview

pnpm workspace monorepo using TypeScript. Each package manages its own dependencies.

## Stack

- **Monorepo tool**: pnpm workspaces
- **Node.js version**: 24
- **Package manager**: pnpm
- **TypeScript version**: 5.9
- **API framework**: Express 5
- **Database**: PostgreSQL + Drizzle ORM
- **Validation**: Zod (`zod/v4`), `drizzle-zod`
- **API codegen**: Orval (from OpenAPI spec)
- **Build**: esbuild (CJS bundle)

## Artifacts

### Full Trainers Website (`artifacts/full-trainers`)
- **Type**: React + Vite (static, no backend)
- **Preview path**: `/`
- **Stack**: React, Tailwind CSS, Wouter
- **Description**: Full-featured gym website for Full Trainers (Brazilian gym) in Brazilian Portuguese
- **Key files**:
  - `artifacts/full-trainers/src/App.tsx` — entire single-page website (all sections in one file)
  - `artifacts/full-trainers/src/index.css` — CSS variables, animations, utility classes
  - `artifacts/full-trainers/index.html` — SEO meta tags, Google Fonts, favicon
  - `artifacts/full-trainers/public/logo-icon.jpg` — round logo icon
  - `artifacts/full-trainers/public/logo-banner.jpg` — full banner logo
- **How to edit**:
  - Change WhatsApp number: edit `WHATSAPP_NUMBER` const in App.tsx
  - Change Instagram: edit `INSTAGRAM_HANDLE` const in App.tsx
  - Change plans/prices: edit `PLANS` array in App.tsx
  - Change hero slides: edit `HERO_SLIDES` array in App.tsx
  - Change gallery: edit `GALLERY_IMAGES` array in App.tsx

## Key Commands

- `pnpm run typecheck` — full typecheck across all packages
- `pnpm run build` — typecheck + build all packages
- `pnpm --filter @workspace/api-spec run codegen` — regenerate API hooks and Zod schemas from OpenAPI spec
- `pnpm --filter @workspace/db run push` — push DB schema changes (dev only)
- `pnpm --filter @workspace/api-server run dev` — run API server locally

See the `pnpm-workspace` skill for workspace structure, TypeScript setup, and package details.
