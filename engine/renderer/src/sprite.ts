export interface SpriteFrame {
  readonly image: unknown;
  readonly sourceX: number;
  readonly sourceY: number;
  readonly sourceWidth: number;
  readonly sourceHeight: number;
}

export interface SpriteDrawCommand {
  readonly frame: SpriteFrame;
  readonly x: number;
  readonly y: number;
  readonly width: number;
  readonly height: number;
  readonly rotationRadians?: number;
  readonly originX?: number;
  readonly originY?: number;
  readonly flipX?: boolean;
  readonly flipY?: boolean;
  readonly opacity?: number;
}
