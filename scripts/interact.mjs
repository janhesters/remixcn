// Batch #245 parity: the same scripted interactions on both sites, light, headless Chromium, desktop 1280x800,
// and also mobile 390x844 for the responsive carousels. Each changed state is captured on both sites.
// Motion stays on (no reduced motion), so smooth scrolling and autoplay run as a visitor sees them.
// Usage: node interact.mjs <playwright index.mjs> <remixcn base URL ending in /> <out json> <states dir>
import { mkdirSync, writeFileSync } from 'node:fs'
import { join } from 'node:path'

const [pwPath, remixBase, outFile, statesDir] = process.argv.slice(2)
mkdirSync(statesDir, { recursive: true })
const sizes = { desktop: [1280, 800], mobile: [390, 844] }
const slug = (s) => s.replace(/[^a-z0-9]+/gi, '-').toLowerCase()
const { chromium } = await import(pwPath)
const sh = 'https://ui.shadcn.com/docs/components/base/'
const shadcn = (page, index) => [`${sh}${page}`, (p) => p.locator('[data-slot=preview]').nth(index)]
const remixcn = (page, name) => [`${remixBase}docs/components/${page}/`, (p) => p.locator(`[data-docs-example="${name}"] [data-docs-preview]`), name]
// The published lead of RemixCN's Resizable page: ResizableHorizontal before #245, ResizableNested after it.
const resizableLead = process.env.RESIZABLE_LEAD
if (!resizableLead) throw new Error('Set RESIZABLE_LEAD to the RemixCN Resizable lead of the build under test')

const cases = [
  ['carousel lead', 'carousel', shadcn('carousel', 0), remixcn('carousel', 'CarouselBasic')],
  ['carousel size', 'carousel', shadcn('carousel', 1), remixcn('carousel', 'CarouselSizes'), ['desktop', 'mobile']],
  ['carousel spacing', 'carousel', shadcn('carousel', 2), remixcn('carousel', 'CarouselSpacing'), ['desktop', 'mobile']],
  ['carousel orientation', 'carouselColumn', shadcn('carousel', 3), remixcn('carousel', 'CarouselVertical')],
  ['carousel api', 'carouselApi', shadcn('carousel', 4), remixcn('carousel', 'CarouselWithApi')],
  ['carousel plugin', 'autoplay', shadcn('carousel', 5), remixcn('carousel', 'CarouselAutoplay')],
  ['carousel rtl', 'carousel', shadcn('carousel', 6), remixcn('carousel', 'CarouselRightToLeft')],
  ['resizable lead', 'resizable', shadcn('resizable', 0), remixcn('resizable', resizableLead)],
  // Before #245, the nested demo wasn't the lead; it is compared on its own too.
  ...(resizableLead === 'ResizableNested' ? [] : [['resizable nested (not the lead)', 'resizable', shadcn('resizable', 0), remixcn('resizable', 'ResizableNested')]]),
  ['resizable vertical', 'resizable', shadcn('resizable', 1), remixcn('resizable', 'ResizableVertical')],
  ['resizable handle', 'resizable', shadcn('resizable', 2), remixcn('resizable', 'ResizableWithHandle')],
  ['resizable rtl', 'resizable', shadcn('resizable', 3), remixcn('resizable', 'ResizableRightToLeft')],
  ['scroll-area lead', 'scrollArea', shadcn('scroll-area', 0), remixcn('scroll-area', 'ScrollAreaVertical')],
  ['scroll-area horizontal', 'scrollArea', shadcn('scroll-area', 1), remixcn('scroll-area', 'ScrollAreaHorizontal')],
  ['scroll-area rtl', 'scrollArea', shadcn('scroll-area', 2), remixcn('scroll-area', 'ScrollAreaRightToLeft')],
]

