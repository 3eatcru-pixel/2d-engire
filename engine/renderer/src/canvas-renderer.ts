import type { Camera2D, RenderContext, RenderLayer } from "./types.js";

export interface CanvasLikeContext2D {
  globalAlpha: number;
  clearRect(x: number, y: number, width: number, height: number): void;
  save(): void;
  restore(): void;
  translate(x: number, y: number): void;
  scale(x: number, y: number): void;
  rotate(angleRadians: number): void;
}

export interface CanvasDrawContext2D extends CanvasLikeContext2D {
  drawImage(
    image: unknown,
    sourceX: number,
    sourceY: number,
    sourceWidth: number,
    sourceHeight: number,
    destinationX: number,
    destinationY: number,
    destinationWidth: number,
    destinationHeight: number
  ): void;
}

export class CanvasRenderer {
  constructor(private readonly context2d: CanvasLikeContext2D) {}

  clear(context: RenderContext): void {
    this.context2d.clearRect(0, 0, context.width, context.height);
  }

  renderLayer(context: RenderContext, camera: Camera2D, layer: RenderLayer): void {
    this.context2d.save();
    this.context2d.scale(camera.zoom, camera.zoom);
    this.context2d.translate(-camera.x, -camera.y);
    layer.render(context, camera);
    this.context2d.restore();
  }
}
