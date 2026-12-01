import { chromium } from '<remixcn checkout>/node_modules/playwright/index.mjs'
const b = await chromium.launch(); const p = await b.newPage({ viewport: { width: 1280, height: 800 } })
for (const url of ['https://ui.shadcn.com/docs/components/base/dialog', 'http://localhost:4741/remixcn/docs/components/dialog/']) {
  await p.goto(url, { waitUntil: 'networkidle' }); await p.keyboard.press('Control+k'); await p.waitForTimeout(700); await p.keyboard.type('dial'); await p.waitForTimeout(1200)
  console.log(url, await p.evaluate(() => { const d = [...document.querySelectorAll('[role=dialog], dialog[open]')].find((x) => x.getBoundingClientRect().height > 0); const vis = (e) => { const r = e.getBoundingClientRect(); return r.height > 0 && getComputedStyle(e).visibility !== 'hidden' }; return { options: [...d.querySelectorAll('[role=option], a')].filter(vis).map((e) => e.textContent.trim().replace(/\s+/g, ' ').slice(0, 40)).slice(0, 10), groups: [...d.querySelectorAll('[cmdk-group-heading], [role=group] > :first-child, h3')].filter(vis).map((e) => e.textContent.trim().slice(0, 30)).slice(0, 8), footer: d.innerText.split('\n').slice(-4).join(' / ') } }))
}
await b.close()
