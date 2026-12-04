# 09 — Testing Strategy

- **Unit + integration** — `cargo test --workspace` covers the pipeline
  stages and library API; `tests/end_to_end.rs` traces → SVG through the
  same calls the binary makes.
- **Surface tests** — `tests/api.rs` (axum routes, status codes,
  overrides), `tests/render.rs` (SVG → PNG sizing, background, error
  paths), `tests/artifacts.rs` (`--debug-dir` output).
- **Golden images** — `tests/golden/` holds committed input images and
  `baseline.json`; the `eval` feature adds render-and-compare
  (`eval`, `baseline`, `golden`, `sweep` subcommands, `tests/eval.rs`).
- **Determinism is the contract** — golden/baseline comparisons must be
  byte-stable; a diff means a real behaviour change, not noise.
- **WASM gate** — `cargo build --target wasm32-unknown-unknown` in
  `vectors-core` must stay green.
- **JS side** — `pnpm typecheck && pnpm lint && pnpm test && pnpm build`
  per package; landing build must emit `out/`.
