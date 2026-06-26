import { describe, expect, it } from "vitest";
import { createComponentType, World } from "../engine/index.js";

describe("ECS systems", () => {
  it("updates registered systems in order", () => {
    const world = new World();
    const velocity = createComponentType<{ x: number }>("velocity");
    const entity = world.createEntity();

    world.addComponent(entity, velocity, { x: 1 });
    world.addSystem((systemWorld, deltaSeconds) => {
      const current = systemWorld.getComponent(entity, velocity);
      if (current) {
        systemWorld.addComponent(entity, velocity, { x: current.x + deltaSeconds });
      }
    });

    world.update(0.5);

    expect(world.getComponent(entity, velocity)).toEqual({ x: 1.5 });
  });
});
