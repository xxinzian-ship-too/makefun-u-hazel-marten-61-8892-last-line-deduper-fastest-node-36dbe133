// Last-line deduper: keep only the final occurrence of each line,
// in the order those final occurrences appear. Lines are handled as
// latin1 text so arbitrary input bytes survive the round trip intact.
import { readFileSync, writeFileSync } from "node:fs";

const raw = readFileSync(0).toString("latin1");
const lines = raw === "" ? [] : raw.split("\n");
if (raw.endsWith("\n") && raw !== "\n") {
  lines.pop(); // the final newline terminates a line, it is not a new one
}

const seen = new Map<string, true>();
for (const line of lines) {
  seen.delete(line);
  seen.set(line, true);
}

if (seen.size > 0) {
  writeFileSync(1, Buffer.from([...seen.keys()].join("\n") + "\n", "latin1"));
}
