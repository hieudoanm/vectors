# 00 — Overview

Product vision and scope for `vectors`.

- **What it is:** a classical raster-to-vector tracer written from scratch
  in Rust. PNG/JPEG in, clean editable SVG out — plus the inverse direction
  (SVG → PNG at any size). No machine-learning models, no network calls.
- **Why it exists:** online vectorizers are upload forms or black boxes
  whose output drifts between runs. `vectors` is deterministic by
  construction — the same input always produces byte-identical output.
- **Surfaces:** `vectors` CLI (trace, `svg2png`, `serve`, `mcp`, `info`,
  shell completions), `vectors-core` Rust library compiled to WASM for the
  web app, an axum HTTP API, an MCP server, editor/browser extensions, and
  a Next.js landing site with an in-browser converter.
- **Scope boundary:** classical algorithms only — the ML side is a later
  per-stage replacement behind the measured baseline, not the starting
  point (see `ROADMAP.md`). Tracing is offline; the optional `eval`
  harness measures quality locally.
