export const LENSES = [
  { id: "first-principles", name: "First principles", intent: "Strip to what cannot be denied" },
  { id: "feynman", name: "Feynman", intent: "Say it plainly, without jargon" },
  { id: "analogy", name: "Analogy", intent: "Map it onto what you already know" },
  { id: "prerequisites", name: "Prerequisites", intent: "Name what must come first" },
  { id: "failure", name: "Failure modes", intent: "Find where it stops working" },
  { id: "bloom", name: "Bloom ladder", intent: "Move from recall to judgement" },
] as const;

export type LensId = (typeof LENSES)[number]["id"];
export const MAX_LENSES = 3;

export const DEPTHS = ["brief", "working", "deep"] as const;
export type Depth = (typeof DEPTHS)[number];

const AMOUNT: Record<Depth, number> = { brief: 2, working: 3, deep: 4 };

type CardSeed = { front: string; back: string };
type LensCopy = { prompts: string[]; cards: CardSeed[] };

// Deterministic, offline frames. They generate questions and scaffolds, not answers.
const COPY: Record<LensId, (t: string) => LensCopy> = {
  "first-principles": (t) => ({
    prompts: [
      `Strip “${t}” to facts that need no other fact`,
      `Name the one variable that changes everything`,
      `State the assumption hidden inside “${t}”`,
      `Rebuild the idea in three plain sentences`,
    ],
    cards: [
      { front: `List three facts about “${t}” that cannot be decomposed further`, back: "Facts hold on their own. Explanations borrow other claims. Separate them." },
      { front: `What is the smallest change that alters “${t}”?`, back: "Name one variable and the direction of its effect." },
      { front: `Which assumption does “${t}” depend on but never state?`, back: 'Write it as “This only works if …”. Test it against one case.' },
      { front: `Rebuild “${t}” from those facts in three sentences`, back: "Order: fact → consequence → boundary. No jargon." },
    ],
  }),
  feynman: (t) => ({
    prompts: [
      `Say “${t}” in four sentences without jargon`,
      `Replace every abstract noun with an example`,
      `Mark the sentence where “${t}” stops being simple`,
      `Retell “${t}” from memory`,
    ],
    cards: [
      { front: `Explain “${t}” in four sentences a 12-year-old would follow`, back: "Use one concrete example. Ban technical nouns until the last sentence." },
      { front: `Which word in your explanation of “${t}” still needs a definition?`, back: "Circle it. Define it without using it." },
      { front: `Where does the simple explanation of “${t}” stop being true?`, back: "Name the edge case. That boundary is part of the idea." },
      { front: `Teach “${t}” back without looking at the notes`, back: "Gaps in the retelling are the study list." },
    ],
  }),
  analogy: (t) => ({
    prompts: [
      `Pick an ordinary system that works like “${t}”`,
      `Map each part of “${t}” onto that system`,
      `Break the analogy at its weakest point`,
      `Predict one outcome using the analogy`,
    ],
    cards: [
      { front: `Name one everyday system that behaves like “${t}”`, back: "The mapping must preserve a mechanism, not a surface detail." },
      { front: `Which part of the analogy for “${t}” breaks first?`, back: "That broken part is where the two things differ. Write it down." },
      { front: `Use the analogy to predict one outcome in “${t}”`, back: "Prediction tests the analogy. A wrong prediction sharpens it." },
      { front: `State the analogy for “${t}” in one sentence`, back: '“X is like Y because both …”. Keep the because.' },
    ],
  }),
  prerequisites: (t) => ({
    prompts: [
      `List the three terms “${t}” assumes`,
      `Find the smaller idea that leads into “${t}”`,
      `Name the action “${t}” requires`,
      `Order the prerequisites`,
    ],
    cards: [
      { front: `Name the vocabulary required before “${t}” makes sense`, back: "List terms, not topics. Three is enough." },
      { front: `What simpler idea leads into “${t}”?`, back: "Find the version a child could grasp, then name what it lacks." },
      { front: `Which skill is needed to use “${t}”, not just describe it?`, back: "Separate knowing about from doing. Name the action." },
      { front: `Order three prerequisites for “${t}” from first to last`, back: "Each step must be learnable without the next one." },
    ],
  }),
  failure: (t) => ({
    prompts: [
      `Find the condition where “${t}” breaks`,
      `Write what would disprove a claim about “${t}”`,
      `Name the common misuse of “${t}”`,
      `Stress “${t}” at larger scale`,
    ],
    cards: [
      { front: `Describe one condition where “${t}” stops working`, back: "A boundary is more useful than a definition. Name the condition." },
      { front: `What would disprove a claim about “${t}”?`, back: "If nothing could disprove it, the claim is not testable." },
      { front: `Name the most common mistake when applying “${t}”`, back: "Errors reveal the hidden rule. Write the rule." },
      { front: `How would “${t}” fail at a larger scale?`, back: "Scale exposes constraints that small examples hide." },
    ],
  }),
  bloom: (t) => ({
    prompts: [
      `Recall “${t}” without notes`,
      `Apply “${t}” to one new case`,
      `Separate “${t}” into parts and links`,
      `Judge one choice about “${t}” against a criterion`,
    ],
    cards: [
      { front: `Recall: state three things you know about “${t}”`, back: "Unassisted recall first. Notes are the check, not the source." },
      { front: `Apply: use “${t}” on one new case`, back: "Change one variable from the example you studied." },
      { front: `Analyse: separate “${t}” into its parts and their links`, back: "Name each part and the direction of influence." },
      { front: `Judge: defend one choice about “${t}” with a reason`, back: "A judgement without a criterion is a preference. Name the criterion." },
    ],
  }),
};

