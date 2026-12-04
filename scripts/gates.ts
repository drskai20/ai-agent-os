// Runs the 8 gates in order and stops at the first failure.
import { spawnSync } from "node:child_process";

const gates = ["typecheck", "lint", "test", "check:copy", "check:scope", "check:green", "check:secrets", "test:e2e"];
for (const [i, gate] of gates.entries()) {
  console.log(`\nGate ${i + 1} of ${gates.length}: ${gate}`);
  if (spawnSync("pnpm", ["run", gate], { stdio: "inherit" }).status !== 0) {
    console.error(`\nStopped at gate ${i + 1}: ${gate}`);
    process.exit(1);
  }
}
console.log("\nAll 8 gates passed.");
