// Lays out each state of states.json side by side: one row per window size and theme, shadcn on the left and RemixCN
// on the right, each the whole window after the same steps.
// Usage: node compose-states.mjs <playwright index.mjs> <states.json> <shots dir> <out dir>
import { mkdirSync, readFileSync, existsSync } from 'node:fs'
import { join, resolve } from 'node:path'

const [pwPath, runFile, shotsDir, out] = process.argv.slice(2)
const { chromium } = await import(pwPath)
const run = JSON.parse(readFileSync(runFile, 'utf8'))
mkdirSync(out, { recursive: true })
const slug = (s) => s.replace(/[^a-z0-9]+/gi, '-').replace(/^-|-$/g, '').toLowerCase()

const groups = new Map()
for (const r of run.results) {
  const key = `${r.component}|${r.example}`
  if (!groups.has(key)) groups.set(key, [])
  groups.get(key).push(r)
}
const cell = (side) => {
  if (side?.file && existsSync(resolve(shotsDir, side.file)))
    return `<img src="data:image/png;base64,${readFileSync(resolve(shotsDir, side.file)).toString('base64')}">`
  return `<div class="none">Not captured: ${side?.error ?? ''}</div>`
}

const b = await chromium.launch()
const page = await b.newPage({ viewport: { width: 1400, height: 400 } })
for (const [key, rows] of groups) {
  const [component, example] = key.split('|')
  const html = `<!doctype html><meta charset="utf-8"><style>
    body{margin:0;padding:16px;font:14px system-ui,sans-serif;background:#e5e5e5;color:#111}
    h1{font-size:16px;margin:0 0 12px}
    table{border-collapse:separate;border-spacing:10px 8px}
    th{text-align:left;font-weight:600;vertical-align:top}
    td{vertical-align:top}
    img{display:block;border:1px solid #999;background:#fff;max-width:600px;max-height:420px}
    .none{width:220px;padding:16px;border:1px dashed #777;background:#f5f5f5}
  </style><h1>${component} — ${example}</h1><table><tr><th></th><th>shadcn</th><th>RemixCN</th></tr>
  ${rows.map((r) => `<tr><th>${r.size}<br>${r.theme}</th><td>${cell(r.shadcn)}</td><td>${cell(r.remixcn)}</td></tr>`).join('')}</table>`
  await page.setContent(html, { waitUntil: 'load' })
  const file = join(out, `${slug(`${component}-${example}`)}.png`)
  await page.screenshot({ path: file, fullPage: true })
  console.log(file)
}
await b.close()
