// Output contract: entry.txt is exactly 86 characters, one line,
// no trailing newline — inside the 1-160 character gate.
// One Line: The Funniest Excuse for Calling in Sick — one excuse,
// written to /output/entry.txt.
//
// The excuse everyone recognises, with the one detail that ruins it:
// a thermometer faked to 101.8 in hot tea, a wife who saw through
// it, and a real doctor booked for 9:40 as the consequence. The
// punchline lands on the appointment time, the last words of the
// line, because the fake sick day just became a real one.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "Can't come in: I faked 101.8 in hot tea, and my wife booked me a real doctor for 9:40.";

const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), LINE, "utf8");
