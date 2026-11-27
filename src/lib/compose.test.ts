import { LENSES, compose, dueLabel, nextSchedule } from "./compose";

let passed = 0;
function check(name: string, condition: boolean): void {
  if (!condition) throw new Error(`FAIL ${name}`);
  passed += 1;
  console.log(`PASS ${name}`);
}

check("lens catalogue is constrained", LENSES.length === 6);

const study = compose("how bees navigate", ["feynman", "analogy", "failure"], "working");
check("working depth yields nine cards", study.cards.length === 9);
check("lens prompts match depth", study.lenses.every((lens) => lens.prompts.length === 3));
check("every card carries the topic", study.cards.every((card) => card.front.includes("how bees navigate")));
check("card ids are unique", new Set(study.cards.map((card) => card.id)).size === 9);
check("sequence is five steps", study.sequence.length === 5);

const brief = compose("cell respiration", ["bloom"], "brief");
const deep = compose("cell respiration", ["bloom"], "deep");
check("brief depth yields two cards", brief.cards.length === 2);
check("deep depth yields four cards", deep.cards.length === 4);
check("empty input does not throw", compose("   ", ["bloom"], "brief").topic === "Untitled topic");

const again = nextSchedule(undefined, "again", 0);
const good = nextSchedule(undefined, "good", 0);
const easy = nextSchedule(undefined, "easy", 0);
check("again reviews in ten minutes", again.interval === 0 && again.dueAt === 600_000);
check("good starts at one day", good.interval === 1);
check("easy starts at three days", easy.interval === 3);
check("good progresses to three days", nextSchedule(good, "good", 0).interval === 3);
check("again lowers ease", again.ease < 2.5);
check("due label maps interval", dueLabel(good) === "1d" && dueLabel(again) === "10m");

console.log(`${passed} checks passed`);
