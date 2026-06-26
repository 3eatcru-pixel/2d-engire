export interface AnimationFrame {
  readonly frameId: string;
  readonly durationMs: number;
}

export interface SpriteAnimation {
  readonly id: string;
  readonly loop: boolean;
  readonly frames: readonly AnimationFrame[];
}

export const getAnimationDuration = (animation: SpriteAnimation): number =>
  animation.frames.reduce((total, frame) => total + frame.durationMs, 0);

export class SpriteAnimationPlayer {
  private elapsedMs = 0;
  private finished = false;

  constructor(private animation: SpriteAnimation) {
    this.assertAnimationHasFrames(animation);
  }

  get currentAnimation(): SpriteAnimation {
    return this.animation;
  }

  get isFinished(): boolean {
    return this.finished;
  }

  setAnimation(animation: SpriteAnimation): void {
    this.assertAnimationHasFrames(animation);
    if (this.animation.id === animation.id) return;

    this.animation = animation;
    this.reset();
  }

  reset(): void {
    this.elapsedMs = 0;
    this.finished = false;
  }

  update(deltaSeconds: number): AnimationFrame {
    if (!this.finished) {
      this.elapsedMs += Math.max(0, deltaSeconds * 1000);
      const duration = getAnimationDuration(this.animation);

      if (this.animation.loop) {
        this.elapsedMs %= duration;
      } else if (this.elapsedMs >= duration) {
        this.elapsedMs = duration;
        this.finished = true;
      }
    }

    return this.getCurrentFrame();
  }

  getCurrentFrame(): AnimationFrame {
    const frames = this.animation.frames;
    const duration = getAnimationDuration(this.animation);
    const time = this.animation.loop ? this.elapsedMs % duration : Math.min(this.elapsedMs, duration);
    let cursor = 0;

    for (const frame of frames) {
      cursor += frame.durationMs;
      if (time < cursor) {
        return frame;
      }
    }

    return frames[frames.length - 1] as AnimationFrame;
  }

  private assertAnimationHasFrames(animation: SpriteAnimation): void {
    if (animation.frames.length === 0) {
      throw new Error(`Animation "${animation.id}" must contain at least one frame.`);
    }
  }
}
