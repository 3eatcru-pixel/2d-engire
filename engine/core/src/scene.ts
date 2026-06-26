export interface Scene {
  readonly id: string;
  load?(): void | Promise<void>;
  update(deltaSeconds: number): void;
  render(alpha: number): void;
  unload?(): void | Promise<void>;
}

export class SceneManager {
  private activeScene?: Scene;

  get current(): Scene | undefined {
    return this.activeScene;
  }

  async switchTo(scene: Scene): Promise<void> {
    await this.activeScene?.unload?.();
    this.activeScene = scene;
    await scene.load?.();
  }

  update(deltaSeconds: number): void {
    this.activeScene?.update(deltaSeconds);
  }

  render(alpha: number): void {
    this.activeScene?.render(alpha);
  }
}
