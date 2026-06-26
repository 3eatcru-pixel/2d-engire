import type { InputAction } from "./input-state.js";
import { InputState } from "./input-state.js";

export interface KeyboardLikeEvent {
  readonly code: string;
  readonly repeat?: boolean;
  preventDefault?(): void;
}

export interface KeyboardEventSource {
  addEventListener(type: "keydown" | "keyup", listener: (event: KeyboardLikeEvent) => void): void;
  removeEventListener(type: "keydown" | "keyup", listener: (event: KeyboardLikeEvent) => void): void;
}

export interface KeyboardInputBinding {
  readonly code: string;
  readonly action: InputAction;
}

export interface KeyboardInputAdapterOptions {
  readonly preventDefault?: boolean;
  readonly ignoreRepeat?: boolean;
}

export class KeyboardInputAdapter {
  private readonly bindings = new Map<string, InputAction>();
  private attached = false;

  private readonly onKeyDown = (event: KeyboardLikeEvent): void => {
    if (this.options.ignoreRepeat !== false && event.repeat) return;
    const action = this.bindings.get(event.code);
    if (!action) return;

    if (this.options.preventDefault) {
      event.preventDefault?.();
    }

    this.inputState.press(action);
  };

  private readonly onKeyUp = (event: KeyboardLikeEvent): void => {
    const action = this.bindings.get(event.code);
    if (!action) return;

    if (this.options.preventDefault) {
      event.preventDefault?.();
    }

    this.inputState.release(action);
  };

  constructor(
    private readonly source: KeyboardEventSource,
    private readonly inputState: InputState,
    bindings: readonly KeyboardInputBinding[],
    private readonly options: KeyboardInputAdapterOptions = {}
  ) {
    for (const binding of bindings) {
      this.bindings.set(binding.code, binding.action);
    }
  }

  attach(): void {
    if (this.attached) return;
    this.source.addEventListener("keydown", this.onKeyDown);
    this.source.addEventListener("keyup", this.onKeyUp);
    this.attached = true;
  }

  detach(): void {
    if (!this.attached) return;
    this.source.removeEventListener("keydown", this.onKeyDown);
    this.source.removeEventListener("keyup", this.onKeyUp);
    this.attached = false;
  }
}
