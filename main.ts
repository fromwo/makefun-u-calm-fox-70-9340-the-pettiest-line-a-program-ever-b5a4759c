import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The pettiest line a program ever delivered.
// v1: the app asks for five stars the exact second it crashes.
const ENTRY =
  "The app asked me to rate it five stars the second it crashed, like a waiter asking for a tip while dropping my dinner on the floor.";

if (ENTRY.length < 1 || ENTRY.length > 140) {
  throw new Error(`entry must be 1-140 characters, got ${ENTRY.length}`);
}
if (/\r|\n/.test(ENTRY)) {
  throw new Error("entry must be a single line");
}
if (ENTRY !== ENTRY.trim()) {
  throw new Error("entry must not have leading or trailing whitespace");
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), ENTRY, "utf8");
console.log(`wrote ${ENTRY.length} characters`);
