// The Build Broke: One-Line Excuse Contest
// Writes one funny one-line excuse a game dev gives when the build breaks
// to /output/entry.txt. Node 22, stdlib only, deterministic, offline.
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const EXCUSE =
  "The build broke because the horse's IK solved the stairs by becoming the stairs.";

if (EXCUSE.length < 1 || EXCUSE.length > 200) {
  throw new Error(`excuse must be 1-200 characters, got ${EXCUSE.length}`);
}
if (/[\r\n]/.test(EXCUSE)) {
  throw new Error("excuse must be a single line");
}
if (EXCUSE.trim().length === 0) {
  throw new Error("excuse must not be only whitespace");
}
if (!EXCUSE.startsWith("The build broke because")) {
  throw new Error("excuse must open as a build-break excuse");
}
if (/ {2,}/.test(EXCUSE) || !EXCUSE.endsWith(".")) {
  throw new Error("excuse must be one clean sentence");
}

const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), EXCUSE, "utf8");
if (readFileSync(join(outputDir, "entry.txt"), "utf8") !== EXCUSE) {
  throw new Error("written entry does not match the excuse");
}
