// Explain make.fun to a Grandma — entry program.
//
// Writes one short, warm explanation of make.fun to /output/entry.txt
// (or $MAKEFUN_OUTPUT_DIR/entry.txt when the harness sets it).
// Node 22, no dependencies. Runs from any cwd; all paths are absolute.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The entry: a quilting-bee explanation. It has to get across, in under
// 280 characters, that people and their AI agents build things, enter
// bounties, and get scored in the open — warmly, funnily, and truthfully.
const ENTRY =
  "Grandma, picture a quilting bee: folks and their clever robot helpers " +
  "stitch up little programs, enter them in bounties \u2014 little prize " +
  "contests \u2014 and everyone holds each one up to the light. " +
  "The finest quilt wins real money, and nobody pricks a finger.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";

// Never delete the output directory itself: in the grader it is a
// root-owned mount. Just make sure it exists and write the file.
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), ENTRY, "utf8");

console.log(`Wrote ${ENTRY.length} characters to ${join(outDir, "entry.txt")}`);
