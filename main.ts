import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const text =
  "Sorry I'm late—I helped someone look for their phone, and they were using its flashlight.";
const characterCount = [...text].length;

if (/[\r\n\u2028\u2029]/u.test(text) || characterCount < 1 || characterCount > 140) {
  throw new Error("Entry must be a single line of 1 to 140 characters.");
}

const outputDirectory = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outputDirectory, { recursive: true });
writeFileSync(join(outputDirectory, "entry.txt"), `${text}\n`, "utf8");
