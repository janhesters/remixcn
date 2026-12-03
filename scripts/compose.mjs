// Lays out each example's screenshots side by side. Rows: desktop light, desktop dark, mobile light, mobile dark.
// Columns: shadcn at rest, RemixCN at rest, shadcn after its trigger, RemixCN after its trigger.
// Usage: node compose.mjs <playwright index.mjs> <run json> <shots dir> <out dir> <RemixCN column label>
import { mkdirSync, readFileSync, existsSync } from 'node:fs'
import { join, resolve } from 'node:path'
import { slug } from './pairs.mjs'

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
const img = (file, cls) => `<img class="${cls}" src="data:image/png;base64,${readFileSync(resolve(shotsDir, file)).toString('base64')}">`
const cell = (side, kind) => {
  const file = kind === 'open' ? (side?.openWindow ?? side?.open) : side?.rest
  if (file && existsSync(resolve(shotsDir, file))) return img(file, kind)
  return `<div class="none">${side?.missing ? 'No counterpart' : `Not captured: ${side?.error ?? ''}`}</div>`
}

const b = await chromium.launch()
const page = await b.newPage({ viewport: { width: 1600, height: 400 } })
for (const [key, rows] of groups) {
  const [component, example] = key.split('|')
  const html = `<!doctype html><meta charset="utf-8"><style>
    body{margin:0;padding:16px;font:14px system-ui,sans-serif;background:#e5e5e5;color:#111}
    h1{font-size:16px;margin:0 0 12px}
    table{border-collapse:separate;border-spacing:10px 8px}
    th{text-align:left;font-weight:600;vertical-align:top}
    td{vertical-align:top}
    img{display:block;border:1px solid #999;background:#fff}
    img.rest{max-width:340px}
    img.open{max-width:360px;max-height:420px}
    .none{width:220px;padding:16px;border:1px dashed #777;background:#f5f5f5}
  </style><h1>${component} — ${example}</h1><table><tr><th></th><th>shadcn at rest</th><th>${rxLabel} at rest</th><th>shadcn opened</th><th>${rxLabel} opened</th></tr>
  ${rows
    .map((r) => `<tr><th>${r.size}<br>${r.theme}</th><td>${cell(r.shadcn, 'rest')}</td><td>${cell(r.remixcn, 'rest')}</td><td>${cell(r.shadcn, 'open')}</td><td>${cell(r.remixcn, 'open')}</td></tr>`)
    .join('')}</table>`
  await page.setContent(html, { waitUntil: 'load' })
  const file = join(out, `${slug(component)}-${slug(example)}.png`)
  await page.screenshot({ path: file, fullPage: true })
  console.log(file)
}
await b.close()
