# Testing

Run:

```bash
npm run check
```

Current coverage:

- ECS component storage/query behavior.
- ECS system scheduling behavior.
- Core fixed-step game loop behavior.
- Layered renderer backend ordering.
- Canvas sprite batch draw commands.
- Canvas tilemap visible tile drawing.
- Tilemap chunk storage and collision lookup.
- Keyboard input adapter mapping and detach behavior.
- Sprite animation playback loop and finish behavior.
- Asset pack registry filtering and duplicate id protection.
- Plugin dependency planning.
- Template genre filtering.
- Project health score calculation.
- Architecture path check.
- Asset package validation via `npm run assets:validate`.
- Launcher build and browser QA for asset catalog preview.
- Editor Workbench browser QA for module switching, asset preview images, console errors, and mobile overflow.
- Tilemap Editor browser QA for paint, erase, fill, collision summary updates, and mobile layout.
