// Batch #251's scripted interactions, with motion on, the same on both sites: for each example pair at 1280x800 in
// light, the trigger's place and the page's scroll before and after opening, the animations and transitions that
// ran while it opened and while Escape closed it, with each one's property, duration and easing, the popup's edge,
// focus on open and after closing, an outside press, and the largest layout shift in each phase.
// Usage: node interact.mjs <playwright index.mjs> <remixcn base URL ending in /> <out json>
import { writeFileSync } from 'node:fs'
import { pairs } from './pairs.mjs'

const [pwPath, remixBase, out] = process.argv.slice(2)
const { chromium } = await import(pwPath)

const locate = (page, side) => {
  if (side.frame) return page.locator('body')
  if (side.index !== undefined) return page.locator('[data-slot=preview]').nth(side.index).locator('.preview').first()
  return page.locator(`[data-docs-example="${side.name}"] [data-docs-canvas]`).first()
}

const describeActive = () => {
  const a = document.activeElement
  if (!a || a === document.body) return null
  return `${a.tagName.toLowerCase()}${a.getAttribute('data-slot') ? `[${a.getAttribute('data-slot')}]` : ''} ${(a.getAttribute('aria-label') || a.textContent || '').trim().replace(/\s+/g, ' ').slice(0, 40)}`
}

// Records every animation that starts, and the layout shifts, from now on.
const record = () => {
  window.__anims = []
  window.__shift = 0
  const seen = new Set()
  const poll = () => {
    for (const a of document.getAnimations()) {
      if (seen.has(a)) continue
      seen.add(a)
      const t = a.effect?.getTiming?.() ?? {}
      const el = a.effect?.target
      window.__anims.push({
        kind: a.constructor.name,
        name: a.transitionProperty ?? a.animationName ?? a.id ?? '',
        target: el ? `${el.tagName?.toLowerCase()}${el.getAttribute?.('data-slot') ? `[${el.getAttribute('data-slot')}]` : ''}` : '',
        duration: t.duration,
        easing: t.easing,
      })
    }
    if (window.__polling) requestAnimationFrame(poll)
  }
  window.__polling = true
  requestAnimationFrame(poll)
  new PerformanceObserver((list) => {
    for (const e of list.getEntries()) window.__shift = Math.max(window.__shift, e.value)
  }).observe({ type: 'layout-shift', buffered: false })
}
const collect = () => {
  window.__polling = false
  return { animations: window.__anims, largestShift: Math.round(window.__shift * 1000) / 1000 }
}
const popupEdge = () => {
  const all = [...document.querySelectorAll('dialog[open], [role=dialog]')].filter((e) => e.getBoundingClientRect().width > 0)
  const e = all.at(-1)
  if (!e) return null
  const r = e.getBoundingClientRect()
  return { left: Math.round(r.left), top: Math.round(r.top), right: Math.round(innerWidth - r.right), bottom: Math.round(innerHeight - r.bottom), width: Math.round(r.width), height: Math.round(r.height) }
}

const b = await chromium.launch()
const results = []
for (const pair of pairs(remixBase)) {
  const entry = { component: pair.component, example: pair.example }
  for (const site of ['shadcn', 'remixcn']) {
    const side = pair[site]
    if (!side) {
      entry[site] = { missing: true }
      continue
    }
    const ctx = await b.newContext({ viewport: { width: 1280, height: 800 }, colorScheme: 'light', reducedMotion: 'no-preference' })
    const page = await ctx.newPage()
    try {
      await page.goto(side.url, { waitUntil: site === 'shadcn' ? 'load' : 'networkidle', timeout: 90000 })
      await page.waitForTimeout(site === 'shadcn' ? 2500 : 500)
      const canvas = locate(page, side)
      await canvas.scrollIntoViewIfNeeded()
      await page.waitForTimeout(300)
      const trigger = pair.sidebar ? canvas.locator('[data-slot=sidebar-trigger]').first() : canvas.locator('button').first()
      const rec = { trigger: (await trigger.textContent())?.trim().slice(0, 40) }
      const before = { box: await trigger.boundingBox(), scroll: await page.evaluate(() => scrollY) }
      await page.evaluate(record)
      await trigger.click()
      await page.waitForTimeout(1200)
      rec.open = { ...(await page.evaluate(collect)), edge: pair.sidebar ? null : await page.evaluate(popupEdge), focus: await page.evaluate(describeActive) }
      const after = { box: await trigger.boundingBox(), scroll: await page.evaluate(() => scrollY) }
      rec.triggerMoved = before.box && after.box ? Math.round(Math.hypot(after.box.x - before.box.x, after.box.y - before.box.y)) : null
      rec.scroll = [before.scroll, after.scroll]
      if (!pair.sidebar) {
        await page.evaluate(record)
        await page.keyboard.press('Escape')
        await page.waitForTimeout(1200)
        rec.escape = { ...(await page.evaluate(collect)), open: !!(await page.evaluate(popupEdge)), focus: await page.evaluate(describeActive) }
        rec.scrollAfterClose = await page.evaluate(() => scrollY)
        // An outside press, in the window's top left corner.
        await trigger.click()
        await page.waitForTimeout(1200)
        await page.mouse.click(4, 4)
        await page.waitForTimeout(1200)
        rec.outsidePress = { open: !!(await page.evaluate(popupEdge)), focus: await page.evaluate(describeActive) }
      } else {
        await page.evaluate(record)
        await trigger.click()
        await page.waitForTimeout(1200)
        rec.reopen = await page.evaluate(collect)
      }
      entry[site] = rec
    } catch (error) {
      entry[site] = { error: String(error).slice(0, 300) }
    }
    await ctx.close()
  }
  console.log(pair.component, pair.example, entry.shadcn.error ?? 'ok', entry.remixcn.error ?? 'ok')
  results.push(entry)
  writeFileSync(out, JSON.stringify({ date: new Date().toISOString(), browser: `chromium ${b.version()}`, remixBase, motion: 'no-preference', viewport: '1280x800 light', results }, null, 1))
}
await b.close()
