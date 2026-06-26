import type { AssetCatalog, AssetManifest } from "../types/assets";

const basePath = "/asset-packs";

export async function loadAssetCatalog(): Promise<AssetCatalog> {
  const response = await fetch(`${basePath}/catalog.json`);
  if (!response.ok) {
    throw new Error("Asset catalog not found. Run npm run launcher:sync-assets.");
  }

  return (await response.json()) as AssetCatalog;
}

export async function loadAssetManifest(manifestPath: string): Promise<AssetManifest> {
  const response = await fetch(`${basePath}/${manifestPath}`);
  if (!response.ok) {
    throw new Error(`Manifest not found: ${manifestPath}`);
  }

  return (await response.json()) as AssetManifest;
}

export function getLauncherAssetUrl(path?: string): string | undefined {
  return path ? `${basePath}/${encodeURI(path).replaceAll("%2F", "/")}` : undefined;
}
