import { chromium } from '<remixcn checkout>/node_modules/playwright/index.mjs'
import { writeFileSync } from 'node:fs'
const pages = [['docs-home', 'https://ui.shadcn.com/docs', 'http://localhost:4741/remixcn/docs/'], ['installation', 'https://ui.shadcn.com/docs/installation', 'http://localhost:4741/remixcn/docs/installation/'], ['button', 'https://ui.shadcn.com/docs/components/base/button', 'http://localhost:4741/remixcn/docs/components/button/'], ['dialog', 'https://ui.shadcn.com/docs/components/base/dialog', 'http://localhost:4741/remixcn/docs/components/dialog/']]
const probe = () => {
  const shown = (e) => { const r = e.getBoundingClientRect(); return r.width > 0 && r.height > 0 && getComputedStyle(e).visibility !== 'hidden' }
  const sb = document.querySelector('[data-slot=sidebar-content]') || document.querySelector('#docs-navigation')?.closest('[data-slot=sidebar-content]') || document.querySelector('#docs-navigation')?.parentElement
  return {
    buttonsShown: [...document.querySelectorAll('main button')].filter(shown).length,
    inertRegions: document.querySelectorAll('[inert]').length,
    jsNotesShown: [...document.querySelectorAll('main *')].filter((e) => e.children.length === 0 && /runs with JavaScript|needs JavaScript/i.test(e.textContent) && shown(e)).length,
    sidebarScrollTop: sb ? Math.round(sb.scrollTop) : null,
    themeRadiosShown: [...document.querySelectorAll('input[type=radio][name], [role=radio]')].filter((e) => !e.closest('main') && shown(e)).length,
    tocShown: [...document.querySelectorAll('nav[data-docs-toc], main *')].some((e) => /^On (T|t)his (P|p)age$/.test((e.children.length === 0 ? e.textContent : '').trim()) && shown(e)),
  }
}
const b = await chromium.launch(); const out = []
for (const [name, s, r] of pages) for (const [site, url] of [['shadcn', s], ['remixcn', r]]) {
  const row = { name, site, url }
  for (const [mode, js] of [['before', false], ['after', true]]) { const ctx = await b.newContext({ viewport: { width: 1280, height: 800 }, javaScriptEnabled: js }); const p = await ctx.newPage(); await p.goto(url, { waitUntil: js ? 'networkidle' : 'load' }); row[mode] = await p.evaluate(probe); await ctx.close() }
  out.push(row); console.log(name, site, JSON.stringify(row.before), '=>', JSON.stringify(row.after))
}
writeFileSync('out/data/prejs-controls.json', JSON.stringify({ at: new Date().toISOString(), out }, null, 1)); await b.close()
