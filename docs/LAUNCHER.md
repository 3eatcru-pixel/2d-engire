# Launcher

The launcher currently provides the BeatCru Editor Workbench, a browser-based harness for validating editor modules and generated asset package metadata.

Current features:

- Editor module navigation for Scene, Tilemap, Assets, Sprite, Animation, Physics, Audio, AI, Dialogue, Quest, Inventory, and Profiler.
- Scene editor workbench with hierarchy, viewport, toolbar, inspector, asset dock, feature matrix, and console.
- Tilemap module with paint, erase, fill, tile palette, collision summaries, and editable chunk grid.
- Loads `asset-packs/catalog.json` from `apps/launcher/public/asset-packs`.
- Shows package covers and package summaries.
- Filters packages by category and role.
- Loads selected package manifests.
- Previews image assets with category/role metadata.
- Supports desktop and mobile layouts.

Workflow:

```bash
npm run assets:generate
npm run assets:validate
npm run launcher:sync-assets
npm run dev -w @beatcru/launcher -- --port 5174
```

The sync step copies catalog data, manifests, covers, and image assets into the launcher public folder for local browser testing.
