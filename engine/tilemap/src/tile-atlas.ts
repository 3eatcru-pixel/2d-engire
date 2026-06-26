import type { SpriteFrame } from "../../renderer/src/sprite.js";

export class TileAtlas {
  private readonly frames = new Map<number, SpriteFrame>();

  constructor(entries: readonly { readonly tileId: number; readonly frame: SpriteFrame }[] = []) {
    for (const entry of entries) {
      this.setFrame(entry.tileId, entry.frame);
    }
  }

  setFrame(tileId: number, frame: SpriteFrame): void {
    this.frames.set(tileId, frame);
  }

  getFrame(tileId: number): SpriteFrame | undefined {
    return this.frames.get(tileId);
  }
}
