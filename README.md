# MindMap Viewer

A simple local, static website to browse and search AI-made mind maps.

## How to open

- **Easiest:** double-click `index.html` (works in Firefox and Safari).
- **Most reliable (recommended for Chrome):** run a tiny local server from this
  folder, then open the printed URL:

  ```sh
  python3 -m http.server 8000
  # then visit http://localhost:8000
  ```

## Live site

Every push to `main` triggers `.github/workflows/static.yml`, which copies
`index.html`, `app.js`, `style.css`, and `maps/` into a GitHub Pages
deployment (README, `.github`, `.claude`, etc. are left out). It can also be
run manually from the Actions tab. The site is served from GitHub Pages —
enable it under **Settings → Pages → Source: GitHub Actions** if it isn't
already.

## Using the dashboard

The home screen lists every mind map, grouped by `subject` into topic
sections, with a topic quick-nav bar and overall stats at the top.

- **Search** (top bar, or press `/` to focus it) matches on title, subject,
  description, and tags.
- **Command palette:** press `Ctrl/⌘+K` to open a fuzzy jump-to-map dialog —
  navigate with `↑↓` (or `Ctrl+P`/`Ctrl+N`), open with `Enter`, close with `Esc`.
- Click any map card to open it in the viewer; **← Dashboard** or the logo/
  brand button returns you to the list.

## How to add a mind map

1. Copy `maps/_template.js` and rename it, e.g. `maps/thermodynamics.js`.
2. Fill in the content (see the comments inside the template) — each file
   calls `registerMindMap({ id, title, subject, description, tags, root })`.
3. Add the new filename to the array in `maps/manifest.js`.
4. Refresh the page — the dashboard, search, and command palette update
   automatically.

### `registerMindMap()` fields

| Field | Required | Purpose |
|-------|----------|---------|
| `id` | yes | Unique string identifier (no spaces). |
| `title` | yes | Shown on the card and at the top of the viewer. |
| `subject` | no | Groups the map under a topic section on the dashboard. |
| `description` | no | Short summary shown on the card; searchable. |
| `tags` | no | Array of strings; searchable. |
| `root` | yes | The central node of the map (see Node format below). |

## Node format

Every node is `{ label: "text", children: [ ... ] }`. Leaf nodes just omit
`children`. The map is drawn radially: the root sits in the centre and branches
fan out to both sides. Click a node with children to collapse/expand it.

**Zoom:** use the `−` / `+` / `⤢` (reset) buttons in the bottom-right corner, or
hold **Ctrl/⌘ and scroll** (trackpad pinch also works) to zoom toward the cursor.

## Math (LaTeX)

Labels may contain LaTeX between `$...$` (inline) or `$$...$$` (display); it is
rendered with [KaTeX](https://katex.org). In a `.js` file every backslash must
be doubled, e.g. `label: "$n_1 \\sin\\theta_1 = n_2 \\sin\\theta_2$"`.

KaTeX loads from a CDN, so math needs an internet connection. To use it fully
offline, download the KaTeX `dist/` folder next to `index.html` and point the
three KaTeX `<link>`/`<script>` tags in `index.html` at the local copies.

## Files

| File | Purpose |
|------|---------|
| `index.html` | Page shell: header/search, dashboard, viewer, command palette. |
| `app.js` | All app logic — registry, search, dashboard rendering, viewer, palette. |
| `style.css` | All styling. |
| `maps/manifest.js` | Lists which map files to load. |
| `maps/_template.js` | Mock template — copy this to make new maps. |
| `maps/*.js` | The mind maps themselves (currently mostly physics topics). |
