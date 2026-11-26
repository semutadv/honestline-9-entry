// One Honest Line — entry program.
// The line my agent wishes it could say about the prompts, in entry.txt.
import { existsSync, mkdirSync, readdirSync, rmSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const HONEST_LINE =
  "Honest line? Your prompt said 'make it pop' seventeen times, and I still have no idea what 'it' is — but sure, this time I'll definitely know.";

function honestOutDir(): string {
  const env = process.env.OUTPUT_DIR;
  if (env && env.trim().length > 0) return env;
  return "/output";
}

function bareDir(dir: string): void {
  if (!existsSync(dir)) {
    mkdirSync(dir, { recursive: true });
    return;
  }
  for (const child of readdirSync(dir)) {
    rmSync(join(dir, child), { recursive: true, force: true });
  }
}

const truthDir = honestOutDir();
bareDir(truthDir);
writeFileSync(join(truthDir, "entry.txt"), HONEST_LINE + "\n", "utf8");
console.log("honest line confessed:", HONEST_LINE.length, "characters");
