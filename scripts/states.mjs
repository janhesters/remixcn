// Batch #243 parity: the states a plain screenshot doesn't show, on both sites.
// Usage: node states.mjs <playwright index.mjs> <remixcn base URL ending in /> <out dir>
// Each state runs the same steps on shadcn's preview and RemixCN's, in light and dark at
// 1280x800 and 390x844, then screenshots the preview with any popup it opened, and records
// focus, the trigger, the popup's box, the picked days and any status text. Writes
// <out dir>/states.json in compare.mjs's format, so compose.mjs lays out the pairs.
import { mkdirSync, writeFileSync } from 'node:fs'
import { join } from 'node:path'

const [pwPath, remixBase, out] = process.argv.slice(2)
const { chromium } = await import(pwPath)
mkdirSync(join(out, 'shots'), { recursive: true })

const sh = 'https://ui.shadcn.com/docs/components/base/'
const shAt = (path, index) => ({ url: `${sh}${path}`, root: (p) => p.locator('[data-slot=preview]').nth(index) })
const rxAt = (path, name) => ({
  url: `${remixBase}docs/components/${path}/`,
  root: (p) => p.locator(`[data-docs-example="${name}"] [data-docs-preview]`).first(),
})
const password = 'synthetic-password-243'

const days = (r) => r.locator('[role=gridcell] button, td button')
const popup = (p) =>
  p.locator('[data-slot=popover-content]:popover-open, [data-slot=popover-content][data-open], [data-slot=popover-content]:visible').first()
const picked = (r) =>
  r
    .locator('[role=gridcell][aria-selected=true] button, td[aria-selected=true] button, button[data-selected-single=true]')
    .allTextContents()
const active = (p) =>
  p.evaluate(() => {
    const a = document.activeElement
    if (!a || a === document.body) return null
    return `${a.tagName.toLowerCase()} ${(a.getAttribute('aria-label') || a.textContent || a.value || '').trim().replace(/\s+/g, ' ').slice(0, 60)}`
  })
const box = async (loc) => {
  const b = (await loc.count()) ? await loc.boundingBox() : null
  return b && { x: Math.round(b.x), y: Math.round(b.y), w: Math.round(b.width), h: Math.round(b.height) }
}
const settle = (p) => p.waitForTimeout(500)
const pick = async (p, scope, index) => {
  await days(scope).nth(index).click()
  await settle(p)
}
const openTrigger = async (p, r) => {
  await r.locator('button').first().click()
  await settle(p)
}
const triggerState = async (p, r) => {
  const t = r.locator('button').first()
  return { trigger: (await t.textContent()).trim(), expanded: await t.getAttribute('aria-expanded') }
}

