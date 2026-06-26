# Engine

The engine runtime is TypeScript-only and framework-independent.

Main update order:

```text
Input -> Update -> Physics -> AI -> Animation -> Camera -> Renderer -> Audio -> Frame
```

Framework imports from Angular, React, or Next.js are forbidden inside `engine/`.
