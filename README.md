# Forma

A topic goes in; frames, recall cards and a five-step path come out — composed locally, with no search and no network.

**Reviewed 2026-11-27** · one-day build · 9 commits

- **What it is** — An Expo study surface that turns one topic into lenses, frames, graded cards, prerequisites and a path
- **Focus** — Kill the search-and-wander loop: hand the learner a usable board the moment they type a topic
- **Learning outcome** — Name a topic's boundary, mechanism and invariant, then recall it on a spaced interval
- **Innovation** — Deterministic offline decomposition instead of a model call: prompts are reproducible and the app never invents an answer
- **Build** — 2026-11-27, one-day build, 9 commits

## Screenshots / evidence

Captured 2026-11-27 from the running web surface at `localhost:8082` (1000 × 1688 px), with a real typed topic and no mock data.

### Compose

Topic, three selected lenses, deep depth, one action.

![Forma compose surface](docs/screenshots/home.png)

### Card front

One prompt at a time, counter and a single Reveal control; the frame map sits below.

![Forma recall card front](docs/screenshots/study-card.png)

### Card back

Scaffold, lens tag and the three grading choices. Intervals: ten minutes, one day, three days.

![Forma recall card back with grading](docs/screenshots/study-answer.png)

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

## Details

- `src/lib/compose.ts` — six lenses, 2/3/4 cards per lens by depth, SM-2 lite grading
- `src/lib/store.ts` — session-scoped library; nothing is persisted past the session
- `src/components/ui.tsx` — shared Pressable primitives with focus, hover and 44 px targets
- Paper-and-ink palette: warm off-white, near-black ink, one sage accent, hairline rules, serif display
- Verified 2026-11-27: Lighthouse accessibility 100, best practices 100; ink/paper contrast 15.08:1; typecheck 0 errors; lint clean; 15/15 engine checks; web export succeeded
