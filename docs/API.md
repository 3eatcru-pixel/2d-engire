# API

## Core

- `GameLoop`: fixed-step update loop with interpolated render alpha.
- `SceneManager`: active scene lifecycle and switching.

## ECS

- `World`: entity creation, component storage, lookup, removal, and type queries.
- `World.addSystem`: register runtime systems.
- `World.update`: execute registered systems.
- `createComponentType`: typed component identifier factory.

## Renderer

- `LayeredRenderer`: renders registered layers sorted by order.
- `CanvasRenderer`: Canvas 2D backend adapter for layered rendering.
- `CanvasSpriteBatch`: Canvas sprite draw command executor.

## Tilemap

- `ChunkedTilemap`: sparse tile storage in fixed-size chunks.
- `TileCollisionMap`: tile id to collision metadata lookup.
- `TileAtlas`: tile id to sprite frame lookup.
- `CanvasTilemapLayer`: visible tile renderer for Canvas-backed layers.

## Physics

- `intersectsAabb`: narrow AABB intersection test.

## Input

- `InputState`: action press/release state.
- `KeyboardInputAdapter`: maps keyboard events to input actions.

## Animation

- `SpriteAnimation`: frame timing metadata.
- `SpriteAnimationPlayer`: deterministic sprite animation playback.
- `getAnimationDuration`: total animation duration helper.

## Assets

- `AssetManifest`: schema for enriched asset pack manifests.
- `AssetPackCatalog`: summary schema for all generated asset packs.
- `AssetPackRegistry`: in-memory registry with filters by pack, kind, category, role, tag, render layer, collision rule, and runtime usability.

## Platform

- `PluginRegistry`: plugin discovery, capability filtering, and dependency-aware install planning.
- `TemplateRegistry`: starter template discovery by game genre.
- `createProjectHealthReport`: project health score and status summary.
