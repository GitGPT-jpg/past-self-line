// SPDX-License-Identifier: MIT
// One Line to Your Past Self Before That Trade
// Writes exactly one line to $MAKEFUN_OUTPUT_DIR/entry.txt (1-280 chars).
import { mkdirSync, writeFileSync } from "node:fs";
import { dirname, resolve } from "node:path";
import { fileURLToPath } from "node:url";

const LINE =
  "Past me, it's you from Sunday night: don't open that 10x leverage long at $52,853 on Dec 3 — by Friday it's $43,100, the liquidation wipes you out, and you're the dip everyone else is buying.";

const scriptDir = dirname(fileURLToPath(import.meta.url));
const outDir = process.env.MAKEFUN_OUTPUT_DIR
  ? resolve(process.env.MAKEFUN_OUTPUT_DIR)
  : "/output";

// Gate: exactly one line, 1-280 characters, no trailing explanation.
if (LINE.length < 1 || LINE.length > 280 || LINE.includes("\n")) {
  throw new Error(`entry line must be one line of 1-280 chars, got ${LINE.length}`);
}

mkdirSync(outDir, { recursive: true });
writeFileSync(resolve(outDir, "entry.txt"), LINE + "\n", "utf8");
