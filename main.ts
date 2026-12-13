import { readFileSync, writeFileSync, mkdirSync } from "node:fs";
import { generateLine } from "./generator.js";

// Canonical seed 4341 reproduces the selected entry line exactly.
// The generated line must match submission.txt (ignoring surrounding
// whitespace); entry.txt is written without a trailing newline.
const line = generateLine(4341);
const submission = readFileSync(new URL("./submission.txt", import.meta.url), "utf8").trim();
if (line !== submission) {
  console.error("generated line does not match submission.txt");
  console.error("generated:  " + line);
  console.error("submission: " + submission);
  process.exit(1);
}
console.log(line);
mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line, "utf8");
