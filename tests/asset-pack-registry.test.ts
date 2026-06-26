import { describe, expect, it } from "vitest";
import { AssetPackRegistry, type AssetManifest } from "../engine/index.js";

describe("AssetPackRegistry", () => {
  it("queries assets by category, role, rules, and tags", () => {
    const registry = new AssetPackRegistry();
    registry.addManifest(createManifest());

    expect(registry.query({ category: "tileset" }).map((entry) => entry.asset.id)).toEqual([
      "grass.png"
    ]);
    expect(registry.query({ collision: "solid" }).map((entry) => entry.asset.id)).toEqual([
      "grass.png"
    ]);
    expect(registry.query({ tag: "hero" }).map((entry) => entry.asset.id)).toEqual([
      "hero.png"
    ]);
    expect(registry.getCover("test-pack")?.asset.id).toBe("preview.png");
  });

  it("rejects duplicate asset ids", () => {
    const registry = new AssetPackRegistry();
    const manifest = createManifest();

    expect(() =>
      registry.addManifest({
        ...manifest,
        files: [manifest.files[0]!, manifest.files[0]!]
      })
    ).toThrow(/duplicate asset id/);
  });
});

const createManifest = (): AssetManifest => ({
  schemaVersion: 2,
  id: "test-pack",
  packageName: "@beatcru-assets/test-pack",
  title: "Test Pack",
  author: "Test",
  license: "CC0-1.0",
  coverAssetId: "preview.png",
  coverPath: "assets/preview.png",
  assetCount: 3,
  totalBytes: 30,
  categories: {
    preview: 1,
    tileset: 1,
    character: 1
  },
  roles: {
    "cover-candidate": 1,
    "solid-tile": 1,
    "playable-sprite": 1
  },
  files: [
    {
      id: "preview.png",
      kind: "image",
      category: "preview",
      role: "cover-candidate",
      tags: ["preview"],
      rules: {
        usableInRuntime: true,
        usableInEditor: true,
        collision: "none",
        renderLayer: "none",
        animated: false,
        installable: true
      },
      path: "assets/preview.png",
      bytes: 10
    },
    {
      id: "grass.png",
      kind: "image",
      category: "tileset",
      role: "solid-tile",
      tags: ["grass", "terrain"],
      rules: {
        usableInRuntime: true,
        usableInEditor: true,
        collision: "solid",
        renderLayer: "terrain",
        animated: false,
        installable: true
      },
      path: "assets/grass.png",
      bytes: 10,
      dimensions: { width: 16, height: 16 }
    },
    {
      id: "hero.png",
      kind: "image",
      category: "character",
      role: "playable-sprite",
      tags: ["hero"],
      rules: {
        usableInRuntime: true,
        usableInEditor: true,
        collision: "none",
        renderLayer: "actors",
        animated: false,
        installable: true
      },
      path: "assets/hero.png",
      bytes: 10
    }
  ]
});
