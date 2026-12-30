import { existsSync } from "node:fs";
import { spawnSync } from "node:child_process";
import path from "node:path";
import { fileURLToPath } from "node:url";

const projectRoot = path.resolve(
  path.dirname(fileURLToPath(import.meta.url)),
  "..",
);
const nextCli = path.join(
  projectRoot,
  "node_modules",
  "next",
  "dist",
  "bin",
  "next",
);

if (existsSync(nextCli)) process.exit(0);

console.log("Next.js dependencies are missing; installing locked dependencies.");

const isWindows = process.platform === "win32";
const result = spawnSync(
  isWindows ? "npm.cmd" : "npm",
  ["ci", "--ignore-scripts"],
  {
    cwd: projectRoot,
    stdio: "inherit",
    shell: isWindows,
  },
);

if (result.error) {
  console.error(`Could not install dependencies: ${result.error.message}`);
  process.exit(1);
}

process.exit(result.status ?? 1);
