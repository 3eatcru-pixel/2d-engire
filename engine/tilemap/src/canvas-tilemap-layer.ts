import type { CanvasDrawContext2D } from "../../renderer/src/canvas-renderer.js";
import { CanvasSpriteBatch } from "../../renderer/src/canvas-sprite-batch.js";
import type { Camera2D, RenderContext, RenderLayer } from "../../renderer/src/types.js";
import type { ChunkedTilemap } from "./chunked-tilemap.js";
import type { TileAtlas } from "./tile-atlas.js";

export interface CanvasTilemapLayerOptions {
  readonly id: string;
  readonly order: number;
  readonly tilemap: ChunkedTilemap;
  readonly atlas: TileAtlas;
  readonly context2d: CanvasDrawContext2D;
}

export class CanvasTilemapLayer implements RenderLayer {
  readonly id: string;
  readonly order: number;

  private readonly spriteBatch: CanvasSpriteBatch;

  constructor(private readonly options: CanvasTilemapLayerOptions) {
    this.id = options.id;
    this.order = options.order;
    this.spriteBatch = new CanvasSpriteBatch(options.context2d);
  }

  render(context: RenderContext, camera: Camera2D): void {
    const tileSize = this.options.tilemap.tileSizePixels;
    const startTileX = Math.floor(camera.x / tileSize) - 1;
    const startTileY = Math.floor(camera.y / tileSize) - 1;
    const endTileX = Math.ceil((camera.x + context.width / camera.zoom) / tileSize) + 1;
    const endTileY = Math.ceil((camera.y + context.height / camera.zoom) / tileSize) + 1;

    for (let y = startTileY; y <= endTileY; y += 1) {
      for (let x = startTileX; x <= endTileX; x += 1) {
        const tileId = this.options.tilemap.getTile({ x, y });
        if (tileId === 0) continue;

        const frame = this.options.atlas.getFrame(tileId);
        if (!frame) continue;

        this.spriteBatch.draw({
          frame,
          x: x * tileSize,
          y: y * tileSize,
          width: tileSize,
          height: tileSize
        });
      }
    }
  }
}
