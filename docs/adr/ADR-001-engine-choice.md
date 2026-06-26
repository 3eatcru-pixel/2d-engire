# ADR-001: Framework-Independent Engine Runtime

## Status

Accepted.

## Problem

The project needs professional UI tools and a high-performance retro 2D runtime. Using Angular or React to render sprites as DOM elements would hurt performance and mix tool concerns with runtime concerns.

## Decision

Keep the engine runtime in TypeScript without Angular, React, or Next dependencies. Use frameworks only for the editor and launcher.

## Consequences

- Runtime modules stay portable across Web, desktop wrappers, and future native targets.
- Editor and launcher can evolve independently.
- More infrastructure must be built inside the engine, including renderer, ECS, tilemap, input, and asset pipelines.
