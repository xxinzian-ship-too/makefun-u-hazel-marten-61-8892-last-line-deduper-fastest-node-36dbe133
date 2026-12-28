// Last-Line Deduper: keep each line at its last occurrence, in that order.
// Reads the only /input/*.in file, writes /output/<id>.out byte-exactly.
import { readdirSync, readFileSync, writeFileSync, mkdirSync } from "node:fs";
import { join } from "node:path";
const inDir = process.env.MAKEFUN_INPUT_DIR || "/input";
const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
const name = readdirSync(inDir).find((n) => n.endsWith(".in"));
const text = readFileSync(join(inDir, name), "utf8");
const lines = text.split("\n");
if (text.endsWith("\n")) lines.pop();
const seen = new Map();
for (const line of lines) { seen.delete(line); seen.set(line, 1); }
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, name.replace(/\.in$/, ".out")),
  seen.size ? [...seen.keys()].join("\n") + "\n" : "");
