import { chromium } from '<remixcn checkout>/node_modules/playwright/index.mjs'
import { writeFileSync } from 'node:fs'
const pagesToShoot = [
  ['docs-home', 'https://ui.shadcn.com/docs', 'http://localhost:4741/remixcn/docs/'],
  ['installation', 'https://ui.shadcn.com/docs/installation', 'http://localhost:4741/remixcn/docs/installation/'],
  ['button', 'https://ui.shadcn.com/docs/components/base/button', 'http://localhost:4741/remixcn/docs/components/button/'],
  ['dialog', 'https://ui.shadcn.com/docs/components/base/dialog', 'http://localhost:4741/remixcn/docs/components/dialog/'],
]
const sizes = [['1280', 1280, 800], ['390', 390, 844]]
const themes = ['light', 'dark']
const b = await chromium.launch()
const log = []
for (const [name, shadcn, remixcn] of pagesToShoot) for (const [sz, w, h] of sizes) for (const theme of themes) for (const [site, url] of [['shadcn', shadcn], ['remixcn', remixcn]]) {
  const ctx = await b.newContext({ viewport: { width: w, height: h }, colorScheme: theme, deviceScaleFactor: 1 })
  await ctx.addInitScript((t) => { try { localStorage.setItem('theme', t); localStorage.setItem('remixcn-theme', t) } catch {} }, theme)
  const p = await ctx.newPage()
  const r = await p.goto(url, { waitUntil: 'networkidle', timeout: 45000 })
  await p.evaluate(() => document.fonts.ready)
  await p.waitForTimeout(800)
  await p.evaluate(() => window.scrollTo(0, 0))
  await p.waitForTimeout(200)
  const info = await p.evaluate(() => ({
    url: location.href,
    htmlClass: document.documentElement.className,
    dataTheme: document.documentElement.getAttribute('data-theme'),
    colorScheme: getComputedStyle(document.documentElement).colorScheme,
    bodyBg: getComputedStyle(document.body).backgroundColor,
    bodyColor: getComputedStyle(document.body).color,
    fonts: document.fonts.status,
    loadedFonts: [...document.fonts].filter((f) => f.status === 'loaded').map((f) => f.family).filter((v, i, a) => a.indexOf(v) === i),
    sheets: document.styleSheets.length,
    width: innerWidth, height: innerHeight, scrollY,
    h1: document.querySelector('h1')?.textContent.trim(),
    h1Font: document.querySelector('h1') && getComputedStyle(document.querySelector('h1')).fontFamily.slice(0, 60),
  }))
  const file = `${name}-${sz}-${theme}-${site}.png`
  await p.screenshot({ path: `shots/${file}` })
  log.push({ file, status: r.status(), ...info })
  console.log(file, r.status(), info.dataTheme ?? info.htmlClass.slice(0, 40), info.bodyBg, info.fonts, info.sheets, info.scrollY)
  await ctx.close()
}
writeFileSync('shots/capture-log.json', JSON.stringify({ captured: new Date().toISOString(), log }, null, 1))
await b.close()
