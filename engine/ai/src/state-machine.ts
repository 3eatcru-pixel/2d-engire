export type StateHandler<TContext> = (context: TContext) => string | void;

export class StateMachine<TContext> {
  private readonly states = new Map<string, StateHandler<TContext>>();

  constructor(private currentState: string) {}

  addState(name: string, handler: StateHandler<TContext>): void {
    this.states.set(name, handler);
  }

  update(context: TContext): string {
    const nextState = this.states.get(this.currentState)?.(context);
    if (nextState) {
      this.currentState = nextState;
    }

    return this.currentState;
  }
}
