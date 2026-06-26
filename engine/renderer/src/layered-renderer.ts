import type { Camera2D, RenderContext, RenderLayer } from "./types.js";

export interface RenderBackend {
  clear?(context: RenderContext): void;
  renderLayer(context: RenderContext, camera: Camera2D, layer: RenderLayer): void;
}

export class LayeredRenderer {
  private readonly layers = new Map<string, RenderLayer>();

  constructor(private readonly backend?: RenderBackend) {}

  addLayer(layer: RenderLayer): void {
    this.layers.set(layer.id, layer);
  }

  removeLayer(layerId: string): void {
    this.layers.delete(layerId);
  }

  render(context: RenderContext, camera: Camera2D): void {
    const orderedLayers = [...this.layers.values()].sort((a, b) => a.order - b.order);
    this.backend?.clear?.(context);

    for (const layer of orderedLayers) {
      if (this.backend) {
        this.backend.renderLayer(context, camera, layer);
      } else {
        layer.render(context, camera);
      }
    }
  }
}
