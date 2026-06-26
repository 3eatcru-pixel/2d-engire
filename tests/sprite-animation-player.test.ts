import { describe, expect, it } from "vitest";
import { SpriteAnimationPlayer, type SpriteAnimation } from "../engine/index.js";

describe("SpriteAnimationPlayer", () => {
  it("advances frames by elapsed time", () => {
    const player = new SpriteAnimationPlayer(createAnimation(true));

    expect(player.getCurrentFrame().frameId).toBe("idle-1");
    expect(player.update(0.1).frameId).toBe("idle-2");
  });

  it("loops when animation is configured to loop", () => {
    const player = new SpriteAnimationPlayer(createAnimation(true));

    player.update(0.25);

    expect(player.isFinished).toBe(false);
    expect(player.getCurrentFrame().frameId).toBe("idle-1");
  });

  it("stops on the last frame for non-looping animations", () => {
    const player = new SpriteAnimationPlayer(createAnimation(false));

    player.update(1);

    expect(player.isFinished).toBe(true);
    expect(player.getCurrentFrame().frameId).toBe("idle-2");
  });
});

const createAnimation = (loop: boolean): SpriteAnimation => ({
  id: "idle",
  loop,
  frames: [
    { frameId: "idle-1", durationMs: 100 },
    { frameId: "idle-2", durationMs: 100 }
  ]
});