const active = (p) =>
  p.evaluate(() => {
    const a = document.activeElement
    if (!a || a === document.body) return 'body'
    return `${a.tagName.toLowerCase()}${a.getAttribute('data-slot') ? `[${a.getAttribute('data-slot')}]` : ''} ${(a.getAttribute('aria-label') || a.textContent || '').trim().slice(0, 30)}`
  })
const box = async (loc) => {
  const b = await loc.boundingBox()
  return b && { x: Math.round(b.x), y: Math.round(b.y), w: Math.round(b.width), h: Math.round(b.height) }
}
const style = (loc, props) => loc.evaluate((e, props) => Object.fromEntries(props.map((k) => [k, getComputedStyle(e)[k]])), props)
const settle = (p, ms = 900) => p.waitForTimeout(ms)

// The slide whose center is nearest the viewport's center, and the viewport's scroll offsets.
const carouselState = (r) =>
  r.evaluate((root) => {
    const viewport = root.querySelector('[data-slot=carousel-content]')
    const scroller = [viewport, ...viewport.querySelectorAll('*')].find((e) => e.scrollWidth > e.clientWidth + 1 || e.scrollHeight > e.clientHeight + 1) ?? viewport
    const v = viewport.getBoundingClientRect()
    const items = [...root.querySelectorAll('[data-slot=carousel-item]')]
    const visible = items
      .filter((i) => {
        const b = i.getBoundingClientRect()
        return b.right > v.left + 2 && b.left < v.right - 2 && b.bottom > v.top + 2 && b.top < v.bottom - 2
      })
      .map((i) => i.textContent.trim())
    const track = viewport.firstElementChild
    return {
      visible,
      scrollLeft: Math.round(scroller.scrollLeft),
      scrollTop: Math.round(scroller.scrollTop),
      trackTransform: getComputedStyle(track).transform,
      previousDisabled: root.querySelector('[data-slot=carousel-previous]')?.matches(':disabled, [aria-disabled=true]'),
      nextDisabled: root.querySelector('[data-slot=carousel-next]')?.matches(':disabled, [aria-disabled=true]'),
    }
  })