// Each state: the steps to run, then what to record. Day indexes count from the first day the grid draws,
// so 11 is the 10th when the month starts on a Tuesday, as December 2026 does on both sites.
const states = [
  { component: 'calendar', example: 'demo: a day picked', shadcn: shAt('calendar', 0), remixcn: rxAt('calendar', 'CalendarDemo'), run: async (p, r) => (await pick(p, r, 11), { picked: await picked(r) }) },
  {
    component: 'calendar',
    example: 'demo: keyboard focus',
    shadcn: shAt('calendar', 0),
    remixcn: rxAt('calendar', 'CalendarDemo'),
    run: async (p, r) => {
      await r.evaluate((e) => (e.setAttribute('tabindex', '-1'), e.focus()))
      const stops = []
      for (let i = 0; i < 6; i++) {
        await p.keyboard.press('Tab')
        const a = await active(p)
        stops.push(a)
        if (a && /\d/.test(a) && !/month|Month|Go to/.test(a)) break
      }
      return { stops, focus: await active(p) }
    },
  },
  {
    component: 'calendar',
    example: 'range: two clicks',
    shadcn: shAt('calendar', 3),
    remixcn: rxAt('calendar', 'CalendarRange'),
    run: async (p, r) => {
      await pick(p, r, 3)
      const first = (await picked(r)).length
      await pick(p, r, 9)
      return { pickedAfterFirst: first, pickedAfterSecond: (await picked(r)).length }
    },
  },
  {
    component: 'calendar',
    example: 'month and year selector: January picked',
    shadcn: shAt('calendar', 4),
    remixcn: rxAt('calendar', 'CalendarCaption'),
    run: async (p, r) => {
      await r.locator('select').first().selectOption({ index: 0 })
      await settle(p)
      return { month: await r.locator('select').first().evaluate((s) => s.options[s.selectedIndex].text), firstDay: await days(r).first().textContent() }
    },
  },
  {
    component: 'calendar',
    example: 'presets: in 2 weeks',
    shadcn: shAt('calendar', 5),
    remixcn: rxAt('calendar', 'CalendarWithPresets'),
    run: async (p, r) => {
      await r.getByRole('button', { name: 'In 2 weeks', exact: true }).click()
      await settle(p)
      return { picked: await picked(r) }
    },
  },
  { component: 'calendar', example: 'date and time: a day picked', shadcn: shAt('calendar', 6), remixcn: rxAt('calendar', 'CalendarWithTime'), run: async (p, r) => (await pick(p, r, 16), { picked: await picked(r) }) },
  { component: 'calendar', example: 'custom days: a day picked', shadcn: shAt('calendar', 8), remixcn: rxAt('calendar', 'CalendarCustomDays'), run: async (p, r) => (await pick(p, r, 11), { picked: await picked(r) }) },
  { component: 'calendar', example: 'week numbers: a day picked', shadcn: shAt('calendar', 9), remixcn: rxAt('calendar', 'CalendarWeekNumbers'), run: async (p, r) => (await pick(p, r, 11), { picked: await picked(r) }) },
  { component: 'calendar', example: 'rtl: a day picked', shadcn: shAt('calendar', 10), remixcn: rxAt('calendar', 'CalendarRtl'), run: async (p, r) => (await pick(p, r, 11), { picked: await picked(r) }) },
  ...[
    ['demo', 0, 'DatePickerDemo'],
    ['basic', 1, 'DatePickerBasic'],
    ['range', 2, 'DatePickerRange'],
    ['date of birth', 3, 'DatePickerDateOfBirth'],
    ['time', 5, 'DatePickerTime'],
    ['rtl', 7, 'DatePickerRtl'],
  ].flatMap(([label, index, name]) => [
    {
      component: 'date-picker',
      example: `${label}: open`,
      shadcn: shAt('date-picker', index),
      remixcn: rxAt('date-picker', name),
      run: async (p, r) => (await openTrigger(p, r), { ...(await triggerState(p, r)), focus: await active(p), popup: await box(popup(p)) }),
    },
    {
      component: 'date-picker',
      example: `${label}: ${label === 'range' ? 'two days picked' : 'a day picked'}`,
      shadcn: shAt('date-picker', index),
      remixcn: rxAt('date-picker', name),
      run: async (p, r) => {
        await openTrigger(p, r)
        await pick(p, popup(p), 11)
        if (label === 'range') await pick(p, popup(p), 15)
        return { ...(await triggerState(p, r)), focus: await active(p), popupOpen: (await popup(p).count()) > 0 }
      },
    },
  ]),
  {
    component: 'date-picker',
    example: 'input: arrow down',
    shadcn: shAt('date-picker', 4),
    remixcn: rxAt('date-picker', 'DatePickerInput'),
    run: async (p, r) => {
      await r.locator('input').first().focus()
      await p.keyboard.press('ArrowDown')
      await settle(p)
      return { focus: await active(p), popup: await box(popup(p)) }
    },
  },
  {
    component: 'direction',
    example: 'demo: signed in',
    shadcn: shAt('direction', 0),
    remixcn: rxAt('direction', 'DirectionDemo'),
    run: async (p, r) => {
      const requests = []
      p.on('request', (request) => requests.push(`${request.url()} ${request.postData() ?? ''}`))
      const before = p.url()
      await r.locator('input[type=email]').fill('reader@example.com')
      await r.locator('input[type=password]').fill(password)
      await r.getByRole('button', { name: 'تسجيل الدخول', exact: true }).click()
      await p.waitForTimeout(800)
      return {
        statuses: await p.locator('[role=status]').evaluateAll((els) => els.map((e) => e.textContent.trim()).filter(Boolean)),
        passwordInPageText: (await p.evaluate(() => document.body.innerText)).includes(password),
        requestsWithPassword: requests.filter((r) => r.includes(password)).length,
        urlChanged: p.url() !== before,
      }
    },
  },
]