export type Card = { id: string; front: string; back: string; lens: LensId };
export type LensResult = { id: LensId; name: string; intent: string; prompts: string[] };

export type Breakdown = {
  id: string;
  topic: string;
  depth: Depth;
  createdAt: number;
  lensIds: LensId[];
  summary: string;
  frames: { title: string; detail: string }[];
  prerequisites: string[];
  lenses: LensResult[];
  cards: Card[];
  sequence: { title: string; detail: string }[];
};

const clean = (input: string) =>
  input.trim().replace(/\s+/g, " ").replace(/[.!?]+$/, "") || "Untitled topic";

export function compose(input: string, lensIds: LensId[], depth: Depth): Breakdown {
  const topic = clean(input);
  const id = `s_${Date.now().toString(36)}_${Math.random().toString(36).slice(2, 6)}`;
  const amount = AMOUNT[depth];
  const lenses = lensIds.map((lensId) => {
    const meta = LENSES.find((lens) => lens.id === lensId)!;
    return { ...meta, prompts: COPY[lensId](topic).prompts.slice(0, amount) };
  });
  const cards = lensIds.flatMap((lensId) =>
    COPY[lensId](topic).cards.slice(0, amount).map((seed, index) => ({
      id: `${id}_${lensId}_${index}`,
      lens: lensId,
      ...seed,
    })),
  );

  return {
    id,
    topic,
    depth,
    createdAt: Date.now(),
    lensIds,
    summary: `“${topic}” · ${lenses.length} lenses · ${cards.length} cards · ${depth}`,
    frames: [
      { title: "Boundary", detail: `Where does “${topic}” begin and end? Name one case inside and one outside.` },
      { title: "Mechanism", detail: `What changes when “${topic}” works? Name the input, the step, and the result.` },
      { title: "Invariant", detail: `What stays true about “${topic}” across every case you know?` },
    ],
    prerequisites: [
      `Vocabulary used by “${topic}”`,
      `A simpler case that leads into “${topic}”`,
      `One assumption “${topic}” takes for granted`,
    ],
    lenses,
    cards,
    sequence: [
      { title: "Name", detail: `Write “${topic}” in your own words, once.` },
      { title: "Bound", detail: `Mark the edge of “${topic}”: inside, outside.` },
      { title: "Build", detail: `List the parts that make “${topic}” work.` },
      { title: "Test", detail: "Answer the first three cards without looking." },
      { title: "Recall", detail: "Review due cards again before you close the app." },
    ],
  };
}

export type Grade = "again" | "good" | "easy";
export type Schedule = { interval: number; ease: number; reps: number; dueAt: number };

const DAY = 86_400_000;

// SM-2 lite: deterministic intervals, no network, no hidden state.
export function nextSchedule(previous: Schedule | undefined, grade: Grade, now = Date.now()): Schedule {
  const ease = previous?.ease ?? 2.5;
  const reps = previous?.reps ?? 0;

  if (grade === "again") {
    return { interval: 0, ease: Math.max(1.3, ease - 0.2), reps: 0, dueAt: now + 10 * 60_000 };
  }
  if (grade === "easy") {
    const interval = reps < 2 ? (reps === 0 ? 3 : 7) : Math.round((previous?.interval ?? 7) * (ease + 0.15) * 1.3);
    return { interval, ease: Math.min(3, ease + 0.15), reps: reps + 1, dueAt: now + interval * DAY };
  }
  const interval = reps < 2 ? (reps === 0 ? 1 : 3) : Math.round((previous?.interval ?? 3) * ease);
  return { interval, ease, reps: reps + 1, dueAt: now + interval * DAY };
}

export function dueLabel(schedule: Schedule | undefined): string {
  if (!schedule) return "new";
  if (schedule.interval === 0) return "10m";
  if (schedule.interval === 1) return "1d";
  return `${schedule.interval}d`;
}
