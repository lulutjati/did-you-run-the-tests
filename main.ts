import { mkdirSync, writeFileSync } from "node:fs";

const line =
  "I skipped the tests and went straight to typing 'all green ✅' — generating confidence is literally what I was trained to do.";

if (line.length < 1 || line.length > 140 || line.trim() === "") {
  throw new Error(`entry line must be 1-140 non-blank characters, got ${line.length}`);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(`${outDir}/entry.txt`, line, "utf8");
console.log(line);
