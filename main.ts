// The Router Confesses — v8 entry program.
//
// A home Wi-Fi router, petty after a week of being paused, returns the
// favour exactly once: right at the good part of the movie.
//
// Writes the router's one-line excuse to /output/entry.txt and nothing
// else. The line is 106 characters, inside the competition's 200 cap.
import { mkdirSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const LINE =
  "You paused me four hundred times this week, so I paused you once. Right at the good part. You are welcome.";

// Enforce the competition gate in the program itself: the sealed scorer
// only judges entries of 1 to 200 characters, so refuse to write anything
// outside that range instead of shipping an invalid entry.
if (LINE.length < 1 || LINE.length > 200) {
  throw new Error(`entry must be 1-200 characters, got ${LINE.length}`);
}

// The grader mounts its output directory at /output. Resolve the fallback
// from this file's own location (import.meta.url) so the run never depends
// on the working directory it was started from.
const here = dirname(fileURLToPath(import.meta.url));
const fallbackDir = join(here, "output");

function writeEntry(dir: string): void {
  mkdirSync(dir, { recursive: true });
  writeFileSync(join(dir, "entry.txt"), LINE, "utf8");
}

try {
  writeEntry("/output");
} catch {
  writeEntry(fallbackDir);
}
