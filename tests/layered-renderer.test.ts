import { describe, expect, it } from "vitest";
import { LayeredRenderer, type RenderBackend, type RenderLayer } from "../engine/index.js";

describe("LayeredRenderer", () => {
  it("renders layers in ascending order through the backend", () => {
    const calls: string[] = [];
    const backend: RenderBackend = {
      clear: () => calls.push("clear"),
      renderLayer: (_context, _camera, layer) => calls.push(layer.id)
    };
    const renderer = new LayeredRenderer(backend);
    const layer = (id: string, order: number): RenderLayer => ({
      id,
      order,
      render: () => undefined
    });

    renderer.addLayer(layer("hud", 100));
    renderer.addLayer(layer("background", 0));
    renderer.render({ width: 320, height: 180 }, { x: 0, y: 0, zoom: 1 });

    expect(calls).toEqual(["clear", "background", "hud"]);
  });
});
