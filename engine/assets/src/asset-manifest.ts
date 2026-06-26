import type { TileCollision } from "../../tilemap/src/tile.js";

export type AssetKind =
  | "image"
  | "audio"
  | "data"
  | "document"
  | "binary"
  | "tilemap"
  | "atlas"
  | "script"
  | "shader";

export type AssetCategory =
  | "atlas-data"
  | "background"
  | "building"
  | "character"
  | "data"
  | "documentation"
  | "effect"
  | "enemy"
  | "item"
  | "misc"
  | "music"
  | "preview"
  | "sound"
  | "sprite"
  | "tileset"
  | "ui";

export type AssetCollisionRule = TileCollision | "none" | "trigger";

export interface AssetDimensions {
  readonly width: number;
  readonly height: number;
}

export interface AssetUsageRules {
  readonly usableInRuntime: boolean;
  readonly usableInEditor: boolean;
  readonly collision: AssetCollisionRule;
  readonly renderLayer: "background" | "terrain" | "actors" | "effects" | "hud" | "none";
  readonly animated: boolean;
  readonly installable: boolean;
}

export interface AssetManifestEntry {
  readonly id: string;
  readonly kind: AssetKind;
  readonly category: AssetCategory;
  readonly role: string;
  readonly tags: readonly string[];
  readonly rules: AssetUsageRules;
  readonly path: string;
  readonly bytes: number;
  readonly dimensions?: AssetDimensions;
}

export interface AssetManifest {
  readonly schemaVersion: number;
  readonly id: string;
  readonly packageName: string;
  readonly title: string;
  readonly author: string;
  readonly license: string;
  readonly coverAssetId?: string;
  readonly coverPath?: string;
  readonly assetCount: number;
  readonly totalBytes: number;
  readonly categories: Record<string, number>;
  readonly roles: Record<string, number>;
  readonly files: readonly AssetManifestEntry[];
}

export interface AssetPackCatalogEntry {
  readonly id: string;
  readonly packageName: string;
  readonly title: string;
  readonly author: string;
  readonly license: string;
  readonly coverAssetId?: string;
  readonly coverPath?: string;
  readonly manifestPath: string;
  readonly assetCount: number;
  readonly totalBytes: number;
  readonly categories: Record<string, number>;
  readonly roles: Record<string, number>;
}

export interface AssetPackCatalog {
  readonly schemaVersion: number;
  readonly generatedFrom: string;
  readonly packCount: number;
  readonly totalAssets: number;
  readonly totalBytes: number;
  readonly packs: readonly AssetPackCatalogEntry[];
}
