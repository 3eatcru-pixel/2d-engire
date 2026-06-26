export interface ChunkCoordinate {
  readonly x: number;
  readonly y: number;
}

export interface TileCoordinate {
  readonly x: number;
  readonly y: number;
}

export class ChunkedTilemap {
  private readonly chunks = new Map<string, Uint16Array>();

  constructor(
    readonly chunkSizeTiles = 32,
    readonly tileSizePixels = 16
  ) {}

  setTile(position: TileCoordinate, tileId: number): void {
    const chunk = this.getOrCreateChunk(this.toChunkCoordinate(position));
    chunk[this.toLocalIndex(position)] = tileId;
  }

  getTile(position: TileCoordinate): number {
    const chunk = this.chunks.get(this.chunkKey(this.toChunkCoordinate(position)));
    return chunk?.[this.toLocalIndex(position)] ?? 0;
  }

  getLoadedChunkCoordinates(): ChunkCoordinate[] {
    return [...this.chunks.keys()].map((key) => {
      const [x, y] = key.split(":").map(Number);
      return { x: x ?? 0, y: y ?? 0 };
    });
  }

  private getOrCreateChunk(coordinate: ChunkCoordinate): Uint16Array {
    const key = this.chunkKey(coordinate);
    let chunk = this.chunks.get(key);
    if (!chunk) {
      chunk = new Uint16Array(this.chunkSizeTiles * this.chunkSizeTiles);
      this.chunks.set(key, chunk);
    }

    return chunk;
  }

  private toChunkCoordinate(position: TileCoordinate): ChunkCoordinate {
    return {
      x: Math.floor(position.x / this.chunkSizeTiles),
      y: Math.floor(position.y / this.chunkSizeTiles)
    };
  }

  private toLocalIndex(position: TileCoordinate): number {
    const localX = ((position.x % this.chunkSizeTiles) + this.chunkSizeTiles) % this.chunkSizeTiles;
    const localY = ((position.y % this.chunkSizeTiles) + this.chunkSizeTiles) % this.chunkSizeTiles;
    return localY * this.chunkSizeTiles + localX;
  }

  private chunkKey(coordinate: ChunkCoordinate): string {
    return `${coordinate.x}:${coordinate.y}`;
  }
}
