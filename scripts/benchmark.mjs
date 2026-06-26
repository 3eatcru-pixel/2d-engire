import { performance } from "node:perf_hooks";
import { CanvasSpriteBatch, ChunkedTilemap } from "../build/engine/index.js";

const runBenchmark = (name, iterations, action) => {
  const start = performance.now();
  action(iterations);
  const durationMs = performance.now() - start;
  const operationsPerSecond = Math.round((iterations / durationMs) * 1000);

  return {
    name,
    iterations,
    durationMs: Number(durationMs.toFixed(3)),
    operationsPerSecond
  };
};

const createMockContext = () => ({
  globalAlpha: 1,
  clearRect: () => undefined,
  save: () => undefined,
  restore: () => undefined,
  translate: () => undefined,
  scale: () => undefined,
  rotate: () => undefined,
  drawImage: () => undefined
});

const tilemapWrite = runBenchmark("tilemap.setTile", 100_000, (iterations) => {
  const tilemap = new ChunkedTilemap(32, 16);
  for (let index = 0; index < iterations; index += 1) {
    tilemap.setTile({ x: index % 512, y: Math.floor(index / 512) }, index % 64);
  }
});

const tilemapRead = runBenchmark("tilemap.getTile", 100_000, (iterations) => {
  const tilemap = new ChunkedTilemap(32, 16);
  for (let index = 0; index < iterations; index += 1) {
    tilemap.setTile({ x: index % 512, y: Math.floor(index / 512) }, index % 64);
  }
  for (let index = 0; index < iterations; index += 1) {
    tilemap.getTile({ x: index % 512, y: Math.floor(index / 512) });
  }
});

const spriteBatchDraw = runBenchmark("canvasSpriteBatch.draw", 100_000, (iterations) => {
  const batch = new CanvasSpriteBatch(createMockContext());
  const image = {};
  for (let index = 0; index < iterations; index += 1) {
    batch.draw({
      frame: {
        image,
        sourceX: 0,
        sourceY: 0,
        sourceWidth: 16,
        sourceHeight: 16
      },
      x: index % 320,
      y: index % 180,
      width: 16,
      height: 16
    });
  }
});

console.table([tilemapWrite, tilemapRead, spriteBatchDraw]);
