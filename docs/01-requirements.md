# 01 — Requirements

## Functional requirements

- **FR-1** Accept PNG and JPEG input and emit SVG `path` elements with
  `fill` — never an embedded bitmap.
- **FR-2** Support palette mode (median-cut quantization, default 8
  colours) and binary mode (luminance threshold).
- **FR-3** Segment with 8-connected flood fill per region, with an area
  filter for anti-aliasing specks.
- **FR-4** Emit proper holes: outer contour plus holes per path with
  `fill-rule="evenodd"`.
- **FR-5** Simplify contours with Douglas–Peucker and fit cubic Bézier
  curves by least squares (fit–measure–split).
- **FR-6** Render SVG back to PNG at explicit `--width`/`--height`, with
  optional `--background` for transparent pixels.
- **FR-7** Expose the tracer over HTTP (`serve`: `GET /health`,
  `GET /info`, `POST /vectors`) and MCP (`vectors mcp`, stdio JSON-RPC).
- **FR-8** Write per-stage debug artefacts with `--debug-dir` (quantized
  image, regions, curves, curve SVG).
- **FR-9** Provide shell completions (`vectors completion`).

## Non-functional requirements

- **NFR-1** Deterministic: no RNG, no hash-order dependence — identical
  input produces byte-identical SVG.
- **NFR-2** Offline: no network access during tracing or rendering.
- **NFR-3** `vectors-core` must build for `wasm32-unknown-unknown` — no
  `std::fs`, threads, or transports in the library.
- **NFR-4** Quality is measured by rasterizing the emitted SVG with an
  independent renderer (`resvg`), not by inspecting paths.
- **NFR-5** Machine-readable surfaces: HTTP JSON responses and `--json`
  flags stay stable for scripting.
