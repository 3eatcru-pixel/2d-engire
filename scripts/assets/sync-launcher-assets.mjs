import { copyFileSync, existsSync, mkdirSync, rmSync } from "node:fs";
import { dirname, join } from "node:path";
import { paths, readJson } from "./package-utils.mjs";

const launcherAssetRoot = join(paths.repoRoot, "apps", "launcher", "public", "asset-packs");
const catalogPath = join(paths.packageRoot, "catalog.json");

if (!existsSync(catalogPath)) {
  throw new Error("Missing asset-packs/catalog.json. Run npm run assets:generate first.");
}

const catalog = readJson(catalogPath);
rmSync(launcherAssetRoot, { recursive: true, force: true });
mkdirSync(launcherAssetRoot, { recursive: true });
copyFileSync(catalogPath, join(launcherAssetRoot, "catalog.json"));

for (const pack of catalog.packs) {
  const packTarget = join(launcherAssetRoot, pack.id);
  mkdirSync(packTarget, { recursive: true });
  copyFileSync(join(paths.packageRoot, pack.manifestPath), join(packTarget, "manifest.json"));

  const sourceCover = join(paths.packageRoot, pack.coverPath);
  const targetCover = join(launcherAssetRoot, pack.coverPath);
  mkdirSync(dirname(targetCover), { recursive: true });
  copyFileSync(sourceCover, targetCover);

  const manifest = readJson(join(paths.packageRoot, pack.manifestPath));
  const previewAssets = manifest.files.filter((asset) => asset.kind === "image");

  for (const asset of previewAssets) {
    const sourceAsset = join(paths.packageRoot, pack.id, asset.path);
    const targetAsset = join(launcherAssetRoot, pack.id, asset.path);
    mkdirSync(dirname(targetAsset), { recursive: true });
    copyFileSync(sourceAsset, targetAsset);
  }
}

console.log(`Synced launcher asset previews for ${catalog.packCount} packs.`);
