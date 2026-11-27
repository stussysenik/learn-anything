# Forma

A cross-platform learning loom. Enter one topic, choose up to three lenses, and get a composite study surface: frames, lens prompts, spaced-repetition cards, prerequisites, and a five-step path.

The engine is deterministic and offline. It generates questions and scaffolds, not answers or fetched content. Nothing leaves the device; the library lasts for the session.

**Last reviewed: 2026-11-27**

## Screenshots

Captured 2026-11-27 from the running web surface at `localhost:8082` (1000 × 1688 px). Light theme is the base; no filters or mock data were used in these captures.

### Compose

Topic input, lens selection (3 / 3), depth selection, and the single Compose action.

![Forma compose surface](docs/screenshots/home.png)

### Recall card — front

One card at a time, with a counter and a single Reveal action. The map of frames is already visible below.

![Forma recall card front](docs/screenshots/study-card.png)

### Recall card — back

The scaffold, its lens, and the three grading actions. Intervals are ten minutes, one day, and three days.

![Forma recall card back with grading](docs/screenshots/study-answer.png)

## What you get

- **Frames** — boundary, mechanism, and invariant prompts for the topic
- **Lenses** — first principles, Feynman, analogy, prerequisites, failure modes, Bloom ladder
- **Recall** — 2, 3, or 4 cards per lens by depth, graded Again / Good / Easy
- **Prerequisites** — the vocabulary, simpler case, and assumption the topic rests on
- **Path** — five steps from shape to return, shown on every study screen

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
- `docs/screenshots/` — captures used in this README

## Design

Paper-and-ink Scandinavian base: warm off-white, near-black ink, one sage accent, hairline rules, serif display, four-point spacing. Constraints are part of the product: six lenses, three selected, fixed card counts per depth, five steps, three recent studies.

Verified 2026-11-27: Lighthouse accessibility 100 and best practices 100; measured text contrast 15.08:1 (ink on paper) and 4.75:1 (muted on paper); interactive borders 3.14:1; 44 px minimum touch targets; typecheck 0 errors; lint clean; 15/15 engine checks; web export succeeded.
