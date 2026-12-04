# 10 — Implementation Plan

Delivery is stage-by-stage behind the measured baseline; `ROADMAP.md`
carries the authoritative status table.

## Completed

- Full pipeline: pixel reader → black & white → regions → contours →
  simplification → Bézier fitting → vector model → SVG output.
- Colour (median-cut palette + nearest swatch), holes, debug
  visualisation, CLI with subcommands and completions.
- HTTP server (`/health`, `/info`, `/vectors`), container image, MCP
  server, WASM build for the web app.

## Next (accuracy)

- Anti-alias handling: sub-pixel edge estimate from the alpha channel.
- Corner detection: pre-smoothing pass before contour extraction to
  remove axis-aligned staircases.
- Nested-contour ownership: hole assignment beyond largest-loop rule.

## Later (ML)

- ML replaces individual stages of the existing measured pipeline —
  never the starting point.
