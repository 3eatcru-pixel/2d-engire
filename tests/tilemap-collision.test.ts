import { describe, expect, it } from "vitest";
import { ChunkedTilemap, TileCollisionMap } from "../engine/index.js";

describe("Tilemap collision", () => {
  it("stores tiles across positive and negative chunks", () => {
    const tilemap = new ChunkedTilemap(4, 16);

    tilemap.setTile({ x: -1, y: -1 }, 7);
    tilemap.setTile({ x: 5, y: 0 }, 9);

    expect(tilemap.getTile({ x: -1, y: -1 })).toBe(7);
    expect(tilemap.getTile({ x: 5, y: 0 })).toBe(9);
    expect(tilemap.getLoadedChunkCoordinates()).toEqual(
      expect.arrayContaining([
        { x: -1, y: -1 },
        { x: 1, y: 0 }
      ])
    );
  });

  it("resolves tile collision definitions", () => {
    const collisions = new TileCollisionMap([
      { id: 1, collision: "solid" },
      { id: 2, collision: "water" }
    ]);

    expect(collisions.isSolid(1)).toBe(true);
    expect(collisions.isSolid(2)).toBe(false);
    expect(collisions.getCollision(99)).toBe("empty");
  });
});