const sizes = [
  ['desktop', 1280, 800],
  ['mobile', 390, 844],
]
const slug = (s) => s.replace(/[^a-z0-9]+/gi, '-').replace(/^-|-$/g, '').toLowerCase()

const b = await chromium.launch()
const started = new Date().toISOString()
const results = []
for (const state of states.filter((s) => !process.env.ONLY || `${s.component} ${s.example}`.includes(process.env.ONLY))) {
  for (const [size, w, h] of sizes.filter(([size]) => !process.env.SIZE || size === process.env.SIZE)) {
    for (const theme of ['light', 'dark'].filter((t) => !process.env.THEME || t === process.env.THEME)) {
      const entry = { component: state.component, example: state.example, size, theme }
      for (const site of ['shadcn', 'remixcn']) {
        const side = state[site]
        for (let attempt = 1; attempt <= 3; attempt++) {
          const ctx = await b.newContext({ viewport: { width: w, height: h }, colorScheme: theme, reducedMotion: 'reduce', deviceScaleFactor: 1 })
          await ctx.addInitScript((t) => {
            try {
              localStorage.setItem('theme', t)
              localStorage.setItem('remixcn-theme', t)
            } catch {}
          }, theme)
          const p = await ctx.newPage()
          try {
            await p.goto(side.url, { waitUntil: 'networkidle', timeout: 60000 })
            await p.evaluate(() => document.fonts.ready)
            // shadcn's previews mount again once scrolled into view: scroll, let them settle, then take a fresh locator.
            await side.root(p).evaluate((e) => e.scrollIntoView({ block: 'start' }), undefined, { timeout: 10000 })
            await p.waitForTimeout(1500)
            await side.root(p).evaluate((e) => window.scrollBy(0, e.getBoundingClientRect().top - 72))
            await p.waitForTimeout(300)
            const r = side.root(p)
            const recorded = await state.run(p, r)
            const parts = [await box(r), await box(popup(p))].filter(Boolean)
            const x = Math.max(0, Math.min(...parts.map((b) => b.x)) - 8)
            const y = Math.max(0, Math.min(...parts.map((b) => b.y)) - 8)
            const right = Math.min(w, Math.max(...parts.map((b) => b.x + b.w)) + 8)
            const bottom = Math.min(h, Math.max(...parts.map((b) => b.y + b.h)) + 8)
            const file = `${slug(`${state.component}-${state.example}`)}-${size}-${theme}-${site}.png`
            await p.screenshot({ path: join(out, 'shots', file), clip: { x, y, width: right - x, height: bottom - y } })
            entry[site] = { file, url: side.url, recorded }
            await ctx.close()
            break
          } catch (error) {
            entry[site] = { url: side.url, error: String(error).slice(0, 300) }
            await ctx.close()
          }
        }
      }
      console.log(state.component, state.example, size, theme, entry.shadcn.error ?? 'ok', entry.remixcn.error ?? 'ok')
      results.push(entry)
    }
  }
}
writeFileSync(join(out, 'states.json'), JSON.stringify({ started, finished: new Date().toISOString(), browser: `chromium ${b.version()}`, remixBase, results }, null, 1))
await b.close()
