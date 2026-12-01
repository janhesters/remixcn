import { chromium } from '<remixcn checkout>/node_modules/playwright/index.mjs'
const b = await chromium.launch()
let p = await b.newPage({ viewport: { width: 1280, height: 800 } })
await p.goto('https://ui.shadcn.com/docs/components/base/dialog', { waitUntil: 'networkidle' })
await p.locator('main button').filter({ hasText: 'Copy Page' }).locator('xpath=following-sibling::button[1]').click().catch(async () => { await p.locator('main button[aria-haspopup]').first().click() })
await p.waitForTimeout(600)
console.log('copy page menu:', await p.evaluate(() => [...document.querySelectorAll('[role=menuitem]')].map((e) => e.textContent.trim())))
console.log('footer:', await p.evaluate(() => document.querySelector('footer')?.innerText.slice(0, 200)))
console.log('tabs base/aria/radix:', await p.evaluate(() => [...document.querySelectorAll('main a')].filter((a) => /^(Base UI|React Aria|Radix UI)$/.test(a.textContent.trim())).map((a) => a.textContent.trim() + ' ' + a.getAttribute('href'))))
await p.close()
for (const url of ['https://ui.shadcn.com/docs/components/base/dialog', 'http://localhost:4741/remixcn/docs/components/dialog/']) {
  p = await b.newPage({ viewport: { width: 390, height: 844 } })
  await p.goto(url, { waitUntil: 'networkidle' })
  console.log(url, await p.evaluate(() => { const toc = [...document.querySelectorAll('*')].find((e) => e.children.length === 0 && /^On (T|t)his (P|p)age$/.test(e.textContent.trim())); const r = toc?.getBoundingClientRect(); const h1 = document.querySelector('main h1'); const bc = document.querySelector('nav[aria-label=breadcrumb]'); return { tocVisible: !!r && r.height > 0 && getComputedStyle(toc).visibility !== 'hidden', tocTop: r && Math.round(r.top), h1Top: Math.round(h1.getBoundingClientRect().top), h1Size: getComputedStyle(h1).fontSize, breadcrumbVisible: !!bc && bc.getBoundingClientRect().height > 0, headerH: Math.round(document.querySelector('header').getBoundingClientRect().height), headerButtons: [...document.querySelector('header').querySelectorAll('a,button')].filter((e) => e.getBoundingClientRect().width > 0).map((e) => (e.getAttribute('aria-label') || e.textContent).trim().slice(0, 24)), pageWidth: document.documentElement.scrollWidth } }))
  await p.close()
}
await b.close()
