// Batch #243 parity reproducer: Calendar, Date Picker and Direction. PHASE=before maps the deployed site's examples.
// Usage: node compare.mjs <playwright index.mjs> <remixcn base URL ending in /> <out dir> [label]
// Captures every example pair in light and dark at 1280x800 and 390x844,
// headless Chromium, reduced motion, and records computed styles, structure
// and the real Tab order of each example.
import { mkdirSync, writeFileSync } from 'node:fs'
import { join } from 'node:path'

const [pwPath, remixBase, out, label = 'run'] = process.argv.slice(2)
const { chromium } = await import(pwPath)
mkdirSync(join(out, 'shots'), { recursive: true })

const sh = 'https://ui.shadcn.com/'
const phase = process.env.PHASE ?? 'after'
const shPrev = (path, index) => ({ url: `${sh}docs/components/base/${path}`, index })
const rx = (path, name) => ({ url: `${remixBase}docs/components/${path}/`, name })
const after = phase === 'after'

export const pairs = [
  { component: 'calendar', example: 'demo (lead)', shadcn: shPrev('calendar', 0), remixcn: rx('calendar', after ? 'CalendarDemo' : 'CalendarBasic') },
  { component: 'calendar', example: 'persian hijri', shadcn: shPrev('calendar', 1), remixcn: null },
  { component: 'calendar', example: 'basic', shadcn: shPrev('calendar', 2), remixcn: rx('calendar', 'CalendarBasic') },
  { component: 'calendar', example: 'range', shadcn: shPrev('calendar', 3), remixcn: rx('calendar', 'CalendarRange') },
  { component: 'calendar', example: 'month and year selector', shadcn: shPrev('calendar', 4), remixcn: rx('calendar', after ? 'CalendarCaption' : 'CalendarSingle') },
  { component: 'calendar', example: 'presets', shadcn: shPrev('calendar', 5), remixcn: rx('calendar', 'CalendarWithPresets') },
  { component: 'calendar', example: 'date and time', shadcn: shPrev('calendar', 6), remixcn: rx('calendar', 'CalendarWithTime') },
  { component: 'calendar', example: 'booked dates', shadcn: shPrev('calendar', 7), remixcn: rx('calendar', 'CalendarBookedDates') },
  { component: 'calendar', example: 'custom cell size', shadcn: shPrev('calendar', 8), remixcn: rx('calendar', 'CalendarCustomDays') },
  { component: 'calendar', example: 'week numbers', shadcn: shPrev('calendar', 9), remixcn: rx('calendar', 'CalendarWeekNumbers') },
  { component: 'calendar', example: 'rtl', shadcn: shPrev('calendar', 10), remixcn: rx('calendar', 'CalendarRtl') },
  ...(after ? [{ component: 'calendar', example: 'single (RemixCN extra)', shadcn: null, remixcn: rx('calendar', 'CalendarSingle') }] : []),
  { component: 'calendar', example: 'multiple (RemixCN extra)', shadcn: null, remixcn: rx('calendar', 'CalendarMultiple') },
  { component: 'calendar', example: 'range multiple months (RemixCN extra)', shadcn: null, remixcn: rx('calendar', 'CalendarRangeMultipleMonths') },
  { component: 'calendar', example: 'in card (RemixCN extra)', shadcn: null, remixcn: rx('calendar', 'CalendarInCard') },
  { component: 'calendar', example: 'in popover (RemixCN extra)', shadcn: null, remixcn: rx('calendar', 'CalendarInPopover') },
  { component: 'date-picker', example: 'demo (lead)', shadcn: shPrev('date-picker', 0), remixcn: rx('date-picker', 'DatePickerDemo') },
  { component: 'date-picker', example: 'basic', shadcn: shPrev('date-picker', 1), remixcn: rx('date-picker', 'DatePickerBasic') },
  { component: 'date-picker', example: 'range', shadcn: shPrev('date-picker', 2), remixcn: rx('date-picker', 'DatePickerRange') },
  { component: 'date-picker', example: 'date of birth', shadcn: shPrev('date-picker', 3), remixcn: rx('date-picker', 'DatePickerDateOfBirth') },
  { component: 'date-picker', example: 'input', shadcn: shPrev('date-picker', 4), remixcn: rx('date-picker', 'DatePickerInput') },
  { component: 'date-picker', example: 'time', shadcn: shPrev('date-picker', 5), remixcn: rx('date-picker', 'DatePickerTime') },
  { component: 'date-picker', example: 'natural language', shadcn: shPrev('date-picker', 6), remixcn: process.env.NATURAL ? rx('date-picker', 'DatePickerNaturalLanguage') : null },
  { component: 'date-picker', example: 'rtl', shadcn: shPrev('date-picker', 7), remixcn: rx('date-picker', 'DatePickerRtl') },
  { component: 'direction', example: 'demo (lead)', shadcn: shPrev('direction', 0), remixcn: after ? rx('direction', 'DirectionDemo') : null },
  { component: 'direction', example: 'nested (RemixCN extra)', shadcn: null, remixcn: rx('direction', 'DirectionNested') },
  { component: 'direction', example: 'switch (RemixCN extra)', shadcn: null, remixcn: rx('direction', 'DirectionSwitch') },
].filter((pair) => !process.env.ONLY || pair.component === process.env.ONLY)

const sizes = [
  ['desktop', 1280, 800],
  ['mobile', 390, 844],
]
const themes = ['light', 'dark']

function slug(s) {
  return s.replace(/\(.*?\)/g, '').trim().replace(/[^a-z0-9]+/gi, '-').toLowerCase()
}

