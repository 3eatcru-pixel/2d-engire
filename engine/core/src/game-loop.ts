export type FrameUpdate = (deltaSeconds: number) => void;
export type FrameRender = (alpha: number) => void;

export interface GameLoopOptions {
  fixedDeltaSeconds?: number;
  maxSubSteps?: number;
  now?: () => number;
}

export class GameLoop {
  private readonly fixedDeltaSeconds: number;
  private readonly maxSubSteps: number;
  private readonly now: () => number;
  private accumulator = 0;
  private lastTime = 0;
  private running = false;

  constructor(
    private readonly update: FrameUpdate,
    private readonly render: FrameRender,
    options: GameLoopOptions = {}
  ) {
    this.fixedDeltaSeconds = options.fixedDeltaSeconds ?? 1 / 60;
    this.maxSubSteps = options.maxSubSteps ?? 5;
    this.now = options.now ?? (() => performance.now());
  }

  start(): void {
    if (this.running) return;
    this.running = true;
    this.lastTime = this.now();
  }

  stop(): void {
    this.running = false;
    this.accumulator = 0;
  }

  tick(): void {
    if (!this.running) return;

    const currentTime = this.now();
    const deltaSeconds = Math.max(0, (currentTime - this.lastTime) / 1000);
    this.lastTime = currentTime;
    this.accumulator += deltaSeconds;

    let steps = 0;
    while (this.accumulator >= this.fixedDeltaSeconds && steps < this.maxSubSteps) {
      this.update(this.fixedDeltaSeconds);
      this.accumulator -= this.fixedDeltaSeconds;
      steps += 1;
    }

    if (steps === this.maxSubSteps) {
      this.accumulator = 0;
    }

    this.render(this.accumulator / this.fixedDeltaSeconds);
  }
}
