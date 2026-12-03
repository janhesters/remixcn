// Batch #251 parity reproducer: Dialog, Drawer, Sheet and Sidebar. PHASE=before maps the deployed site's examples.
// Usage: node compare.mjs <playwright index.mjs> <remixcn base URL ending in /> <out dir> [label]
// For every example pair, in light and dark at 1280x800 and 390x844, in headless Chromium with reduced motion:
// the preview at rest, then the state its first trigger opens (the whole window, since the popup covers it), the
// computed styles and structure of the preview and of the open popup, focus on open, the Tab order inside the popup,
// and whether Escape closes it and gives focus back to its trigger. A sidebar's "open" state is after pressing its
// trigger, which collapses it on a wide window and opens its sheet on a narrow one.
import { mkdirSync, writeFileSync } from 'node:fs'
import { join } from 'node:path'
import { pairs, slug } from './pairs.mjs'

const [pwPath, remixBase, out, label = 'run'] = process.argv.slice(2)
const { chromium } = await import(pwPath)
mkdirSync(join(out, 'shots'), { recursive: true })

const sizes = [
  ['desktop', 1280, 800],
  ['mobile', 390, 844],
]
const themes = (process.env.THEMES ?? 'light,dark').split(',')


// The preview frame on each site, and the example's own canvas inside it.
function locate(page, side) {
  // shadcn's docs show the Sidebar demo as a 1600px frame scaled down on a wide window and as a still image on a
  // narrow one, so the demo itself is compared on its own view page, at the window's size.
  if (side.frame) {
    const body = page.locator('body')
    return { root: body, canvas: body }
  }
  if (side.index !== undefined) {
    const root = page.locator('[data-slot=preview]').nth(side.index)
    return { root, canvas: root.locator('.preview').first() }
  }
  const root = page.locator(`[data-docs-example="${side.name}"] [data-docs-preview]`).first()
  return { root, canvas: page.locator(`[data-docs-example="${side.name}"] [data-docs-canvas]`).first() }
}

export const measure = (rootEl) => {
  const canvas = document.createElement('canvas')
  canvas.width = canvas.height = 1
  const cx = canvas.getContext('2d', { willReadFrequently: true })
  const rgb = (c) => {
    if (!c || c === 'none') return c
    cx.clearRect(0, 0, 1, 1)
    cx.fillStyle = '#000'
    cx.fillStyle = c
    cx.fillRect(0, 0, 1, 1)
    const [r, g, b, a] = cx.getImageData(0, 0, 1, 1).data
    return a === 0 ? 'transparent' : `rgb(${r} ${g} ${b}${a < 255 ? ` / ${(a / 255).toFixed(2)}` : ''})`
  }
  const els = [rootEl, ...rootEl.querySelectorAll('*')].filter((e) => !['SCRIPT', 'STYLE', 'TEMPLATE'].includes(e.tagName))
  const rows = []
  for (const e of els) {
    const cs = getComputedStyle(e)
    if (cs.display === 'none') continue
    const r = e.getBoundingClientRect()
    const attrs = {}
    for (const a of e.attributes) {
      if (a.name.startsWith('aria-') || a.name.startsWith('data-') || ['role', 'dir', 'lang', 'type', 'disabled', 'tabindex', 'open', 'popover', 'inert'].includes(a.name))
        if (!a.name.startsWith('data-docs') && !a.name.startsWith('data-base-ui')) attrs[a.name] = a.value.slice(0, 60)
    }
    rows.push({
      tag: e.tagName.toLowerCase(),
      attrs,
      text: e.children.length === 0 ? e.textContent.trim().slice(0, 40) : undefined,
      box: [Math.round(r.x), Math.round(r.y), Math.round(r.width * 10) / 10, Math.round(r.height * 10) / 10],
      style: {
        radius: cs.borderRadius,
        padding: cs.padding,
        margin: cs.margin,
        fontSize: cs.fontSize,
        fontWeight: cs.fontWeight,
        lineHeight: cs.lineHeight,
        color: rgb(cs.color),
        background: rgb(cs.backgroundColor),
        border: ['Top', 'Right', 'Bottom', 'Left']
          .map((s) => (parseFloat(cs[`border${s}Width`]) > 0 ? `${s.toLowerCase()} ${cs[`border${s}Width`]} ${cs[`border${s}Style`]} ${rgb(cs[`border${s}Color`])}` : null))
          .filter(Boolean)
          .join(', ') || 'none',
        outline: parseFloat(cs.outlineWidth) > 0 && cs.outlineStyle !== 'none' ? `${cs.outlineWidth} ${cs.outlineStyle} ${rgb(cs.outlineColor)}` : 'none',
        shadow: cs.boxShadow,
        gap: cs.gap,
        textAlign: cs.textAlign,
        width: cs.width,
        maxWidth: cs.maxWidth,
        height: cs.height,
        overflowY: cs.overflowY,
        scrollbarWidth: cs.scrollbarWidth,
      },
    })
  }
  return rows
}

const describeActive = () => {
  let a = document.activeElement
  while (a?.shadowRoot?.activeElement) a = a.shadowRoot.activeElement
  if (!a || a === document.body) return null
  return `${a.tagName.toLowerCase()}${a.getAttribute('role') ? `[role=${a.getAttribute('role')}]` : ''}${a.getAttribute('data-slot') ? `[${a.getAttribute('data-slot')}]` : ''} ${(a.getAttribute('aria-label') || a.textContent || a.getAttribute('value') || '').trim().replace(/\s+/g, ' ').slice(0, 40)}`
}

