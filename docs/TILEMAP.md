# Tilemap

Tilemaps are stored in sparse chunks.

Defaults:

- Tile size: 16 pixels.
- Chunk size: 32 x 32 tiles.

Collision flags planned:

- solid
- slope
- one-way
- water
- lava
- ice
- sand
- ladder
- death
- checkpoint

Current implementation:

- Sparse chunk storage.
- Positive and negative tile coordinates.
- Loaded chunk coordinate lookup.
- Tile id to collision metadata lookup.
- Tile atlas frame lookup.
- Canvas tilemap layer for visible tile drawing.
