import type { TileCollision, TileDefinition } from "./tile.js";

export class TileCollisionMap {
  private readonly definitions = new Map<number, TileDefinition>();

  constructor(definitions: readonly TileDefinition[] = []) {
    for (const definition of definitions) {
      this.setDefinition(definition);
    }
  }

  setDefinition(definition: TileDefinition): void {
    this.definitions.set(definition.id, definition);
  }

  getCollision(tileId: number): TileCollision {
    return this.definitions.get(tileId)?.collision ?? "empty";
  }

  isSolid(tileId: number): boolean {
    return this.getCollision(tileId) === "solid";
  }
}
