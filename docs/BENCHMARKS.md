# Benchmarks

Benchmarks are used to catch obvious runtime regressions in engine hot paths.

Run:

```bash
npm run benchmark
```

Current scenarios:

- `tilemap.setTile`
- `tilemap.getTile`
- `canvasSpriteBatch.draw`

The benchmark harness uses the compiled output in `build/`, so it runs `npm run build` first.
