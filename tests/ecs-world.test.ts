import { describe, expect, it } from "vitest";
import { createComponentType, World } from "../engine/index.js";

describe("World", () => {
  it("stores and queries components by type", () => {
    const world = new World();
    const position = createComponentType<{ x: number; y: number }>("position");
    const entity = world.createEntity();

    world.addComponent(entity, position, { x: 10, y: 20 });

    expect(world.getComponent(entity, position)).toEqual({ x: 10, y: 20 });
    expect(world.query(position)).toEqual([{ entityId: entity, component: { x: 10, y: 20 } }]);
  });
});