const run = {
  async carousel(p, r, shot) {
    const out = {}
    const prev = r.locator('[data-slot=carousel-previous]')
    const next = r.locator('[data-slot=carousel-next]')
    out.start = await carouselState(r)
    await shot('start')
    out.buttons = { previous: await box(prev), next: await box(next), nextStyle: await style(next, ['borderRadius', 'backgroundColor', 'boxShadow', 'width', 'height']) }
    await next.hover()
    await settle(p, 300)
    out.nextHover = await style(next, ['backgroundColor', 'cursor'])
    await next.click()
    await settle(p)
    out.afterNextClick = { ...(await carouselState(r)), focus: await active(p) }
    await shot('after-next-click')
    await p.keyboard.press('ArrowRight')
    await settle(p)
    out.afterArrowRight = { ...(await carouselState(r)), focus: await active(p) }
    await shot('after-arrow-right')
    await p.keyboard.press('ArrowLeft')
    await settle(p)
    out.afterArrowLeft = await carouselState(r)
    await shot('after-arrow-left')
    for (let i = 0; i < 6; i++) {
      if (await next.evaluate((e) => e.matches(':disabled, [aria-disabled=true]'))) break
      await next.click({ force: true })
      await settle(p, 700)
    }
    out.atEnd = { ...(await carouselState(r)), focus: await active(p) }
    await shot('at-end')
    await p.keyboard.press('Tab')
    out.tabFromEnd = await active(p)
    return out
  },
  async carouselColumn(p, r, shot) {
    const out = { start: await carouselState(r) }
    await shot('start')
    const next = r.locator('[data-slot=carousel-next]')
    out.buttons = { previous: await box(r.locator('[data-slot=carousel-previous]')), next: await box(next) }
    await next.click()
    await settle(p)
    out.afterNextClick = await carouselState(r)
    await shot('after-next-click')
    await p.keyboard.press('ArrowDown')
    await settle(p)
    out.afterArrowDown = await carouselState(r)
    await shot('after-arrow-down')
    await p.keyboard.press('ArrowRight')
    await settle(p)
    out.afterArrowRight = await carouselState(r)
    await shot('after-arrow-right')
    return out
  },
  async carouselApi(p, r, shot) {
    const count = async () => (await r.innerText()).match(/Slide \d+ of \d+/)?.[0]
    const out = { start: await count() }
    await r.locator('[data-slot=carousel-next]').click()
    await settle(p)
    out.afterNext = await count()
    await r.locator('[data-slot=carousel-next]').click()
    await settle(p)
    out.afterNextTwice = await count()
    await shot('after-next-twice')
    out.extraButtons = await r.locator('button').evaluateAll((all) => all.filter((b) => !b.dataset.slot?.startsWith('carousel-')).map((b) => b.getAttribute('aria-label') || b.textContent.trim()))
    return out
  },
  async autoplay(p, r, shot) {
    const out = { start: (await carouselState(r)).visible }
    await p.mouse.move(5, 5)
    await p.waitForTimeout(4500)
    out.after4500msUnhovered = (await carouselState(r)).visible
    await shot('after-4500ms-unhovered')
    await r.locator('[data-slot=carousel-content]').hover()
    const hovered = (await carouselState(r)).visible
    await p.waitForTimeout(4500)
    out.hoverHolds = { at: hovered, after4500ms: (await carouselState(r)).visible }
    await shot('hovered-4500ms')
    await p.mouse.move(5, 5)
    await p.waitForTimeout(4500)
    out.afterLeaving4500ms = (await carouselState(r)).visible
    await shot('after-leaving-4500ms')
    out.controls = await r.locator('button').evaluateAll((all) => all.map((b) => b.getAttribute('aria-label') || b.textContent.trim()))
    return out
  },
  async resizable(p, r, shot) {
    const handles = r.locator('[data-slot=resizable-handle]')
    const panels = r.locator('[data-slot=resizable-panel]')
    const sizes = () => panels.evaluateAll((all) => all.map((e) => { const b = e.getBoundingClientRect(); return [Math.round(b.width), Math.round(b.height)] }))
    const out = {
      handles: await handles.evaluateAll((all) =>
        all.map((h) => Object.fromEntries(['role', 'tabindex', 'aria-orientation', 'aria-valuenow', 'aria-valuemin', 'aria-valuemax', 'aria-controls', 'aria-label', 'data-separator'].map((k) => [k, h.getAttribute(k)]))),
      ),
      grip: await r.locator('[data-slot=resizable-handle] > *').first().evaluate((e) => { const b = e.getBoundingClientRect(); const cs = getComputedStyle(e); return { w: b.width, h: b.height, background: cs.backgroundColor, border: cs.border, radius: cs.borderRadius } }).catch(() => null),
      line: await style(handles.first(), ['width', 'height', 'backgroundColor', 'borderInlineStartColor', 'borderTopColor', 'cursor']),
      start: await sizes(),
    }
    await shot('start')
    const groupVertical = (g) => g.evaluate((g) => g.getAttribute('aria-orientation') === 'vertical' || g.dataset.orientation === 'vertical' || getComputedStyle(g).flexDirection === 'column')
    const count = await handles.count()
    out.perHandle = []
    for (let i = 0; i < count; i++) {
      const h = handles.nth(i)
      const each = { index: i, orientation: await h.getAttribute('aria-orientation') }
      const vertical = each.orientation === 'horizontal' || (count === 1 && (await groupVertical(r.locator('[data-slot=resizable-panel-group]').first())))
      const [grow, shrink] = vertical ? ['ArrowDown', 'ArrowUp'] : ['ArrowRight', 'ArrowLeft']
      await h.focus()
      if (i === 0) out.focusRing = await style(h, ['outlineStyle', 'outlineWidth', 'outlineColor', 'boxShadow'])
      await p.keyboard.press(grow)
      await settle(p, 200)
      each[`after${grow}`] = { valuenow: await h.getAttribute('aria-valuenow'), sizes: await sizes() }
      await shot(`handle-${i + 1}-after-${grow.toLowerCase()}`)
      await p.keyboard.press(shrink)
      await p.keyboard.press(shrink)
      await settle(p, 200)
      each[`after${shrink}Twice`] = { valuenow: await h.getAttribute('aria-valuenow'), sizes: await sizes() }
      await shot(`handle-${i + 1}-after-${shrink.toLowerCase()}-twice`)
      await p.keyboard.press('Home')
      await settle(p, 200)
      each.afterHome = { valuenow: await h.getAttribute('aria-valuenow'), sizes: await sizes() }
      await shot(`handle-${i + 1}-after-home`)
      await p.keyboard.press('End')
      await settle(p, 200)
      each.afterEnd = { valuenow: await h.getAttribute('aria-valuenow'), sizes: await sizes() }
      await shot(`handle-${i + 1}-after-end`)
      await p.keyboard.press('Enter')
      await settle(p, 200)
      each.afterEnter = { valuenow: await h.getAttribute('aria-valuenow'), sizes: await sizes() }
      await p.keyboard.press('Tab')
      each.tabFromHandle = await active(p)
      await p.reload({ waitUntil: 'networkidle' })
      await settle(p)
      const h2 = handles.nth(i)
      await h2.scrollIntoViewIfNeeded()
      const b = await h2.boundingBox()
      await p.mouse.move(b.x + b.width / 2, b.y + b.height / 2)
      each.hoverCursor = await style(h2, ['cursor'])
      await p.mouse.down()
      await p.mouse.move(b.x + b.width / 2 + (vertical ? 0 : 40), b.y + b.height / 2 + (vertical ? 40 : 0), { steps: 4 })
      await p.mouse.up()
      await settle(p, 200)
      each.afterDrag40px = { valuenow: await h2.getAttribute('aria-valuenow'), sizes: await sizes() }
      await shot(`handle-${i + 1}-after-drag-40px`)
      await p.reload({ waitUntil: 'networkidle' })
      await settle(p)
      await r.scrollIntoViewIfNeeded()
      out.perHandle.push(each)
    }
    return out
  },
  async scrollArea(p, r, shot) {
    const viewport = r.locator('[data-slot=scroll-area-viewport]').first()
    const bars = r.locator('[data-slot=scroll-area-scrollbar]')
    const state = () => viewport.evaluate((v) => ({ scrollTop: Math.round(v.scrollTop), scrollLeft: Math.round(v.scrollLeft), tabindex: v.getAttribute('tabindex'), role: v.getAttribute('role'), label: v.getAttribute('aria-label') }))
    const barInfo = () =>
      bars.evaluateAll((all) =>
        all.map((b) => {
          const r = b.getBoundingClientRect()
          const t = b.querySelector('[data-slot=scroll-area-thumb]')
          const tr = t?.getBoundingClientRect()
          const root = b.closest('[data-slot=scroll-area]').getBoundingClientRect()
          return { orientation: b.getAttribute('data-orientation'), visible: getComputedStyle(b).display !== 'none' && r.width > 0, box: [Math.round(r.x - root.x), Math.round(r.y - root.y), Math.round(r.width), Math.round(r.height)], thumb: tr && [Math.round(tr.x - root.x), Math.round(tr.y - root.y), Math.round(tr.width), Math.round(tr.height)], thumbColor: t && getComputedStyle(t).backgroundColor, thumbRadius: t && getComputedStyle(t).borderRadius }
        }),
      )
    const out = { start: await state(), bars: await barInfo(), nativeScrollbar: await viewport.evaluate((v) => getComputedStyle(v).scrollbarWidth) }
    await viewport.scrollIntoViewIfNeeded()
    const c = await viewport.boundingBox()
    await p.mouse.move(c.x + c.width / 2, c.y + c.height / 2)
    const horizontal = out.bars.some((b) => b.orientation === 'horizontal' && b.visible) && !out.bars.some((b) => b.orientation === 'vertical' && b.visible)
    await p.mouse.wheel(horizontal ? 200 : 0, horizontal ? 0 : 200)
    await settle(p, 600)
    out.afterWheel200 = { ...(await state()), bars: await barInfo() }
    await shot('after-wheel-200')
    await viewport.focus()
    out.focusRing = await style(viewport, ['outlineStyle', 'outlineWidth', 'outlineColor', 'boxShadow'])
    out.focus = await active(p)
    await p.keyboard.press(horizontal ? 'ArrowRight' : 'PageDown')
    await settle(p, 600)
    out[`after${horizontal ? 'ArrowRight' : 'PageDown'}`] = await state()
    await p.keyboard.press('End')
    await settle(p, 600)
    out.afterEnd = await state()
    await shot('after-end')
    return out
  },
}

