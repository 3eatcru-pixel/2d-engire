import { cpSync, existsSync, mkdirSync, rmSync } from "node:fs";
import { join, resolve } from "node:path";
import { paths, readJson } from "./package-utils.mjs";

const [packId, targetDirectory = "examples/installed-assets"] = process.argv.slice(2);

if (!packId) {
  throw new Error("Usage: npm run assets:install -- <pack-id> [target-directory]");
}

const packageDirectory = join(paths.packageRoot, packId);
const manifestPath = join(packageDirectory, "manifest.json");

if (!existsSync(manifestPath)) {
  throw new Error(`Unknown asset pack "${packId}". Run npm run assets:generate first.`);
}

const manifest = readJson(manifestPath);
const destination = resolve(paths.repoRoot, targetDirectory, packId);
rmSync(destination, { recursive: true, force: true });
mkdirSync(destination, { recursive: true });
cpSync(join(packageDirectory, "assets"), join(destination, "assets"), { recursive: true });
cpSync(manifestPath, join(destination, "manifest.json"));

console.log(`Installed ${manifest.assetCount} assets from ${packId} into ${destination}`);