// The topmost open popup: a native open dialog or a visible element with the dialog role.
const popupHandle = (page) =>
  page.evaluateHandle(() => {
    const visible = (e) => {
      const r = e.getBoundingClientRect()
      const cs = getComputedStyle(e)
      return r.width > 0 && r.height > 0 && cs.visibility !== 'hidden' && cs.display !== 'none'
    }
    const all = [...document.querySelectorAll('dialog[open], [role=dialog], [role=alertdialog]')].filter(visible)
    return all.at(-1) ?? null
  })

async function popupInfo(page) {
  const h = await popupHandle(page)
  const el = h.asElement()
  if (!el) return null
  const measured = await el.evaluate(measure)
  const box = await el.boundingBox()
  return { measured: measured.slice(0, 200), box: box && Object.fromEntries(Object.entries(box).map(([k, v]) => [k, Math.round(v)])) }
}

async function tabsInside(page) {
  const seen = []
  for (let i = 0; i < 14; i++) {
    await page.keyboard.press('Tab')
    seen.push(await page.evaluate(describeActive))
  }
  return seen
}

const b = await chromium.launch()
const results = []
const started = new Date().toISOString()
const save = (finished) =>
  writeFileSync(join(out, `${label}.json`), JSON.stringify({ started, finished, browser: `chromium ${b.version()}`, remixBase, phase: process.env.PHASE ?? 'after', only: process.env.ONLY, results }, null, 1))
const list = pairs(remixBase)
for (const pair of list) {
  for (const [size, w, h] of sizes) {
    for (const theme of themes) {
      const entry = { component: pair.component, example: pair.example, size, theme }
      for (const site of ['shadcn', 'remixcn']) {
        const side = pair[site]
        if (!side) {
          entry[site] = { missing: true }
          continue
        }
        const url = side.url
        const ctx = await b.newContext({ viewport: { width: w, height: h }, colorScheme: theme, reducedMotion: 'reduce', deviceScaleFactor: 1 })
        await ctx.addInitScript((t) => {
          try {
            localStorage.setItem('theme', t)
            localStorage.setItem('remixcn-theme', t)
          } catch {}
        }, theme)
        const page = await ctx.newPage()
        let status
        try {
          const res = await page.goto(url, { waitUntil: site === 'shadcn' ? 'load' : 'networkidle', timeout: 90000 })
          if (site === 'shadcn') await page.waitForTimeout(2500)
          status = res?.status()
          await page.evaluate(() => document.fonts.ready)
          const base = `${slug(pair.component)}-${slug(pair.example)}-${size}-${theme}-${site}`
          const rec = { status, url }
          for (let attempt = 1; ; attempt++) {
            try {
              const { root, canvas } = locate(page, side)
              if ((await root.count()) === 0) throw new Error('example not found')
              await page.waitForTimeout(attempt === 1 ? 1500 : 2000)
              await root.scrollIntoViewIfNeeded({ timeout: 5000 })
              await page.waitForTimeout(300)
              await root.screenshot({ path: join(out, 'shots', `${base}-rest.png`), timeout: 15000 })
              rec.rest = `${base}-rest.png`
              rec.measured = size === 'desktop' ? (await canvas.evaluate(measure)).slice(0, 400) : undefined
              // Open with the first trigger, as a pointer would.
              const trigger = pair.sidebar
                ? canvas.getByRole('button', { name: /toggle sidebar/i }).first()
                : canvas.locator('button').first()
              rec.trigger = { text: (await trigger.textContent())?.trim().slice(0, 40), box: await trigger.boundingBox() }
              const scrollBefore = await page.evaluate(() => scrollY)
              await trigger.click({ timeout: 10000 })
              await page.waitForTimeout(900)
              rec.scroll = [scrollBefore, await page.evaluate(() => scrollY)]
              if (pair.sidebar) {
                await root.screenshot({ path: join(out, 'shots', `${base}-open.png`), timeout: 15000 })
                const frameOrPage = canvas.locator('[data-slot=sidebar]').first()
                rec.sidebarState = await frameOrPage.evaluate((e) => ({ state: e.getAttribute('data-state'), collapsible: e.getAttribute('data-collapsible'), mobile: e.getAttribute('data-mobile') })).catch(() => null)
                if (size === 'mobile') {
                  await page.screenshot({ path: join(out, 'shots', `${base}-open-window.png`) })
                  rec.openWindow = `${base}-open-window.png`
                }
              } else {
                await page.screenshot({ path: join(out, 'shots', `${base}-open.png`) })
                rec.focusOnOpen = await page.evaluate(describeActive)
                rec.popup = size === 'desktop' || theme === 'light' ? await popupInfo(page) : undefined
                if (size === 'desktop' && theme === 'light') rec.tabs = await tabsInside(page)
                await page.keyboard.press('Escape')
                await page.waitForTimeout(700)
                rec.afterEscape = { popupOpen: !!(await (await popupHandle(page)).asElement()), focus: await page.evaluate(describeActive) }
              }
              rec.open = `${base}-open.png`
              break
            } catch (error) {
              if (attempt >= 3) throw error
            }
          }
          entry[site] = rec
        } catch (error) {
          entry[site] = { status, url, error: String(error).slice(0, 300) }
        }
        await ctx.close()
      }
      console.log(pair.component, pair.example, size, theme, entry.shadcn.error ?? entry.shadcn.rest ?? 'missing', entry.remixcn.error ?? entry.remixcn.rest)
      results.push(entry)
      save()
    }
  }
}
save(new Date().toISOString())
await b.close()
