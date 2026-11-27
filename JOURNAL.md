# Journal

Append-only. Decisions and their reasons live here, not in code comments.

## 2026-11-27

- Scaffolded Expo SDK 57 project with Expo Router and `src/app/` routes, per project rules.
- Chose a deterministic offline composition engine over a network model: the product's promise is zero wandering, and a local engine keeps that claim honest on day one. Frames produce questions and scaffolds, never invented answers.
- Constrained the surface to six lenses, three selected, depth-set card counts, five sequence steps and three recent studies. This is the "constrained todo" reading: a fixed budget of choices and one next action at a time.
- Set the visual base to paper-and-ink Scandinavian: warm off-white `#F5F2EB`, ink `#1E1D1A`, one sage accent `#2F5D50`, hairline rules, serif display, 4-point spacing. Colour marks state only.
- Kept the library session-scoped and labelled it as such; no persistence claim without a store.
- Added `react-native-reanimated` at the SDK-compatible version to resolve an npm peer conflict from expo-router's optional peer, then added TypeScript and ESLint gates.
- Engine checks: 15/15 pass. Typecheck and lint pass after the UI slice.
