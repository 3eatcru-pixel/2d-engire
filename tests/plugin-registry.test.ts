import { describe, expect, it } from "vitest";
import { PluginRegistry, type PluginManifest } from "../engine/index.js";

describe("PluginRegistry", () => {
  it("creates dependency-aware install plans", () => {
    const registry = new PluginRegistry();
    const renderer: PluginManifest = {
      id: "renderer.webgl2",
      name: "WebGL2 Renderer",
      version: "0.1.0",
      author: "BeatCru",
      description: "WebGL2 renderer backend.",
      capabilities: ["renderer"]
    };
    const steam: PluginManifest = {
      id: "export.steam",
      name: "Steam Export",
      version: "0.1.0",
      author: "BeatCru",
      description: "Steam export pipeline.",
      capabilities: ["exporter"],
      dependencies: [{ pluginId: "renderer.webgl2", versionRange: "^0.1.0" }]
    };

    registry.register(steam);
    registry.register(renderer);

    expect(registry.findByCapability("renderer").map((plugin) => plugin.id)).toEqual([
      "renderer.webgl2"
    ]);
    expect(registry.createInstallPlan(["export.steam"]).installOrder.map((plugin) => plugin.id)).toEqual([
      "renderer.webgl2",
      "export.steam"
    ]);
  });

  it("reports missing dependencies", () => {
    const registry = new PluginRegistry();

    expect(registry.createInstallPlan(["missing.plugin"]).missingDependencies).toEqual([
      "missing.plugin"
    ]);
  });
});
