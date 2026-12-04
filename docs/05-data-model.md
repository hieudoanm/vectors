# 05 — Data Model

The pipeline passes typed values between stages; no stage reaches backwards
and none knows how the next is rendered.

| Type              | Module                           | Question it answers                             |
| ----------------- | -------------------------------- | ----------------------------------------------- |
| `Raster`          | `raster`                         | What pixels are there?                          |
| `LabelMap`        | `preprocess`                     | Which palette entry does each pixel belong to?  |
| `Region`          | `segment`                        | Which pixels form one object?                   |
| `Vec<Vec<Point>>` | `contour`                        | What are the boundaries of that object?         |
| `Contour`         | `geometry`, `simplify`, `bezier` | Which points and curves represent the boundary? |
| `VectorImage`     | `vector`                         | What shapes exist, and what colour are they?    |
| `String`          | `svg`                            | How is this written as SVG?                     |

## Rules

- `VectorImage` is SVG-independent: paths carry `M`/`L`/`C`/`Z` commands
  and fill colours; serialisation to the SVG string is a separate stage.
- Holes are first-class: each path keeps its outer contour plus hole
  contours, emitted under `fill-rule="evenodd"`.
- Colour is decided at `preprocess` (palette/threshold) — downstream
  stages work on label indices, not RGB.
- The inverse direction (`render/`) parses SVG with `resvg` into a
  straight-alpha buffer and encodes PNG with `image`; `--width 0` /
  `--height 0` is rejected before allocation.
