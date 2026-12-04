# 08 — Tech Stack

## Allowed

- **Rust** (workspace, `resolver = "2"`) — `vectors-core` library,
  `vectors-cli` binary. Pinned dependency versions.
- **clap** — CLI parsing, subcommands, completions.
- **axum** — HTTP server (`serve`).
- **`image` / `resvg`** — raster decode/encode and SVG rasterization.
- **wasm-bindgen** — `vectors-core` → `wasm32-unknown-unknown` for the
  web app.
- **Node 26 + pnpm 12 + Turborepo** — `packages/*` (landing, app,
  extensions).
- **Next.js 16 static export** (`output: "export"`) for the landing site.
- **Tailwind CSS + DaisyUI** for styling; Inter via `next/font`.

## Forbidden

- No machine-learning/tracing-model dependencies — the pipeline is
  classical by design.
- No network calls in `vectors-core` or the tracing path.
- No Chromium/CEF/other engine embedding; no Playwright/Puppeteer.
- No runtime deps for the CLI — single static binary.
