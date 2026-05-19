# ONEDASHAPP Architecture

ONEDASHAPP is a schema-driven AI dashboard builder built around structured tile specs instead of arbitrary generated React code.

## Core ideas

- The tile registry is the product backbone. Each tile definition declares its type id, icon, default config, Zod schema, editable settings metadata, renderer, and sample data contract.
- AI never emits code in v1. The provider layer returns structured tile intents that validate against `tile-intent.schema.ts`.
- UI state and selection live in Zustand, while server state and persistence flow through TanStack Query plus App Router API routes.
- Prisma + SQLite persist dashboards, tiles, schedules, agent placeholders, and dashboard chat history for local development.

## Runtime flow

1. A dashboard page loads seeded or persisted tiles from `/api/dashboards/[id]`.
2. The grid canvas renders registry-backed tiles using React Grid Layout for drag and resize behavior.
3. Factory adds a tile with one click using registry defaults.
4. AI chat sends a prompt, selected provider, and tile context to `/api/ai`.
5. The AI service routes to OpenAI, Gemini, or mock mode, validates a tile intent, and returns structured JSON.
6. Tile mutations persist through `/api/tiles` and `/api/tiles/[id]`.
7. The settings drawer exposes every editable property so AI-generated config remains manually controllable.

## Extensibility

- Real data adapters can replace the current mock adapters without changing tile render contracts.
- The scheduling layer already models refresh, scheduled, and agent jobs for future background execution.
- New tiles only need a registry entry, renderer, config schema, and settings metadata to participate in Factory, AI, and settings flows.
