DB-Eric X: Review-only evidence for janhesters/remixcn#254. Not for merging.

- `evidence/after/<component>/`: the capture of the PR's site build against shadcn's Base UI pages, on 2 December 2026, in headless Chromium 156 with Playwright 1.64.1, at 1280×800 and 390×844, in light and dark. `summary.md` lists the URLs, the deployment and the commit, `capture.json` every measured value, and `pairs/` the side-by-side pictures.
- `evidence/before/<component>/summary.md`: the same capture of main at 3e95df0, before this PR.
- `rows/254.json`: this batch's draft checklist rows, in #240's format, to commit once #240 lands.

The capture tool is #240's script with this batch's example map; it reads no private data.
