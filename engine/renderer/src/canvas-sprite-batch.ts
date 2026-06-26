import type { CanvasDrawContext2D } from "./canvas-renderer.js";
import type { SpriteDrawCommand } from "./sprite.js";

export class CanvasSpriteBatch {
  constructor(private readonly context2d: CanvasDrawContext2D) {}

  draw(command: SpriteDrawCommand): void {
    const originX = command.originX ?? 0;
    const originY = command.originY ?? 0;
    const scaleX = command.flipX ? -1 : 1;
    const scaleY = command.flipY ? -1 : 1;
    const opacity = command.opacity ?? 1;

    this.context2d.save();
    this.context2d.translate(command.x + originX, command.y + originY);
    this.context2d.rotate(command.rotationRadians ?? 0);
    this.context2d.scale(scaleX, scaleY);
    this.context2d.globalAlpha *= opacity;
    this.context2d.drawImage(
      command.frame.image,
      command.frame.sourceX,
      command.frame.sourceY,
      command.frame.sourceWidth,
      command.frame.sourceHeight,
      -originX,
      -originY,
      command.width,
      command.height
    );
    this.context2d.restore();
  }

  drawMany(commands: readonly SpriteDrawCommand[]): void {
    for (const command of commands) {
      this.draw(command);
    }
  }
}
