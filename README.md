# ONEDASHAPP

ONEDASHAPP is a production-minded AI Tile Dashboard built with structured tile specs instead of arbitrary AI-generated React code. Users can add premium dashboard tiles from Factory or create and update them through natural-language chat.

## Tech stack

- Next.js 15 App Router
- TypeScript
- Tailwind CSS
- shadcn-style UI primitives
- Zustand
- React Grid Layout
- Prisma + SQLite
- Zod
- Framer Motion
- TanStack Query
- Lucide icons

## Local setup

```bash
npm install
copy .env.example .env
npm run prisma:generate
npm run db:push
npm run db:seed
npm run dev
```

Open `http://localhost:3000`.

## Environment variables

```env
DATABASE_URL="file:./dev.db"
OPENAI_API_KEY=""
GEMINI_API_KEY=""
```

## Database setup

- `npm run prisma:generate` generates the Prisma client.
- `npm run db:push` creates the SQLite schema locally.
- `npm run db:seed` seeds one personal and one work dashboard.

## Run commands

- `npm run dev`
- `npm run build`
- `npm run start`
- `npm run lint`

## Mock mode

If `OPENAI_API_KEY` or `GEMINI_API_KEY` is not configured, ONEDASHAPP uses the mock provider so the full dashboard and AI chat flow still work for demos and UI development.

## Supported tile types

- Weather
- Stock
- Calendar
- Tasks
- Clock
- News
- Air Quality
- Commute
- Habits
- AI Summary

## How AI chat works

1. The user submits a natural-language prompt.
2. The selected provider adapter returns a structured tile intent.
3. Zod validates the intent.
4. The app creates or updates a registry-backed tile.
5. All resulting properties remain editable in the settings drawer.

## Future extension ideas

- Real weather, stock, and news adapters
- Background refresh workers and cron execution
- Provider-native structured outputs for OpenAI and Gemini
- External calendar and tasks integrations
- Multi-user dashboard sharing and permissions
