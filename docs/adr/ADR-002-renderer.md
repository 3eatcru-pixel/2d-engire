# ADR-002: Renderer Direction

## Status

Accepted.

## Decision

Start with renderer contracts and layered ordering, then implement Canvas 2D as the baseline and WebGL2 as the production renderer. Keep WebGPU as a future backend.

## Consequences

- Early modules can compile and test without browser-specific rendering setup.
- Renderer implementations can be swapped behind stable contracts.
