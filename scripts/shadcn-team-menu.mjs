import { chromium } from 'playwright'
let [theme = 'light', width = '390', out] = process.argv.slice(2)
let b = await chromium.launch(); let p = await b.newPage({ viewport: { width: Number(width), height: 844 }, colorScheme: theme })
await p.goto('https://ui.shadcn.com/view/base-nova/sidebar-demo', { waitUntil: 'load' })
await p.waitForTimeout(3000)
if (theme === 'dark') await p.evaluate(() => document.documentElement.classList.add('dark'))
let r = {}
r.buttons = await p.evaluate(() => [...document.querySelectorAll('button')].filter((b) => b.offsetParent).slice(0, 8).map((b) => (b.getAttribute('aria-label') || b.textContent).trim().slice(0, 40)))
let trigger = p.locator('[data-sidebar="trigger"]').first()
if (Number(width) < 768) { await trigger.click(); await p.waitForTimeout(600) }
let version = p.locator('[data-sidebar="menu-button"]').first()
r.version = (await version.textContent())?.trim()
await version.focus(); await p.keyboard.press('Enter'); await p.waitForTimeout(600)
r.menu = await p.evaluate(() => [...document.querySelectorAll('[role="menu"], [data-slot="dropdown-menu-content"]')].map((m) => ({ vis: getComputedStyle(m).visibility, items: m.textContent.trim().slice(0, 80) })))
if (out) await p.screenshot({ path: out })
await p.keyboard.press('Escape'); await p.waitForTimeout(300)
r.focusReturned = await version.evaluate((e) => e === document.activeElement)
console.log(JSON.stringify(r))
await b.close()
