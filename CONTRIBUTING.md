# Contributing

## Development workflow

1. Install dependencies with `npm install`.
2. Copy `.env.example` to `.env`.
3. Generate the Prisma client with `npm run prisma:generate`.
4. Set up the local database with `npm run db:push`.
5. Seed demo dashboards with `npm run db:seed`.
6. Start the app with `npm run dev`.

## Project expectations

- Keep tile behavior schema-driven.
- Do not introduce AI-generated raw React code execution for tiles.
- Expose every AI-created property through the settings system.
- Prefer extending the tile registry instead of hardcoding special cases.

## Before opening a pull request

- Run `npm run lint`.
- Run `npm run build`.
- Update docs if tile schemas, prompts, or setup steps changed.
