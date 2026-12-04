# 12 — Operations

## Build & release

```bash
cargo build --release --workspace
cargo test --workspace && cargo clippy --workspace --all-targets -- -D warnings
cargo fmt --all -- --check
```

## Debugging a bad trace

1. Re-run with `--debug-dir out/` — inspect the quantized image, region
   map, curve fit and curve SVG to see which stage diverged.
2. Check `--detail`/`--min-area`: `balanced|bold` raises the area floor
   (12 / 96) and can legitimately drop small colour regions.
3. Measure, don't eyeball: use the `eval` harness (`--features eval`)
   against `tests/golden/` + `baseline.json`.

## Known sharp edges

- `crates/vectors-cli/Dockerfile` is stale (expects a self-contained
  crate; the workspace layout changed) — build context needs rework.
- `docs/CONTRIBUTING.md` may reference old paths; `crates/vectors-cli/
AGENTS.md` is the current map.
- Licence: `LICENSE`/`Cargo.toml` say MIT and are authoritative.

## Security

- Tracing and rendering are fully offline — no telemetry, no network
  egress in `vectors-core`.
- `serve` is a self-hosted HTTP surface: keep it behind your own
  perimeter; `/vectors` accepts uploads.