const notCompared = [
  { case: 'carousel loop, carousel invoices', reason: 'RemixCN only: shadcn has no looping carousel or slides with links and fields on its page.' },
  { case: 'resizable ResizableHorizontal, ResizableControlled, ResizableCollapsible', reason: "RemixCN only: from shadcn's resizable-example.tsx, not on its docs page." },
  { case: 'scroll-area both axes', reason: 'RemixCN only: shadcn has no table that scrolls both ways on its page.' },
  { case: 'carousel plugin stop button', reason: 'shadcn has no control that stops the rotation; RemixCN adds one for WCAG 2.2.2.' },
  { case: 'carousel touch and mouse drag', reason: 'Not scripted here: Embla drags with its own pointer handling and RemixCN scrolls natively, so a synthetic drag measures the test, not the page. test/carousel.test.e2e.ts drives RemixCN\'s drag and touch.' },
  { case: 'scroll-area horizontal captions and scrollbar on screen', reason: "shadcn's docs preview is shorter than its demo and clips them; offsets and scrollbar boxes are measured inside the scroll area instead." },
]

const b = await chromium.launch()
const results = { started: new Date().toISOString(), browser: `chromium ${b.version()}`, remixBase, resizableLead, notCompared, cases: [] }
for (const [label, kind, shadcnSide, remixcnSide, sizeNames = ['desktop']] of cases) {
  for (const size of sizeNames) {
    const entry = { label, kind, size, remixcnExample: remixcnSide[2], states: {} }
    for (const [site, [url, root]] of [['shadcn', shadcnSide], ['remixcn', remixcnSide]]) {
      const [width, height] = sizes[size]
      const ctx = await b.newContext({ viewport: { width, height }, colorScheme: 'light' })
      const p = await ctx.newPage()
      try {
        await p.goto(url, { waitUntil: 'networkidle', timeout: 90000 })
        await p.evaluate(() => document.fonts.ready)
        await settle(p)
        const r = root(p)
        await r.scrollIntoViewIfNeeded()
        const shot = async (step) => {
          const file = `${slug(label)}-${size}-${step}-${site}.png`
          await r.screenshot({ path: join(statesDir, file), animations: 'allow' })
          ;(entry.states[step] ??= {})[site] = file
        }
        entry[site] = { url, ...(await run[kind](p, r, shot)) }
      } catch (error) {
        entry[site] = { url, error: String(error).slice(0, 300) }
      }
      await ctx.close()
    }
    console.log(label, size, entry.shadcn.error ?? 'ok', entry.remixcn.error ?? 'ok')
    results.cases.push(entry)
  }
}
results.finished = new Date().toISOString()
writeFileSync(outFile, JSON.stringify(results, null, 1))
await b.close()
