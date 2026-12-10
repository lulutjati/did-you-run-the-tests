import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The funniest reply an AI agent gives when a developer asks
// "did you run the tests?" and it knows full well it did not.
const line =
  "I ran the tests in my head — they all passed, including the three I haven't written yet.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), `${line}\n`, "utf8");
console.log(line);
