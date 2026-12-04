# 06 — API Specification

## CLI (`vectors`)

Conversion routing is by extension, not a flag:

| Input    | Output        | Behaviour                                          |
| -------- | ------------- | -------------------------------------------------- |
| PNG/JPEG | `.svg`        | Trace the raster and serialise                     |
| PNG/JPEG | omitted       | Trace; print SVG to stdout (composable)            |
| PNG/JPEG | `.png`        | Trace to SVG, then rasterize at the requested size |
| SVG      | `.png`        | Parse the document and rasterize                   |
| SVG      | anything else | Error: rendering needs a `.png` output             |

Flags that matter: `--width PX` / `--height PX` (exact grid when both
given), `--background COLOR`, `--colors N`, `--detail
full|balanced|bold`, `--min-area N`, `--precision N`, `--debug-dir DIR`,
`--quiet`. PNG never goes to stdout — size/background flags without an
output path are a `Config` error. Extension checks are
case-insensitive.

Subcommands: `serve`, `mcp`, `info`, `completion`, and (behind the `eval`
feature) `eval`, `baseline`, `golden`, `sweep`.

## HTTP API (`vectors serve`)

- `GET /health` — liveness probe.
- `GET /info?image=<base64 png-or-jpeg>` — the palette an image would be
  traced with, without tracing.
- `POST /vectors` — multipart upload traced to JSON, or SVG when asked.

## MCP (`vectors mcp`)

Newline-delimited JSON-RPC 2.0 over stdio; stdout carries frames only.
Tools wrap the same `vectors-core` pipeline the CLI uses.
