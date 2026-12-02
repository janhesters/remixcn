// Pairs the interaction states: one image per case and size, a row per step, shadcn on the left and RemixCN on the right.
// Usage: node compose-states.mjs <playwright index.mjs> <interact json> <states dir> <out dir> <RemixCN column label>
import { mkdirSync, readFileSync } from 'node:fs'
import { join } from 'node:path'

const [pwPath, runFile, statesDir, out, rxLabel] = process.argv.slice(2)
const { chromium } = await import(pwPath)
const run = JSON.parse(readFileSync(runFile, 'utf8'))
mkdirSync(out, { recursive: true })
const slug = (s) => s.replace(/[^a-z0-9]+/gi, '-').toLowerCase()
const cell = (file, side) =>
  file
    ? `<img src="data:image/png;base64,${readFileSync(join(statesDir, file)).toString('base64')}">`
    : `<div class="none">${side?.error ? `Not captured: ${side.error}` : 'No such step on this site'}</div>`

const b = await chromium.launch()
const page = await b.newPage({ viewport: { width: 1400, height: 400 } })
for (const entry of run.cases) {
  const steps = Object.entries(entry.states)
  if (steps.length === 0) continue
  const html = `<!doctype html><meta charset="utf-8"><style>
    body{margin:0;padding:16px;font:14px system-ui,sans-serif;background:#e5e5e5;color:#111}
    h1{font-size:16px;margin:0 0 12px}
    table{border-collapse:separate;border-spacing:12px 8px}
    th{text-align:left;font-weight:600;vertical-align:top}
    img{display:block;max-width:660px;border:1px solid #999;background:#fff}
    .none{width:300px;padding:24px;border:1px dashed #777;background:#f5f5f5}
  </style><h1>${entry.label} — ${entry.size}, light</h1><table><tr><th>Step</th><th>shadcn (ui.shadcn.com)</th><th>${rxLabel}</th></tr>
  ${steps.map(([step, files]) => `<tr><th>${step}</th><td>${cell(files.shadcn, entry.shadcn)}</td><td>${cell(files.remixcn, entry.remixcn)}</td></tr>`).join('')}</table>`
  await page.setContent(html, { waitUntil: 'load' })
  const file = join(out, `${slug(entry.label)}-${entry.size}.png`)
  await page.screenshot({ path: file, fullPage: true })
  console.log(file)
}
await b.close()
