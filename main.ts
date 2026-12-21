import { createRequire } from "node:module";
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";
import { fileURLToPath } from "node:url";

const require = createRequire(import.meta.url);
const generatorPath = fileURLToPath(new URL("./generator.js", import.meta.url));
const { generateEntry } = require(generatorPath);

const entry = generateEntry();
if (typeof entry !== "string" || entry.length < 1 || entry.length > 1000) {
  const actual = typeof entry === "string" ? entry.length : "non-string";
  throw new Error(`Entry must be 1-1000 characters; got ${actual}.`);
}

const outputDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), entry, "utf8");
console.log(entry);
