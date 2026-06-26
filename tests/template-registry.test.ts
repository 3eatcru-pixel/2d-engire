import { describe, expect, it } from "vitest";
import { TemplateRegistry } from "../engine/index.js";

describe("TemplateRegistry", () => {
  it("stores templates by genre", () => {
    const registry = new TemplateRegistry();
    registry.register({
      id: "retro-platformer",
      name: "Retro Platformer",
      genre: "platformer",
      description: "Side-scrolling starter project.",
      requiredAssetCategories: ["tileset", "character", "enemy"],
      requiredPlugins: [],
      starterScenes: ["level-1"]
    });

    expect(registry.findByGenre("platformer").map((template) => template.id)).toEqual([
      "retro-platformer"
    ]);
  });
});
