# Firefox landing for Button's hand-mapping link (#763)

Firefox (Playwright 1.64.1), 1280 by 800 window, Node 24.3.0, Bun 1.4.5, the static site build served as GitHub Pages serves it.

Steps on Button's page: open **installation guide** on the Command tab, go Back, then open **map it by hand**.

| | URL | `:target` | `#map-registry` top |
| --- | --- | --- | --- |
| `before.png`, main at 2f7a30df | `/docs/installation/#map-registry` | none | 5834 px |
| `after.png`, the fix | `/docs/installation/#map-registry` | `map-registry` | 160 px |
