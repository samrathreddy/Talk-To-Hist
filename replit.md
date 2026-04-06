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

## Key Commands

- `pnpm run typecheck` — full typecheck across all packages
- `pnpm run build` — typecheck + build all packages
- `pnpm --filter @workspace/api-spec run codegen` — regenerate API hooks and Zod schemas from OpenAPI spec
- `pnpm --filter @workspace/db run push` — push DB schema changes (dev only)
- `pnpm --filter @workspace/api-server run dev` — run API server locally

See the `pnpm-workspace` skill for workspace structure, TypeScript setup, and package details.

## Artifacts

### DeadRinger - Talk To History (`artifacts/deadringer`)
- **Type**: React + Vite frontend, served at `/`
- **Purpose**: Live voice conversations with historical figures via ElevenLabs Conversational AI
- **Tech**: React, Vite, Tailwind CSS, `@elevenlabs/react` SDK
- **Pages**:
  - `/` — Landing page with 5 historical figure cards (Tesla, Lincoln, Einstein, Gandhi, Cleopatra)
  - `/chat/:figure` — Live voice chat page with transcript panel
- **Design**: Dark gothic aesthetic — near-black background, gold (#c9a84c) accents, Cinzel + Crimson Text fonts

### API Server (`artifacts/api-server`)
- **Purpose**: Backend proxy server, serves at `/api`
- **Key endpoint**: `GET /api/signed-url?figure=tesla` — fetches ElevenLabs signed WebSocket URL
- **Security**: Never exposes `ELEVENLABS_API_KEY` to frontend

## Required Environment Variables

Set these in Replit Secrets before using the app:
- `ELEVENLABS_API_KEY` — ElevenLabs API key
- `TESLA_AGENT_ID` — ElevenLabs agent ID for Tesla
- `LINCOLN_AGENT_ID` — ElevenLabs agent ID for Lincoln
- `EINSTEIN_AGENT_ID` — ElevenLabs agent ID for Einstein
- `GANDHI_AGENT_ID` — ElevenLabs agent ID for Gandhi
- `CLEOPATRA_AGENT_ID` — ElevenLabs agent ID for Cleopatra
