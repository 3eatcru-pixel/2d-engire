# Architecture

BeatCru Engine separates tool UI from runtime code.

```text
Editor / Launcher
  -> project files and assets
  -> compiler/export pipeline
  -> framework-independent runtime
  -> renderer
  -> GPU
```

## Runtime Modules

- `core`: loop, scenes, lifecycle, timing.
- `ecs`: entities, components, queries, systems.
- `renderer`: layered rendering contracts and future Canvas/WebGL2 implementation.
- `tilemap`: chunked tilemaps, collisions, animated tiles.
- `physics`: AABB/SAT-oriented collision and movement.
- `animation`: sprite animation and state machines.
- `audio`: Web Audio API contracts.
- `input`: keyboard, mouse, touch, and gamepad actions.
- `ai`: state machines and future behavior trees.
- `save`: JSON and binary save codecs.
- `assets`: manifests and pipeline contracts.
- `asset-packs`: installable/testable asset packages generated from local source assets.
- `plugins`: installable platform capability registry.
- `templates`: starter project template registry.
- `health`: project health metrics and dashboard summaries.

## Dependency Direction

```text
apps -> engine
engine/core -> modules
modules -> shared types
```

Engine modules must not import from `apps/`.
