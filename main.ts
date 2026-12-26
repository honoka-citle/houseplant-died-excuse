import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// My houseplant died: one sentence, from the plant.
// The plant reframes death as early retirement — the watering schedule
// was guilt-driven, the conversation only happened during apologies,
// and the windowsill had simply seen enough. Dignity, not wilting.
// Within the 200-character limit.
const line =
  "I didn't die, I retired early: you watered me on a schedule called 'whenever guilt strikes,' talked to me only during apologies, and honestly, the windowsill had seen enough.";

const dir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(dir, { recursive: true });
writeFileSync(join(dir, "entry.txt"), line + "\n");
