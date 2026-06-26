export interface AssetCatalog {
  readonly schemaVersion: number;
  readonly generatedFrom: string;
  readonly packCount: number;
  readonly totalAssets: number;
  readonly totalBytes: number;
  readonly packs: readonly AssetPackSummary[];
}

export interface AssetPackSummary {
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

export interface AssetManifest {
  readonly schemaVersion: number;
  readonly id: string;
  readonly title: string;
  readonly files: readonly AssetFile[];
}

export interface AssetFile {
  readonly id: string;
  readonly kind: string;
  readonly category: string;
  readonly role: string;
  readonly tags: readonly string[];
  readonly path: string;
  readonly bytes: number;
  readonly dimensions?: {
    readonly width: number;
    readonly height: number;
  };
  readonly rules: {
    readonly usableInRuntime: boolean;
    readonly usableInEditor: boolean;
    readonly collision: string;
    readonly renderLayer: string;
    readonly animated: boolean;
    readonly installable: boolean;
  };
}
