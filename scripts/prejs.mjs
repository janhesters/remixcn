import { chromium } from '<remixcn checkout>/node_modules/playwright/index.mjs'
import { readFileSync, writeFileSync } from 'node:fs'
const ex = JSON.parse(readFileSync('out/data/extract.json'))
const pairs = ex.results.filter((r) => r.key !== 'typography').map((r) => [r.key, r.upstream, r.remixcn.url])
const signature = () => {
  const t = (e) => (e.textContent || '').trim().replace(/\s+/g, ' ').replace(/#$/, '').slice(0, 60)
  const shown = (e) => { const r = e.getBoundingClientRect(); const s = getComputedStyle(e); return r.width > 0 && r.height > 0 && s.visibility !== 'hidden' }
  const lm = [...document.querySelectorAll('header,nav,main,aside,footer,dialog,[role=banner],[role=navigation],[role=main],[role=complementary],[role=contentinfo],[role=search],[role=dialog]')]
    .map((e) => { const role = e.getAttribute('role'); const label = e.getAttribute('aria-label') || (e.getAttribute('aria-labelledby') && document.getElementById(e.getAttribute('aria-labelledby'))?.textContent.trim()) || ''; return { key: `${e.tagName.toLowerCase()}${role ? `[role=${role}]` : ''}${label ? ` "${label.slice(0, 40)}"` : ''}`, shown: shown(e) } })
  const hs = [...document.querySelectorAll('h1,h2,h3')].map((h) => ({ key: `${h.tagName} ${t(h)}`, shown: shown(h) }))
  return { lm, hs }
}
const diff = (a, b) => { const rest = [...b]; const only = []; for (const x of a) { const i = rest.indexOf(x); if (i >= 0) rest.splice(i, 1); else only.push(x) } return only }
const b = await chromium.launch()
const noJs = await b.newContext({ viewport: { width: 1280, height: 800 }, colorScheme: 'light', javaScriptEnabled: false })
const js = await b.newContext({ viewport: { width: 1280, height: 800 }, colorScheme: 'light' })
const results = []
for (const [key, up, rx] of pairs) {
  const row = { key }
  for (const [side, url] of [['shadcn', up], ['remixcn', rx]]) {
    const out = { url }
    for (const [mode, ctx] of [['before', noJs], ['after', js]]) {
      let attempt = 0
      while (true) {
        attempt++
        const p = await ctx.newPage()
        try {
          const r = await p.goto(url, { waitUntil: mode === 'before' ? 'load' : 'networkidle', timeout: 45000 })
          if (r.status() >= 400) throw new Error('HTTP ' + r.status())
          if (mode === 'after') await p.evaluate(() => document.fonts.ready)
          out[mode] = { status: r.status(), attempts: attempt, ...(await p.evaluate(signature)) }
          await p.close(); break
        } catch (e) { await p.close(); if (attempt >= 3) { out[mode] = { error: String(e).slice(0, 200), attempts: attempt }; break } await new Promise((r) => setTimeout(r, 3000)) }
      }
    }
    const B = out.before, A = out.after
    if (B?.lm && A?.lm) {
      const k = (xs) => xs.map((x) => x.key)
      const kv = (xs) => xs.filter((x) => x.shown).map((x) => x.key)
      out.diff = {
        landmarksBefore: B.lm.length, landmarksAfter: A.lm.length, headingsBefore: B.hs.length, headingsAfter: A.hs.length,
        landmarksAdded: diff(k(A.lm), k(B.lm)), landmarksRemoved: diff(k(B.lm), k(A.lm)),
        headingsAdded: diff(k(A.hs), k(B.hs)), headingsRemoved: diff(k(B.hs), k(A.hs)),
        h1Before: B.hs.filter((h) => h.key.startsWith('H1')).map((h) => h.key.slice(3)), h1After: A.hs.filter((h) => h.key.startsWith('H1')).map((h) => h.key.slice(3)),
        shownHeadingsAdded: diff(kv(A.hs), kv(B.hs)), shownHeadingsHidden: diff(kv(B.hs), kv(A.hs)),
        shownLandmarksAdded: diff(kv(A.lm), kv(B.lm)), shownLandmarksHidden: diff(kv(B.lm), kv(A.lm)),
      }
    }
    row[side] = out
  }
  results.push(row)
  const d = (s) => row[s].diff ? `${row[s].diff.landmarksBefore}->${row[s].diff.landmarksAfter}L ${row[s].diff.headingsBefore}->${row[s].diff.headingsAfter}H +${row[s].diff.headingsAdded.length}/-${row[s].diff.headingsRemoved.length}` : 'ERR'
  console.log(key, 'S', d('shadcn'), '| R', d('remixcn'))
}
writeFileSync('out/data/prejs.json', JSON.stringify({ at: new Date().toISOString(), viewport: '1280x800', method: 'before = Chromium context with JavaScript disabled, read at load; after = JavaScript on, read at network idle and fonts ready', results }, null, 1))
await b.close()
