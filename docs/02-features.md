# 02 — Features

## Tracing

- Palette mode: median-cut colour quantization (default 8 colours) or a
  single luminance threshold for black-and-white output.
- 8-connected segmentation via flood fill per region, with area filtering
  for anti-aliasing specks.
- Proper holes: outer contour plus holes per path, emitted with
  `fill-rule="evenodd"`.
- Douglas–Peucker simplification — fewer points without moving the shape.
- Least-squares Bézier fitting — fit–measure–split, tunable per pixel.
- `--detail full|balanced|bold` presets that raise the effective
  `--min-area` floor (12 / 96).
- `--debug-dir` writes the quantized image, regions, curves, and curve
  SVG so a failing stage is visible.

## Surfaces

- **CLI** — `vectors <in> [out]`; omit the output path to stream SVG to
  stdout. Conversion routing is by extension: PNG/JPEG → `.svg` traces,
  SVG → `.png` renders, PNG/JPEG → `.png` traces then rasterizes.
- **HTTP server** — `vectors serve` (axum): `GET /health`, `GET /info`
  (palette preview without tracing), `POST /vectors` (multipart upload →
  JSON trace result or SVG).
- **MCP server** — `vectors mcp`: newline-delimited JSON-RPC 2.0 over
  stdio exposing the tracer as tools.
- **Library + WASM** — `vectors-core` compiled to `wasm32` powers the
  landing converter app (`@vectors/wasm`).
- **Editor extensions** — browser, VS Code, Zed and JetBrains extensions
  drive the CLI or WASM package.

## Quality harness (optional)

- `cargo test --features eval` unlocks `eval`, `baseline`, `golden` and
  `sweep` subcommands plus `tests/eval.rs` — a render-and-compare harness
  over committed golden images and `baseline.json`.
