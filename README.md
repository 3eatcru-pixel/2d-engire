# BeatCru Engine

BeatCru Engine is a retro 2D game engine inspired by SNES, Mega Drive, GBA, and 90s arcade games, built with modern TypeScript.

The runtime is framework-independent. Angular, React, or Next.js can be used for tools and launchers, but the game loop, renderer, ECS, physics, tilemap, audio, and input systems stay in `engine/`.

## Repository Layout

```text
apps/
  editor/      Professional visual editor shell.
  launcher/    Launcher/dashboard shell.
engine/
  core/        Loop, scenes, timing, lifecycle.
  ecs/         Entity Component System.
  renderer/    Canvas/WebGL renderer contracts.
  physics/     AABB/SAT-oriented physics.
  tilemap/     Chunked tilemap model.
  animation/   Sprite animation and state machines.
  audio/       Web Audio API facade.
  input/       Keyboard, gamepad, pointer, and touch input.
docs/          Living documentation and ADRs.
.ai/           Persistent guidance for AI assistants.
```

## Commands

```bash
npm install
npm run build
npm run test
npm run check
```
