// Lays out the states of states.mjs side by side: shadcn left, RemixCN right.
// Usage: node compose-states.mjs <playwright index.mjs> <states dir> <out dir> <RemixCN column label>
import { mkdirSync, readFileSync, readdirSync } from 'node:fs'
import { join } from 'node:path'

const [pwPath, dir, out, rxLabel] = process.argv.slice(2)
const { chromium } = await import(pwPath)
mkdirSync(out, { recursive: true })
const shots = join(dir, 'shots')
const img = (file) => `<img src="data:image/png;base64,${readFileSync(join(shots, file)).toString('base64')}">`
const files = readdirSync(shots)
const groups = new Map()
for (const f of files) {
  const m = f.match(/^(.*?)(?:-(light|dark))?-(shadcn|remixcn)\.png$/)
  if (!m || !/menu|scrolled|matched/.test(f)) continue
  const [, name, theme = '', site] = m
  if (!groups.has(name)) groups.set(name, {})
  groups.get(name)[`${theme}|${site}`] = f
}
const b = await chromium.launch()
const page = await b.newPage({ viewport: { width: 1400, height: 400 } })
for (const [name, g] of groups) {
  const themes = [...new Set(Object.keys(g).map((k) => k.split('|')[0]))]
  const html = `<!doctype html><meta charset="utf-8"><style>
    body{margin:0;padding:16px;font:14px system-ui,sans-serif;background:#e5e5e5;color:#111}
    h1{font-size:16px;margin:0 0 12px} table{border-collapse:separate;border-spacing:12px 8px}
    th{text-align:left;font-weight:600} td{vertical-align:top}
    img{display:block;max-width:660px;border:1px solid #999;background:#fff}</style>
    <h1>${name}</h1><table><tr><th></th><th>shadcn (ui.shadcn.com)</th><th>${rxLabel}</th></tr>
    ${themes.map((t) => `<tr><th>${t}</th><td>${g[`${t}|shadcn`] ? img(g[`${t}|shadcn`]) : ''}</td><td>${g[`${t}|remixcn`] ? img(g[`${t}|remixcn`]) : ''}</td></tr>`).join('')}</table>`
  await page.setContent(html, { waitUntil: 'load' })
  await page.screenshot({ path: join(out, `${name}.png`), fullPage: true })
  console.log(name)
}
await b.close()
