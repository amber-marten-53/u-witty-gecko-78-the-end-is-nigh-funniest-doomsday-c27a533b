// u-witty-gecko-78-the-end-is-nigh-funniest-doomsday-c27a533b
// Writes doomsday prediction to /output/entry.txt

import { writeFileSync, mkdirSync } from "fs";

const outputDir = "/output";
const outputFile = `${outputDir}/entry.txt`;

const entry = "October 3, 2026 — The group chat 'Family' finally agrees on a restaurant. Reality collapses from the paradox.";

try {
  mkdirSync(outputDir, { recursive: true });
  writeFileSync(outputFile, entry, "utf-8");
  console.log("Entry written to", outputFile);
} catch (err) {
  console.error("Failed to write entry:", err);
  process.exit(1);
}