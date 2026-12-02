// Lays out each example's screenshots: rows are desktop light, desktop dark, mobile light, mobile dark; columns are shadcn and RemixCN.
// Usage: node compose.mjs <playwright index.mjs> <run json> <shots dir> <out dir> <RemixCN column label>
import { mkdirSync, readFileSync } from 'node:fs'
import { join, resolve } from 'node:path'

const [pwPath, runFile, shotsDir, out, rxLabel] = process.argv.slice(2)
const { chromium } = await import(pwPath)
const run = JSON.parse(readFileSync(runFile, 'utf8'))
mkdirSync(out, { recursive: true })

const groups = new Map()
for (const r of run.results) {
  const key = `${r.component}|${r.example}`
  if (!groups.has(key)) groups.set(key, [])
  groups.get(key).push(r)
}
const slug = (s) => s.replace(/\(.*?\)/g, '').trim().replace(/[^a-z0-9]+/gi, '-').toLowerCase()
const cell = (side) =>
  side?.file
    ? `<img src="data:image/png;base64,${readFileSync(resolve(shotsDir, side.file)).toString('base64')}">`
    : `<div class="none">${side?.missing ? 'No counterpart' : `Not captured: ${side?.error ?? ''}`}</div>`

const b = await chromium.launch()
const page = await b.newPage({ viewport: { width: 1400, height: 400 } })
for (const [key, rows] of groups) {
  const [component, example] = key.split('|')
  const html = `<!doctype html><meta charset="utf-8"><style>
    body{margin:0;padding:16px;font:14px system-ui,sans-serif;background:#e5e5e5;color:#111}
    h1{font-size:16px;margin:0 0 12px}
    table{border-collapse:separate;border-spacing:12px 8px}
    th{text-align:left;font-weight:600}
    td{vertical-align:top}
    img{display:block;max-width:660px;border:1px solid #999;background:#fff}
    .none{width:300px;padding:24px;border:1px dashed #777;background:#f5f5f5}
  </style><h1>${component} — ${example}</h1><table><tr><th></th><th>shadcn (ui.shadcn.com)</th><th>${rxLabel}</th></tr>
  ${rows
    .map((r) => `<tr><th>${r.size} ${r.theme}</th><td>${cell(r.shadcn)}</td><td>${cell(r.remixcn)}</td></tr>`)
    .join('')}</table>`
  await page.setContent(html, { waitUntil: 'load' })
  const file = join(out, `${slug(component)}-${slug(example)}.png`)
  await page.screenshot({ path: file, fullPage: true })
  console.log(file)
}
await b.close()
