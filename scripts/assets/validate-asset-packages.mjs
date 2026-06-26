import { existsSync, readdirSync, statSync } from "node:fs";
import { join } from "node:path";
import { paths, readJson } from "./package-utils.mjs";

const packageRoot = paths.packageRoot;
const packageJsonPath = join(paths.repoRoot, "package.json");
const rootPackage = readJson(packageJsonPath);
const catalogPath = join(packageRoot, "catalog.json");

if (!rootPackage.workspaces.includes("asset-packs/*")) {
  throw new Error("Root package.json must include asset-packs/* as a workspace.");
}

const packages = rootPackage.workspaces.includes("asset-packs/*")
  ? readPackageDirectories(packageRoot)
  : [];

if (packages.length === 0) {
  throw new Error("No asset packages found. Run npm run assets:generate first.");
}

if (!existsSync(catalogPath)) {
  throw new Error("Missing asset-packs/catalog.json. Run npm run assets:generate first.");
}

const catalog = readJson(catalogPath);
if (catalog.packCount !== packages.length) {
  throw new Error("Asset catalog pack count does not match package directories.");
}

for (const packageDirectory of packages) {
  const packageJson = readJson(join(packageDirectory, "package.json"));
  const manifest = readJson(join(packageDirectory, "manifest.json"));

  if (!packageJson.beatcru?.assetPack) {
    throw new Error(`${packageJson.name} is missing beatcru.assetPack metadata.`);
  }

  if (packageJson.name !== manifest.packageName) {
    throw new Error(`${packageDirectory} package name does not match manifest.`);
  }

  if (!Array.isArray(manifest.files) || manifest.files.length === 0) {
    throw new Error(`${packageJson.name} manifest has no files.`);
  }

  if (!manifest.coverAssetId || !manifest.coverPath) {
    throw new Error(`${packageJson.name} manifest is missing cover metadata.`);
  }

  if (!manifest.categories || !manifest.roles) {
    throw new Error(`${packageJson.name} manifest is missing category or role summary.`);
  }

  const ids = new Set();
  for (const asset of manifest.files) {
    if (ids.has(asset.id)) {
      throw new Error(`${packageJson.name} has duplicate asset id: ${asset.id}`);
    }
    ids.add(asset.id);

    for (const field of ["kind", "category", "role", "tags", "rules"]) {
      if (asset[field] === undefined) {
        throw new Error(`${packageJson.name} asset ${asset.id} missing ${field}.`);
      }
    }

    const assetPath = join(packageDirectory, asset.path);
    if (!existsSync(assetPath)) {
      throw new Error(`${packageJson.name} missing asset file: ${asset.path}`);
    }
    if (statSync(assetPath).size !== asset.bytes) {
      throw new Error(`${packageJson.name} asset size mismatch: ${asset.path}`);
    }
  }
}

console.log(`Validated ${packages.length} asset packages and catalog.`);

function readPackageDirectories(root) {
  if (!existsSync(root)) return [];
  return readJsonSafeDirectories(root);
}

function readJsonSafeDirectories(root) {
  return readdirSync(root, { withFileTypes: true })
    .filter((entry) => entry.isDirectory())
    .map((entry) => join(root, entry.name))
    .filter((directory) => existsSync(join(directory, "package.json")));
}
