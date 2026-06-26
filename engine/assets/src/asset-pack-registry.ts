import type {
  AssetCategory,
  AssetKind,
  AssetManifest,
  AssetManifestEntry,
  AssetPackCatalogEntry,
  AssetUsageRules
} from "./asset-manifest.js";

export interface AssetQuery {
  readonly packId?: string;
  readonly kind?: AssetKind;
  readonly category?: AssetCategory;
  readonly role?: string;
  readonly tag?: string;
  readonly renderLayer?: AssetUsageRules["renderLayer"];
  readonly collision?: AssetUsageRules["collision"];
  readonly runtimeOnly?: boolean;
}

export interface RegisteredAsset {
  readonly pack: AssetPackCatalogEntry;
  readonly asset: AssetManifestEntry;
}

export class AssetPackRegistry {
  private readonly manifests = new Map<string, AssetManifest>();

  addManifest(manifest: AssetManifest): void {
    this.assertManifest(manifest);
    this.manifests.set(manifest.id, manifest);
  }

  listPacks(): AssetPackCatalogEntry[] {
    return [...this.manifests.values()].map((manifest) => this.toCatalogEntry(manifest));
  }

  getManifest(packId: string): AssetManifest | undefined {
    return this.manifests.get(packId);
  }

  getCover(packId: string): RegisteredAsset | undefined {
    const manifest = this.manifests.get(packId);
    if (!manifest?.coverAssetId) return undefined;
    const asset = manifest.files.find((candidate) => candidate.id === manifest.coverAssetId);
    return asset ? { pack: this.toCatalogEntry(manifest), asset } : undefined;
  }

  query(query: AssetQuery = {}): RegisteredAsset[] {
    const results: RegisteredAsset[] = [];

    for (const manifest of this.manifests.values()) {
      if (query.packId && manifest.id !== query.packId) continue;
      const pack = this.toCatalogEntry(manifest);

      for (const asset of manifest.files) {
        if (!matchesAsset(asset, query)) continue;
        results.push({ pack, asset });
      }
    }

    return results;
  }

  private assertManifest(manifest: AssetManifest): void {
    const ids = new Set<string>();
    for (const asset of manifest.files) {
      if (ids.has(asset.id)) {
        throw new Error(`Asset manifest "${manifest.id}" contains duplicate asset id "${asset.id}".`);
      }
      ids.add(asset.id);
    }
  }

  private toCatalogEntry(manifest: AssetManifest): AssetPackCatalogEntry {
    return {
      id: manifest.id,
      packageName: manifest.packageName,
      title: manifest.title,
      author: manifest.author,
      license: manifest.license,
      manifestPath: `${manifest.id}/manifest.json`,
      assetCount: manifest.assetCount,
      totalBytes: manifest.totalBytes,
      categories: manifest.categories,
      roles: manifest.roles,
      ...(manifest.coverAssetId ? { coverAssetId: manifest.coverAssetId } : {}),
      ...(manifest.coverPath ? { coverPath: manifest.coverPath } : {})
    };
  }
}

const matchesAsset = (asset: AssetManifestEntry, query: AssetQuery): boolean => {
  if (query.kind && asset.kind !== query.kind) return false;
  if (query.category && asset.category !== query.category) return false;
  if (query.role && asset.role !== query.role) return false;
  if (query.tag && !asset.tags.includes(query.tag)) return false;
  if (query.renderLayer && asset.rules.renderLayer !== query.renderLayer) return false;
  if (query.collision && asset.rules.collision !== query.collision) return false;
  if (query.runtimeOnly && !asset.rules.usableInRuntime) return false;
  return true;
};
