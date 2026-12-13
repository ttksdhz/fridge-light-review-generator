import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const dir = dirname(fileURLToPath(import.meta.url));
const text = readFileSync(join(dir, "submission.txt"), "utf8");
const found = text.split(/\r?\n/).find((l) => l.startsWith("Line: "));
if (!found) {
  console.error("submission line not found in submission.txt");
  process.exit(1);
}
const line = found.slice("Line: ".length).trim();
if (line.length === 0 || line.length > 160) {
  console.error(`submission line must be 1-160 characters, got ${line.length}`);
  process.exit(1);
}
mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line);
if (readFileSync("/output/entry.txt", "utf8") !== line) {
  console.error("failed to verify /output/entry.txt contents");
  process.exit(1);
}
console.log(line);
