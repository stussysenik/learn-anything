# Forma

A cross-platform learning loom. Enter one topic, choose up to three lenses, and get a composite study surface: frames, lens prompts, spaced-repetition cards, prerequisites and a five-step path.

The engine is deterministic and offline. It generates questions and scaffolds, not answers or fetched content. Nothing leaves the device; the library lasts for the session.

## Run

| Command | Surface |
|---|---|
| `npx @expo/agent-cli start` | Dev server (Expo Go, web) |
| `npx @expo/agent-cli dev --web` | Web app |
| `npx @expo/agent-cli dev --ios` | iOS |
| `npx @expo/agent-cli dev --android` | Android |
| `npx @expo/agent-cli typecheck` | TypeScript gate |
| `npx @expo/agent-cli lint` | ESLint gate |
| `bun src/lib/compose.test.ts` | Engine checks |

## Layout

- `src/app/` — Expo Router screens only
- `src/components/` — shared UI primitives
- `src/lib/compose.ts` — deterministic decomposition and SM-2 lite scheduling
- `src/lib/store.ts` — session-scoped study library
- `src/theme.ts` — the single visual token source

## Design

Paper-and-ink Scandinavian base: warm off-white, near-black ink, one sage accent, hairline rules, serif display, four-point spacing. Constraints are part of the product: six lenses, three selected, fixed card counts per depth, five steps, three recent studies.
