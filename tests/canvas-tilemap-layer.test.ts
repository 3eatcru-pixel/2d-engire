import { describe, expect, it } from "vitest";
import {
  CanvasTilemapLayer,
  ChunkedTilemap,
  TileAtlas,
  type CanvasDrawContext2D
} from "../engine/index.js";

describe("CanvasTilemapLayer", () => {
  it("draws visible non-empty tiles with atlas frames", () => {
    const calls: unknown[][] = [];
    const context = createMockContext(calls);
    const image = { id: "tiles" };
    const tilemap = new ChunkedTilemap(4, 16);
    const atlas = new TileAtlas([
      {
        tileId: 2,
        frame: {
          image,
          sourceX: 16,
          sourceY: 0,
          sourceWidth: 16,
          sourceHeight: 16
        }
      }
    ]);
    const layer = new CanvasTilemapLayer({
      id: "ground",
      order: 1,
      tilemap,
      atlas,
      context2d: context
    });

    tilemap.setTile({ x: 1, y: 1 }, 2);
    tilemap.setTile({ x: 20, y: 20 }, 2);
    layer.render({ width: 64, height: 64 }, { x: 0, y: 0, zoom: 1 });

    expect(calls).toEqual([
      ["save"],
      ["translate", 16, 16],
      ["rotate", 0],
      ["scale", 1, 1],
      ["globalAlpha", 1],
      ["drawImage", image, 16, 0, 16, 16, -0, -0, 16, 16],
      ["restore"]
    ]);
  });
});

const createMockContext = (calls: unknown[][]): CanvasDrawContext2D => {
  let alpha = 1;

  return {
    get globalAlpha() {
      return alpha;
    },
    set globalAlpha(value: number) {
      alpha = value;
      calls.push(["globalAlpha", value]);
    },
    clearRect: (...args) => calls.push(["clearRect", ...args]),
    save: () => calls.push(["save"]),
    restore: () => calls.push(["restore"]),
    translate: (...args) => calls.push(["translate", ...args]),
    scale: (...args) => calls.push(["scale", ...args]),
    rotate: (...args) => calls.push(["rotate", ...args]),
    drawImage: (...args) => calls.push(["drawImage", ...args])
  };
};
