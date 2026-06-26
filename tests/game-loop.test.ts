import { describe, expect, it } from "vitest";
import { GameLoop } from "../engine/index.js";

describe("GameLoop", () => {
  it("runs fixed updates and one render per tick", () => {
    let time = 0;
    let updates = 0;
    let renders = 0;
    const loop = new GameLoop(
      () => {
        updates += 1;
      },
      () => {
        renders += 1;
      },
      {
        fixedDeltaSeconds: 1 / 60,
        now: () => time
      }
    );

    loop.start();
    time = 1000 / 60;
    loop.tick();

    expect(updates).toBe(1);
    expect(renders).toBe(1);
  });
});
