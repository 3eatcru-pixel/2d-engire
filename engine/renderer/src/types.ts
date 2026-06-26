export interface RenderContext {
  readonly width: number;
  readonly height: number;
}

export interface Camera2D {
  readonly x: number;
  readonly y: number;
  readonly zoom: number;
}

export interface RenderLayer {
  readonly id: string;
  readonly order: number;
  render(context: RenderContext, camera: Camera2D): void;
}
