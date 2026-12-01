import { chromium } from '<remixcn checkout>/node_modules/playwright/index.mjs'
import { writeFileSync } from 'node:fs'
const S = 'https://ui.shadcn.com/docs/components/base/dialog', R = 'http://localhost:4741/remixcn/docs/components/dialog/'
const b = await chromium.launch()
const out = {}
const open = async (url, opts = {}) => { const ctx = await b.newContext({ viewport: { width: opts.w || 1280, height: opts.h || 800 }, colorScheme: 'light', permissions: ['clipboard-read', 'clipboard-write'] }); const p = await ctx.newPage(); await p.goto(url, { waitUntil: 'networkidle' }); await p.evaluate(() => document.fonts.ready); return [ctx, p] }
const dialogs = (p) => p.evaluate(() => [...document.querySelectorAll('[role=dialog], dialog[open]')].filter((d) => d.getBoundingClientRect().height > 0).map((d) => (d.getAttribute('aria-label') || d.querySelector('h2,[data-slot$=title]')?.textContent || d.textContent).trim().slice(0, 60)))
for (const [site, url] of [['shadcn', S], ['remixcn', R]]) {
  const o = (out[site] = {})
  // sidebar active item visible
  let [ctx, p] = await open(url)
  o.activeSidebarItem = await p.evaluate(() => { const a = document.querySelector('[data-slot=sidebar] a[data-active=true], #docs-navigation a[aria-current=page], [data-slot=sidebar] a[aria-current=page]'); if (!a) return null; const r = a.getBoundingClientRect(); return { text: a.textContent.trim(), top: Math.round(r.top), inView: r.top >= 0 && r.bottom <= innerHeight } })
  for (const key of ['Control+k', 'Meta+k', '/']) {
    await p.keyboard.press(key); await p.waitForTimeout(700)
    o['search ' + key] = await dialogs(p)
    if (o['search ' + key].length) { await p.keyboard.type('dial'); await p.waitForTimeout(600); o['search results ' + key] = await p.evaluate(() => [...document.querySelectorAll('[role=dialog] [role=option], [role=dialog] a, dialog[open] [role=option], dialog[open] a')].slice(0, 6).map((e) => e.textContent.trim().slice(0, 40))); await p.keyboard.press('Escape'); await p.waitForTimeout(400) }
  }
  // theme switch
  const before = await p.evaluate(() => document.documentElement.className + '|' + document.documentElement.getAttribute('data-theme'))
  if (site === 'shadcn') await p.getByRole('button', { name: 'Toggle theme' }).click(); else await p.getByRole('radio', { name: 'Dark' }).check()
  await p.waitForTimeout(500)
  o.theme = { before, after: await p.evaluate(() => document.documentElement.className.match(/\b(dark|light)\b/)?.[0] + '|' + document.documentElement.getAttribute('data-theme') + '|' + getComputedStyle(document.body).backgroundColor), control: site === 'shadcn' ? 'one header button, Toggle theme (light/dark)' : 'sidebar radio group Light / Dark / System' }
  // copy install command
  try {
    if (site === 'shadcn') { const btn = p.locator('main').getByRole('tabpanel').first().getByRole('button', { name: /copy/i }).first(); await btn.scrollIntoViewIfNeeded(); await btn.click() } else { const btn = p.getByRole('button', { name: 'Copy the install command' }); await btn.scrollIntoViewIfNeeded(); await btn.click() }
    await p.waitForTimeout(400); o.copiedInstall = await p.evaluate(() => navigator.clipboard.readText())
  } catch (e) { o.copiedInstall = 'error: ' + String(e).slice(0, 120) }
  // manual tab
  if (site === 'shadcn') { try { await p.getByRole('tab', { name: 'Manual' }).first().click(); await p.waitForTimeout(400); o.manualTab = (await p.getByRole('tabpanel').first().innerText()).slice(0, 200) } catch (e) { o.manualTab = String(e).slice(0, 100) } }
  // view code
  if (site === 'shadcn') { const before = await p.evaluate(() => [...document.querySelectorAll('pre')].filter((x) => x.getBoundingClientRect().height > 150).length); await p.getByRole('button', { name: 'View Code' }).first().click(); await p.waitForTimeout(400); o.viewCode = { tallCodeBlocksBefore: before, after: await p.evaluate(() => [...document.querySelectorAll('pre')].filter((x) => x.getBoundingClientRect().height > 150).length) } }
  // open first example dialog
  await p.evaluate(() => scrollTo(0, 0))
  const trig = site === 'shadcn' ? p.getByRole('button', { name: 'Open Dialog' }).first() : p.locator('[data-docs-example]').first().getByRole('button').first()
  o.firstExampleTrigger = (await trig.textContent()).trim()
  await trig.scrollIntoViewIfNeeded(); await p.waitForTimeout(1500); await trig.click(); await p.waitForTimeout(800)
  o.dialogOpen = await p.evaluate(() => { const d = [...document.querySelectorAll('[role=dialog], dialog[open]')].find((d) => d.getBoundingClientRect().height > 0 && !/Search/.test(d.getAttribute('aria-label') || '')); if (!d) return null; const r = d.getBoundingClientRect(); return { tag: d.tagName, modal: d.getAttribute('aria-modal') || (d.matches(':modal') ? 'native modal' : 'no'), title: d.querySelector('h2,[data-slot$=title]')?.textContent.trim(), width: Math.round(r.width), focus: document.activeElement?.tagName + ' ' + (document.activeElement?.getAttribute('aria-label') || document.activeElement?.textContent?.trim().slice(0, 30)) } })
  await p.keyboard.press('Escape'); await p.waitForTimeout(500)
  o.afterEscape = { dialogs: await dialogs(p), focus: await p.evaluate(() => document.activeElement?.textContent?.trim().slice(0, 30)) }
  await ctx.close()
  // mobile menu
  ;[ctx, p] = await open(url, { w: 390, h: 844 })
  const menuBtn = site === 'shadcn' ? p.getByRole('button', { name: /Toggle Menu/ }) : p.getByRole('button', { name: 'Toggle Sidebar' }).first()
  await menuBtn.click(); await p.waitForTimeout(800)
  o.mobileMenu = await p.evaluate(() => { const d = [...document.querySelectorAll('[role=dialog], [data-state=open], dialog[open]')].find((d) => d.getBoundingClientRect().height > 200); if (!d) return null; const labels = [...d.querySelectorAll('[data-slot=sidebar-group-label], div, p, span')].filter((e) => e.children.length === 0 && /^(Menu|Sections|Components|AI Elements|Get Started|Getting started|Tools|Project|Registry|Forms|Utilities|@shadcn\/react|@shadcn\/helpers)$/.test(e.textContent.trim())).map((e) => e.textContent.trim()); return { label: d.getAttribute('aria-label'), groups: labels, links: d.querySelectorAll('a').length, hasSearch: !!d.querySelector('input,[role=searchbox]'), hasTheme: !!d.querySelector('[role=radio], input[type=radio]') } })
  await ctx.close()
}
writeFileSync('interact.json', JSON.stringify({ at: new Date().toISOString(), out }, null, 1))
console.log(JSON.stringify(out, null, 1))
await b.close()
