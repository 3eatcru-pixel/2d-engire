# Asset Packs

Asset packs are generated into `asset-packs/` from the local source folder `assets para jogos 2d/assets packs`.

Each generated pack contains:

- `package.json`
- `manifest.json`
- `README.md`
- `assets/`

The generated `asset-packs/catalog.json` summarizes every pack for launcher/editor discovery.

For launcher preview testing, run:

```bash
npm run launcher:sync-assets
```

This copies catalog data, manifests, covers, and image files into `apps/launcher/public/asset-packs`.

Commands:

```bash
npm run assets:generate
npm run assets:validate
npm run assets:install -- kenney-platformer-complete ./examples/installed-assets
```

The generated package manifests include:

- stable file ids
- asset kind
- category
- role/function
- tags
- usage rules
- cover metadata
- image dimensions when detectable
- relative path and byte size

This gives the editor and runtime a stable way to discover assets without hardcoding folder names.

## Categories and Roles

The scanner currently infers categories such as `tileset`, `background`, `character`, `enemy`, `item`, `effect`, `ui`, `music`, `sound`, `preview`, `atlas-data`, and `documentation`.

Roles describe practical engine/editor use, for example `solid-tile`, `slope-tile`, `water-tile`, `hazard-tile`, `climbable-tile`, `playable-sprite`, `enemy-sprite`, `parallax-layer`, `particle`, `music-track`, `sound-effect`, and `cover-candidate`.

Rules include runtime/editor usability, render layer, animation hint, installability, and collision behavior.

## Runtime Consumption

The engine exposes `AssetPackRegistry` so tools can load generated manifests and query assets by intent:

```ts
registry.query({ category: "tileset", collision: "solid" });
registry.query({ role: "playable-sprite" });
registry.getCover("kenney-platformer-complete");
```

Current sources are CC0:

- Kenney Platformer Art Complete Pack.
- Superpowers Asset Packs by Sparklin Labs / Pixel-boy.
