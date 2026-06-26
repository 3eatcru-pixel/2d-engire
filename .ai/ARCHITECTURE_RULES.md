# Architecture Rules

- Do not import Angular, React, Next.js, or app code from `engine/`.
- Keep runtime modules in isolated directories under `engine/`.
- Keep app UI in `apps/`.
- Do not create a new module before checking whether an existing module can own the behavior.
- Any new renderer backend must implement stable contracts instead of leaking browser details across the engine.
