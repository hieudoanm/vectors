# 03 — User Stories

- **US-1** As a developer with a raster logo, I want `vectors logo.png
logo.svg` to produce an editable SVG so I can use it in code and design
  tools without an online upload.
- **US-2** As a designer, I want black-and-white output for icons so the
  SVG stays small and crisp at any size.
- **US-3** As a web developer, I want to paste an image into the landing
  page and download SVG/PNG entirely client-side, with nothing uploaded.
- **US-4** As an automation author, I want `vectors serve` + `POST
/vectors` so a pipeline can trace images over HTTP and get JSON.
- **US-5** As an agent/tooling user, I want `vectors mcp` so an MCP client
  can call the tracer as tools over stdio.
- **US-6** As a maintainer, I want `--debug-dir` artefacts and the `eval`
  harness so a quality regression is reproducible from committed fixtures.
- **US-7** As a user needing a sized raster, I want `vectors icon.svg
icon.png --width 512` to render SVG → PNG at an exact pixel size.