// The example itself, without the docs' preview frame, its notes and controls.
async function canvas(page, side) {
  if (side.view) return page.locator('body > div.bg-background').first()
  if (side.index !== undefined) return page.locator('[data-slot=preview]').nth(side.index).locator('.preview').first()
  return page.locator(`[data-docs-example="${side.name}"] [data-docs-canvas]`).first()
}

async function root(page, side) {
  if (side.view) return page.locator('body > div.bg-background').first()
  if (side.index !== undefined) return page.locator('[data-slot=preview]').nth(side.index)
  return page.locator(`[data-docs-example="${side.name}"] [data-docs-preview]`).first()
}

// Measures the example: each element's tag, role, ARIA, data-slot and state,
// and its computed box, type, colors, borders and shadow, in sRGB.
const measure = (rootEl) => {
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
      if (a.name.startsWith('aria-') || a.name.startsWith('data-') || ['role', 'scope', 'colspan', 'dir', 'lang', 'type', 'disabled', 'tabindex'].includes(a.name))
        if (!a.name.startsWith('data-docs')) attrs[a.name] = a.value.slice(0, 60)
    }
    rows.push({
      tag: e.tagName.toLowerCase(),
      attrs,
      text: e.children.length === 0 ? e.textContent.trim().slice(0, 40) : undefined,
      box: [Math.round(r.width * 10) / 10, Math.round(r.height * 10) / 10],
      style: {
        radius: cs.borderRadius,
        padding: cs.padding,
        margin: cs.margin,
        fontSize: cs.fontSize,
        fontWeight: cs.fontWeight,
        fontStyle: cs.fontStyle,
        lineHeight: cs.lineHeight,
        letterSpacing: cs.letterSpacing,
        color: rgb(cs.color),
        background: rgb(cs.backgroundColor),
        border: ['Top', 'Right', 'Bottom', 'Left']
          .map((side) => (parseFloat(cs[`border${side}Width`]) > 0 ? `${side.toLowerCase()} ${cs[`border${side}Width`]} ${cs[`border${side}Style`]} ${rgb(cs[`border${side}Color`])}` : null))
          .filter(Boolean)
          .join(', ') || 'none',
        shadow: cs.boxShadow,
        gap: cs.gap,
        textAlign: cs.textAlign,
        whiteSpace: cs.whiteSpace,
        verticalAlign: cs.verticalAlign,
      },
    })
  }
  return rows
}

async function tabOrder(page, loc) {
  return loc.evaluate(async (el) => {
    el.setAttribute('tabindex', '-1')
    el.focus()
    return true
  }).then(async () => {
    const seen = []
    for (let i = 0; i < 40; i++) {
      await page.keyboard.press('Tab')
      const info = await loc.evaluate((el) => {
        const a = document.activeElement
        if (!a || !el.contains(a) || a === el) return null
        return `${a.tagName.toLowerCase()}${a.getAttribute('role') ? `[role=${a.getAttribute('role')}]` : ''} ${(a.getAttribute('aria-label') || a.textContent || a.getAttribute('placeholder') || '').trim().slice(0, 40)}`
      })
      if (!info) break
      seen.push(info)
    }
    await loc.evaluate((el) => el.removeAttribute('tabindex'))
    return seen
  })
}

const b = await chromium.launch()
const results = []

const started = new Date().toISOString()
for (const pair of pairs) {
  for (const [size, w, h] of sizes) {
    for (const theme of themes) {
      const entry = { component: pair.component, example: pair.example, size, theme }
      for (const site of ['shadcn', 'remixcn']) {
        const side = pair[site]
        if (!side) {
          entry[site] = { missing: true }
          continue
        }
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
          const res = await page.goto(side.url, { waitUntil: 'networkidle', timeout: 60000 })
          status = res?.status()
          await page.evaluate(() => document.fonts.ready)
          const file = `${slug(pair.component)}-${slug(pair.example)}-${size}-${theme}-${site}.png`
          let measured, tabs
          // shadcn's previews mount again after load, so a detached element gets a fresh locator and another try.
          for (let attempt = 1; ; attempt++) {
            try {
              const loc = await root(page, side)
              if ((await loc.count()) === 0) throw new Error('example not found')
              await page.waitForTimeout(attempt === 1 ? 1200 : 1500)
              await loc.scrollIntoViewIfNeeded({ timeout: 5000 })
              await page.waitForTimeout(300)
              await loc.screenshot({ path: join(out, 'shots', file), timeout: 10000 })
              const inner = await canvas(page, side)
              measured = size === 'desktop' ? await inner.evaluate(measure) : undefined
              tabs = size === 'desktop' && theme === 'light' ? await tabOrder(page, inner) : undefined
              break
            } catch (error) {
              if (attempt >= 4) throw error
            }
          }
          const meta = await page.evaluate(() => ({
            url: location.href,
            fontFamily: getComputedStyle(document.body).fontFamily.slice(0, 80),
            dark: document.documentElement.classList.contains('dark') || document.documentElement.dataset.theme === 'dark',
          }))
          entry[site] = { status, file, ...meta, measured, tabs }
        } catch (error) {
          entry[site] = { status, url: side.url, error: String(error).slice(0, 200) }
        }
        await ctx.close()
      }
      console.log(pair.component, pair.example, size, theme, entry.shadcn.error ?? entry.shadcn.file ?? 'missing', entry.remixcn.error ?? entry.remixcn.file)
      results.push(entry)
    }
  }
}
writeFileSync(
  join(out, `${label}.json`),
  JSON.stringify({ started, finished: new Date().toISOString(), browser: `chromium ${b.version()}`, remixBase, results }, null, 1),
)
await b.close()
