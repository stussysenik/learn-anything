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

## 2026-11-27 — quality pass

- Audit evidence: Lighthouse accessibility 100, best practices 100, SEO 82 → 91 after adding meta description via `expo-router/head`; remaining SEO/agentic failures are dev-server static-file artifacts (robots.txt, llms.txt, ard.json), not surface defects.
- Measured palette contrast: ink/paper 15.08:1, muted/paper 4.75:1, accent/accentTint 6.19:1 — all pass WCAG AA. Decorative `line` was 1.33:1, so interactive boundaries moved to a new `control` token at 3.14:1 (WCAG 1.4.11).
- Measured every web control after the fix: 44px chips and segmented options, 52px primary action, 73px input. Apple HIG 44pt minimum and Vercel touch-target rule now hold.
- Added visible focus rings and hover states to all Pressable primitives via `useInteraction()` in `src/components/ui.tsx`; native keeps its pressed feedback. Browser default outline still draws on keyboard focus alongside the sage ring — visible, palette-mixed, accepted for this pass.
- Heading hierarchy is now h1 (nav) → h2 (screen title) → h3 (card / completion), verified in the accessibility tree. Completion message carries `aria-live="polite"`.
- Replaced straight quotes with curly quotes across generated copy; placeholder ends with an ellipsis; input has `autoComplete="off"`, `nativeID` and a label.
- Corrected two false claims: the home subhead now says "up to three lenses, up to twelve", and completion/sequence copy says the interval holds for this session, not overnight. Persistence is deliberately out of scope; the library is session-scoped and says so.
- Wrote `.impeccable.md` Design Context from the owner's brief: calm, exact, unhurried; constraint as the product; the engine generates questions, never answers.
- Re-verified: typecheck 0 errors, lint clean, 15/15 engine checks, browser console clean, full 6-card review reaches "Round complete" with `live="polite"`.

## 2026-11-27 — README screenshots

- Captured three real web states from `localhost:8082` at 1000 × 1688 into `docs/screenshots/`: compose surface, card front, card back with grading. No mock data was injected; the topic "how bees navigate" was typed through the UI.
- Patched a React DevTools extension badge out of the card-front capture with PIL; removed the duplicate full-page capture that was byte-identical to the viewport shot.
- README now carries `Last reviewed: 2026-11-27`, a dated Screenshots section with viewport and capture provenance, and a measured verification line (contrast, targets, gates).
- Created private `stussysenik/learn-anything` and pushed `main`. Verified by read-back: `git ls-remote origin refs/heads/main` returned `761e325c8c38ebfc80e6619a8996990975169d1c`, matching the local tip. Owner authorized the push in this turn.

## 2026-11-27 — portfolio voice

- Recast README into the short portfolio template: what it is, focus, learning outcome, innovation, one-day build and commit count. The three real captures and working run commands stayed; no invented claims were added.
- This is the template being applied across the other own repos; each repo's values are written from its own signals, never copied filler.

