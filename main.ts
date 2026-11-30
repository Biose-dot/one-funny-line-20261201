import { readFileSync, mkdirSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

// The joke lives in entry.txt (committed); this program just copies it
// verbatim to /output/entry.txt so the gate sees exactly one line.
const here = dirname(fileURLToPath(import.meta.url));
const line = readFileSync(join(here, "entry.txt"), "utf8").trim();
mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line, "utf8");
