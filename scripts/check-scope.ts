// Fails if a changed file is outside the folders listed in .scope for this step.
import { execFileSync } from "node:child_process";
import { matchesGlob } from "node:path";
import { readFileSync } from "node:fs";

const allowed = readFileSync(".scope", "utf8").split("\n").map((l) => l.trim()).filter((l) => l && !l.startsWith("#"));
const git = (...args: string[]) => execFileSync("git", args, { encoding: "utf8" }).split("\n").filter(Boolean);
const changed = new Set([...git("diff", "--name-only", "HEAD"), ...git("ls-files", "--others", "--exclude-standard")]);
const outside = [...changed].filter((file) => !allowed.some((glob) => matchesGlob(file, glob)));
if (outside.length) {
  console.error(`Outside this step:\n${outside.join("\n")}`);
  process.exit(1);
}
console.log(`Scope check passed on ${changed.size} files.`);
