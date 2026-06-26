# Input

The input module exposes framework-independent action state and keyboard bindings.

Current implementation:

- `InputState`: pressed action registry.
- `KeyboardInputAdapter`: maps keyboard codes to engine actions.

The keyboard adapter depends on a minimal event-source interface instead of direct browser globals. This keeps the runtime testable and allows browser, editor, or native wrapper integrations to provide their own event source.
