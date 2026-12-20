// Worst advice confession: one line, at most 140 characters, cost included.
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const adviceLine =
  "I followed 'fake it till you make it' into a marathon I hadn't trained for; my knees now file weekly complaints.";

if (adviceLine.trim() !== adviceLine) throw new Error("advice must not have surrounding whitespace");
if (adviceLine.includes("\n")) throw new Error("advice must be one line only");
if (adviceLine.length > 140) throw new Error("advice exceeds 140 characters");

const emitDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(emitDir, { recursive: true });
const emitFile = join(emitDir, "entry.txt");
writeFileSync(emitFile, adviceLine + "\n", "utf8");
const adviceBack = readFileSync(emitFile, "utf8").trim();
if (adviceBack !== adviceLine) throw new Error("advice read-back mismatch");
console.log(adviceLine);
console.log(`characters: ${adviceLine.length}`);
