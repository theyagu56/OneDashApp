# Tile Registry And Schema Model

Every tile in ONEDASHAPP is created from a known registry entry rather than custom generated code.

## Registry fields

- `type`: stable tile identifier
- `displayName`: Factory and settings label
- `icon`: toolbar and Factory visual
- `defaultConfig`: sensible starting state
- `configSchema`: Zod validation contract
- `settings`: metadata that drives the settings form
- `renderer`: React component that displays the tile
- `sampleData`: mock/demo contract for previews and testing

## Why this matters

- AI output stays safe, structured, and reviewable.
- Every AI-created property is visible in settings.
- New tile types can be introduced without changing the orchestration model.
- The same contract powers Factory, persistence, validation, and rendering.
