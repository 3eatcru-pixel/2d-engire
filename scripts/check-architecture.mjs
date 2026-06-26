import { existsSync } from "node:fs";
import { join } from "node:path";

const requiredPaths = [
  "engine/core/src",
  "engine/ecs/src",
  "engine/renderer/src",
  "engine/physics/src",
  "engine/tilemap/src",
  "apps/editor",
  "apps/launcher",
  "asset-packs",
  "benchmarks",
  "docs/adr",
  ".ai"
];

const missing = requiredPaths.filter((path) => !existsSync(join(process.cwd(), path)));

if (missing.length > 0) {
  console.error(`Missing required architecture paths:\n${missing.join("\n")}`);
  process.exit(1);
}

console.log("Architecture paths OK.");
