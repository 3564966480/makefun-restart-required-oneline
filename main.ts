// Restart Required to Update: The Honest One-Line Popup
// One brutally honest line about the update popup that arrives
// at the worst possible moment, forty unsaved tabs and all.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const POPUP_LINE =
  "Restart required: I picked the exact moment you finally found your flow, and your 40 unsaved tabs are coming with me.";

function outputDirectory(): string {
  const configured = process.env.MAKEFUN_OUTPUT_DIR?.trim();
  return configured && configured.length > 0 ? configured : "out";
}

function deliver(line: string): void {
  const directory = outputDirectory();
  mkdirSync(directory, { recursive: true });
  writeFileSync(join(directory, "entry.txt"), `${line}\n`, "utf8");
  console.log(line);
}

if (POPUP_LINE.length > 199) {
  throw new Error(`entry line is ${POPUP_LINE.length} characters, over the 199 limit`);
}

deliver(POPUP_LINE);
