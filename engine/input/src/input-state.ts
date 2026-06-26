export type InputAction = string;

export class InputState {
  private readonly pressedActions = new Set<InputAction>();

  press(action: InputAction): void {
    this.pressedActions.add(action);
  }

  release(action: InputAction): void {
    this.pressedActions.delete(action);
  }

  isPressed(action: InputAction): boolean {
    return this.pressedActions.has(action);
  }

  clear(): void {
    this.pressedActions.clear();
  }
}
