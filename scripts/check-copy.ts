import { globSync, readFileSync } from "node:fs";
import { checkCopy } from "./copy-rules";

// The database schema holds code names, not screen words.
const files = globSync("src/**/*.{ts,tsx}").filter((f) => !f.startsWith("src/lib/db/schema"));
const problems = files.flatMap((f) => checkCopy(f, readFileSync(f, "utf8")));
if (problems.length) {
  console.error(problems.join("\n"));
  process.exit(1);
}
console.log(`Copy check passed on ${files.length} files.`);
