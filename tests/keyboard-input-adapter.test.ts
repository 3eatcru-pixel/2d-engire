import { describe, expect, it } from "vitest";
import {
  InputState,
  KeyboardInputAdapter,
  type KeyboardEventSource,
  type KeyboardLikeEvent
} from "../engine/index.js";

describe("KeyboardInputAdapter", () => {
  it("maps keydown and keyup events to input actions", () => {
    const source = new MockKeyboardSource();
    const inputState = new InputState();
    const adapter = new KeyboardInputAdapter(
      source,
      inputState,
      [{ code: "ArrowRight", action: "move-right" }],
      { preventDefault: true }
    );
    let prevented = false;

    adapter.attach();
    source.emit("keydown", {
      code: "ArrowRight",
      preventDefault: () => {
        prevented = true;
      }
    });

    expect(inputState.isPressed("move-right")).toBe(true);
    expect(prevented).toBe(true);

    source.emit("keyup", { code: "ArrowRight" });

    expect(inputState.isPressed("move-right")).toBe(false);
  });

  it("detaches listeners cleanly", () => {
    const source = new MockKeyboardSource();
    const inputState = new InputState();
    const adapter = new KeyboardInputAdapter(source, inputState, [
      { code: "Space", action: "jump" }
    ]);

    adapter.attach();
    adapter.detach();
    source.emit("keydown", { code: "Space" });

    expect(inputState.isPressed("jump")).toBe(false);
  });
});

class MockKeyboardSource implements KeyboardEventSource {
  private readonly listeners = new Map<string, Set<(event: KeyboardLikeEvent) => void>>();

  addEventListener(type: "keydown" | "keyup", listener: (event: KeyboardLikeEvent) => void): void {
    this.getListeners(type).add(listener);
  }

  removeEventListener(type: "keydown" | "keyup", listener: (event: KeyboardLikeEvent) => void): void {
    this.getListeners(type).delete(listener);
  }

  emit(type: "keydown" | "keyup", event: KeyboardLikeEvent): void {
    for (const listener of this.getListeners(type)) {
      listener(event);
    }
  }

  private getListeners(type: string): Set<(event: KeyboardLikeEvent) => void> {
    let listeners = this.listeners.get(type);
    if (!listeners) {
      listeners = new Set();
      this.listeners.set(type, listeners);
    }

    return listeners;
  }
}
