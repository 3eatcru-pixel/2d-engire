# Animation

The animation module handles sprite animation timing independently from rendering.

Current implementation:

- `SpriteAnimation`: animation metadata with frame ids and frame durations.
- `getAnimationDuration`: total animation duration.
- `SpriteAnimationPlayer`: deterministic playback for looping and non-looping animations.

Rendering code should resolve `frameId` to sprite atlas frames outside the player. This keeps animation timing separate from renderer backends.
