# Renderer

Renderer goals:

- Layered rendering.
- Canvas 2D baseline.
- WebGL2 production path.
- Future WebGPU backend.
- Optional post-processing, lighting, and shader effects.

The current implementation defines layer contracts, deterministic layer ordering, a Canvas 2D backend adapter, and Canvas sprite batching.

Canvas rendering applies camera zoom and translation before delegating each layer draw call.
