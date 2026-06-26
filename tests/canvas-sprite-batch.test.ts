import { describe, expect, it } from "vitest";
import { CanvasSpriteBatch, type CanvasDrawContext2D } from "../engine/index.js";

describe("CanvasSpriteBatch", () => {
  it("draws sprite commands with source and destination rectangles", () => {
    const calls: unknown[][] = [];
    const context = createMockContext(calls);
    const batch = new CanvasSpriteBatch(context);
    const image = { id: "atlas" };

    batch.draw({
      frame: {
        image,
        sourceX: 1,
        sourceY: 2,
        sourceWidth: 16,
        sourceHeight: 16
      },
      x: 32,
      y: 48,
      width: 16,
      height: 16
    });

    expect(calls).toEqual([
      ["save"],
      ["translate", 32, 48],
      ["rotate", 0],
      ["scale", 1, 1],
      ["globalAlpha", 1],
      ["drawImage", image, 1, 2, 16, 16, -0, -0, 16, 16],
      ["restore"]
    ]);
  });

  it("applies transform options before drawing", () => {
    const calls: unknown[][] = [];
    const context = createMockContext(calls);
    const batch = new CanvasSpriteBatch(context);
    const image = { id: "atlas" };

    batch.draw({
      frame: {
        image,
        sourceX: 0,
        sourceY: 0,
        sourceWidth: 8,
        sourceHeight: 8
      },
      x: 10,
      y: 20,
      width: 8,
      height: 8,
      originX: 4,
      originY: 4,
      rotationRadians: Math.PI,
      flipX: true,
      opacity: 0.5
    });

    expect(calls).toEqual([
      ["save"],
      ["translate", 14, 24],
      ["rotate", Math.PI],
      ["scale", -1, 1],
      ["globalAlpha", 0.5],
      ["drawImage", image, 0, 0, 8, 8, -4, -4, 8, 8],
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
