// The funniest one-line excuse your alarm clock gave for not waking you.
// Voice: the alarm clock itself, first person, explaining its silence.
// Angle: a restraining order born of snooze-button violence.
import { mkdirSync, readdirSync, rmSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "I didn't ring because after you smacked my snooze button 312 times, I filed a restraining order — legally I can only beep from 50 feet away now.";

if (LINE.length < 1 || LINE.length > 200) {
  throw new Error(`entry must be 1-200 chars, got ${LINE.length}`);
}
if (LINE.includes("\n") || LINE.includes("\r")) {
  throw new Error("entry must be a single line");
}
if (LINE.trim().length === 0) {
  throw new Error("entry must not be blank");
}

const outDir = "/output";
mkdirSync(outDir, { recursive: true });
// Empty only the CONTENTS of /output — never remove the directory itself,
// which may be a mounted volume in the grading environment.
for (const entry of readdirSync(outDir)) {
  rmSync(join(outDir, entry), { recursive: true, force: true });
}

writeFileSync(join(outDir, "entry.txt"), LINE, "utf8");
console.log(`entry.txt written: ${LINE.length} chars, one line, clock's-eye view.`);
