import { mkdirSync, writeFileSync } from "node:fs";

const text = "Recalculating... recalculating... nope, I'm out — you're officially somewhere, ask a pigeon.";

const characterCount = [...text].length;
if (characterCount < 1 || characterCount > 200) {
  throw new Error("Entry must be 1-200 characters.");
}
if (text.includes("\n") || text.includes("\r")) {
  throw new Error("Entry must be a single line.");
}
if (text.trim().length === 0) {
  throw new Error("Entry must not be only whitespace.");
}
if (text !== text.trim()) {
  throw new Error("Entry must not have leading or trailing whitespace.");
}

const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outputDir, { recursive: true });
writeFileSync(outputDir + "/entry.txt", text + "\n", "utf8");
console.log(text);
console.log(`Characters: ${characterCount}`);
