// Batch #243 parity: the same scripted interactions on both sites, desktop 1280x800, light, headless Chromium.
// Usage: PHASE=before|after node interact.mjs <playwright index.mjs> <remixcn base URL ending in /> <out json>
// Day buttons are found by role (gridcell buttons), so react-day-picker's and RemixCN's markup answer the same queries.
import { writeFileSync } from 'node:fs'

const [pwPath, remixBase, outFile] = process.argv.slice(2)
const after = (process.env.PHASE ?? 'after') === 'after'
const { chromium } = await import(pwPath)
const sh = 'https://ui.shadcn.com/docs/components/base/'
const shAt = (path, index) => [`${sh}${path}`, (p) => p.locator('[data-slot=preview]').nth(index)]
const rxAt = (path, name) => [`${remixBase}docs/components/${path}/`, (p) => p.locator(`[data-docs-example="${name}"] [data-docs-preview]`).first()]

const cases = {
  calendarLead: { shadcn: shAt('calendar', 0), remixcn: rxAt('calendar', after ? 'CalendarDemo' : 'CalendarBasic'), run: calendarKeys },
  calendarRange: { shadcn: shAt('calendar', 3), remixcn: rxAt('calendar', 'CalendarRange'), run: calendarRange },
  calendarCaption: { shadcn: shAt('calendar', 4), remixcn: rxAt('calendar', after ? 'CalendarCaption' : 'CalendarSingle'), run: calendarDropdown },
  calendarPresets: { shadcn: shAt('calendar', 5), remixcn: rxAt('calendar', 'CalendarWithPresets'), run: calendarPresets },
  datePickerDemo: { shadcn: shAt('date-picker', 0), remixcn: rxAt('date-picker', 'DatePickerDemo'), run: pickerOpenClose },
  datePickerBasic: { shadcn: shAt('date-picker', 1), remixcn: rxAt('date-picker', 'DatePickerBasic'), run: pickerOpenClose },
  datePickerDob: { shadcn: shAt('date-picker', 3), remixcn: rxAt('date-picker', 'DatePickerDateOfBirth'), run: pickerOpenClose },
  datePickerInput: { shadcn: shAt('date-picker', 4), remixcn: rxAt('date-picker', 'DatePickerInput'), run: pickerArrowDown },
  directionLead: { shadcn: shAt('direction', 0), remixcn: after ? rxAt('direction', 'DirectionDemo') : null, run: directionCard },
  datePickerRange: { shadcn: shAt('date-picker', 2), remixcn: rxAt('date-picker', 'DatePickerRange'), run: pickerOpenClose },
  datePickerTime: { shadcn: shAt('date-picker', 5), remixcn: rxAt('date-picker', 'DatePickerTime'), run: pickerTime },
  datePickerRtl: { shadcn: shAt('date-picker', 7), remixcn: rxAt('date-picker', 'DatePickerRtl'), run: pickerRtl },
  directionSubmit: { shadcn: shAt('direction', 0), remixcn: after ? rxAt('direction', 'DirectionDemo') : null, run: directionSubmit },
}

const active = (p) =>
  p.evaluate(() => {
    const a = document.activeElement
    if (!a || a === document.body) return null
    return `${a.tagName.toLowerCase()}${a.getAttribute('role') ? `[role=${a.getAttribute('role')}]` : ''} ${(a.getAttribute('aria-label') || a.textContent || '').trim().replace(/\s+/g, ' ').slice(0, 60)}`
  })
const box = async (loc) => {
  const b = await loc.boundingBox()
  return b && { x: Math.round(b.x), y: Math.round(b.y), w: Math.round(b.width), h: Math.round(b.height) }
}
const style = (loc, props) =>
  loc.evaluate((e, props) => {
    const cs = getComputedStyle(e)
    return Object.fromEntries(props.map((k) => [k, cs[k]]))
  }, props)
const days = (r) => r.locator('[role=gridcell] button, td button')
const selected = (r) =>
  r.locator('[role=gridcell][aria-selected=true] button, td[aria-selected=true] button, button[data-selected-single=true], button[aria-pressed=true]').allTextContents()
const caption = (r) => r.locator('[role=grid]').first().evaluate((g) => g.getAttribute('aria-label') || g.closest('[class*=month]')?.querySelector('[role=status], [aria-live]')?.textContent || null)
const popup = (p) => p.locator('[data-slot=popover-content]:popover-open, [data-slot=popover-content][data-open], [role=dialog][data-open], [data-slot=popover-content]:visible').first()

async function open(b, url, motion = 'reduce') {
  const ctx = await b.newContext({ viewport: { width: 1280, height: 800 }, colorScheme: 'light', reducedMotion: motion })
  const p = await ctx.newPage()
  await p.goto(url, { waitUntil: 'networkidle', timeout: 60000 })
  await p.evaluate(() => document.fonts.ready)
  await p.waitForTimeout(1500)
  return { ctx, p }
}

async function calendarKeys(p, r) {
  const out = {}
  const day = days(r).first()
  out.dayButton = { box: await box(day), style: await style(day, ['borderRadius', 'fontSize', 'fontWeight', 'backgroundColor', 'color']) }
  const plain = days(r).nth(10)
  await plain.hover()
  await p.waitForTimeout(250)
  out.hover = await style(plain, ['backgroundColor', 'color'])
  out.selectedAtStart = await selected(r)
  out.gridLabel = await caption(r)
  // Tab from just before the calendar: the first stop, then the day that holds the tab stop.
  await r.evaluate((e) => { e.setAttribute('tabindex', '-1'); e.focus() })
  const stops = []
  for (let i = 0; i < 6; i++) {
    await p.keyboard.press('Tab')
    const a = await active(p)
    stops.push(a)
    if (a && /gridcell|button/.test(a) && /\d/.test(a) && !/Go to|month|Month/.test(a)) break
  }
  out.tabStops = stops
  out.focusRing = await p.evaluate(() => {
    const cs = getComputedStyle(document.activeElement)
    return { outline: `${cs.outlineStyle} ${cs.outlineWidth}`, boxShadow: cs.boxShadow.slice(0, 80) }
  })
  for (const key of ['ArrowRight', 'ArrowDown', 'PageDown', 'Home', 'End']) {
    await p.keyboard.press(key)
    await p.waitForTimeout(150)
    out[`after ${key}`] = await active(p)
  }
  await p.keyboard.press('Enter')
  await p.waitForTimeout(200)
  out.selectedAfterEnter = await selected(r)
  return out
}

async function calendarRange(p, r) {
  const out = { selectedAtStart: (await selected(r)).length, gridLabels: await r.locator('[role=grid]').evaluateAll((gs) => gs.map((g) => g.getAttribute('aria-label'))) }
  const all = days(r)
  await all.nth(3).click()
  await p.waitForTimeout(200)
  out.afterFirstClick = (await selected(r)).length
  await all.nth(9).click()
  await p.waitForTimeout(200)
  out.afterSecondClick = (await selected(r)).length
  return out
}

async function calendarDropdown(p, r) {
  const out = {}
  const selects = r.locator('select')
  out.selects = await selects.evaluateAll((ss) => ss.map((s) => ({ label: s.getAttribute('aria-label'), value: s.value, options: s.options.length, first: s.options[0]?.text, last: s.options[s.options.length - 1]?.text, w: Math.round(s.getBoundingClientRect().width) })))
  out.selectsVisible = await selects.evaluateAll((ss) => ss.map((s) => getComputedStyle(s).opacity))
  const visible = r.locator('[class*=dropdown_root], [data-slot=calendar-dropdown]').first()
  out.dropdownBox = (await visible.count()) ? await box(visible) : null
  await selects.first().selectOption({ index: 0 })
  await p.waitForTimeout(300)
  out.afterFirstMonth = await r.locator('select').first().evaluate((s) => s.value)
  out.firstDayAfterMonth = await days(r).first().textContent()
  return out
}

async function calendarPresets(p, r) {
  const out = { buttons: await r.getByRole('button').filter({ hasText: /^(Today|Tomorrow|In .+)$/ }).allTextContents() }
  await r.getByRole('button', { name: 'In 2 weeks', exact: true }).click()
  await p.waitForTimeout(300)
  out.selectedAfterTwoWeeks = await selected(r)
  out.buttonBox = await box(r.getByRole('button', { name: 'Today', exact: true }))
  return out
}

async function pickerOpenClose(p, r) {
  const out = {}
  const trigger = r.locator('button').first()
  out.trigger = { text: (await trigger.textContent()).trim(), box: await box(trigger), haspopup: await trigger.getAttribute('aria-haspopup'), expanded: await trigger.getAttribute('aria-expanded'), style: await style(trigger, ['color', 'fontWeight', 'justifyContent', 'paddingLeft', 'paddingRight']) }
  out.scrollBefore = await p.evaluate(() => scrollY)
  await trigger.click()
  await p.waitForTimeout(500)
  const pop = popup(p)
  out.open = {
    expanded: await trigger.getAttribute('aria-expanded'),
    focus: await active(p),
    popupBox: await box(pop),
    gapBelowTrigger: (await box(pop))?.y - ((await box(trigger))?.y + (await box(trigger))?.h),
    leftEdgeDelta: (await box(pop))?.x - (await box(trigger))?.x,
    role: await pop.getAttribute('role'),
    style: await style(pop, ['borderRadius', 'boxShadow', 'padding']),
    scroll: await p.evaluate(() => scrollY),
    selects: await pop.locator('select').count(),
  }
  await p.keyboard.press('Escape')
  await p.waitForTimeout(400)
  out.escape = { expanded: await trigger.getAttribute('aria-expanded'), focus: await active(p) }
  await trigger.click()
  await p.waitForTimeout(500)
  await p.keyboard.press('ArrowRight')
  await p.keyboard.press('Enter')
  await p.waitForTimeout(400)
  out.pick = { text: (await trigger.textContent()).trim(), expanded: await trigger.getAttribute('aria-expanded'), focus: await active(p) }
  await p.keyboard.press('Escape')
  return out
}

async function pickerArrowDown(p, r) {
  const input = r.locator('input').first()
  const out = { value: await input.inputValue(), placeholder: await input.getAttribute('placeholder'), box: await box(input) }
  await input.focus()
  await p.keyboard.press('ArrowDown')
  await p.waitForTimeout(500)
  out.afterArrowDown = { focus: await active(p), popup: await box(popup(p)) }
  await p.keyboard.press('Escape')
  await p.waitForTimeout(300)
  out.afterEscape = await active(p)
  return out
}

async function directionCard(p, r) {
  const card = r.locator('[data-slot=card]').first()
  return {
    dir: await card.evaluate((e) => getComputedStyle(e).direction),
    lang: await card.evaluate((e) => e.closest('[lang]')?.getAttribute('lang')),
    title: await style(r.locator('[data-slot=card-title]').first(), ['textAlign', 'fontSize', 'fontWeight']),
    titleTag: await r.locator('[data-slot=card-title]').first().evaluate((e) => e.tagName.toLowerCase()),
    cardBox: await box(card),
    actionBox: await box(r.locator('[data-slot=card-action]').first()),
    forgotBox: await box(r.getByRole('link').first()),
    buttons: await r.getByRole('button').allTextContents(),
  }
}

async function pickerTime(p, r) {
  const time = r.locator('input[type=time]').first()
  const field = { type: await time.getAttribute('type'), value: await time.inputValue(), step: await time.getAttribute('step'), box: await box(time) }
  const out = await pickerOpenClose(p, r)
  await time.focus()
  out.timeFocus = await active(p)
  await p.keyboard.press('ArrowUp')
  out.time = { ...field, afterArrowUp: await time.inputValue() }
  return out
}

// In right-to-left text, Arrow Left moves to the next day.
async function pickerRtl(p, r) {
  const trigger = r.locator('button').first()
  const out = { dir: await trigger.evaluate((e) => getComputedStyle(e).direction), trigger: (await trigger.textContent()).trim() }
  await trigger.click()
  await p.waitForTimeout(500)
  const pop = popup(p)
  out.open = { expanded: await trigger.getAttribute('aria-expanded'), focus: await active(p), popupBox: await box(pop), triggerBox: await box(trigger) }
  await p.keyboard.press('ArrowLeft')
  out.afterArrowLeft = await active(p)
  await p.keyboard.press('Escape')
  await p.waitForTimeout(400)
  out.escape = { expanded: await trigger.getAttribute('aria-expanded'), focus: await active(p) }
  return out
}

// A synthetic password, typed and submitted: where does it show, and does it leave the page?
async function directionSubmit(p, r) {
  const password = 'synthetic-password-243'
  const requests = []
  p.on('request', (request) => requests.push(`${request.url()} ${request.postData() ?? ''}`))
  const before = p.url()
  await r.locator('input[type=email]').fill('reader@example.com')
  await r.locator('input[type=password]').fill(password)
  const login = r.getByRole('button', { name: 'تسجيل الدخول', exact: true })
  const out = { loginInsideForm: await login.evaluate((e) => Boolean(e.form)), formMethod: await r.locator('form').first().evaluate((f) => f.method) }
  await login.click()
  await p.waitForTimeout(800)
  out.statuses = await p.locator('[role=status]').evaluateAll((els) => els.map((e) => e.textContent.trim()).filter(Boolean))
  out.passwordInPageText = (await p.evaluate(() => document.body.innerText)).includes(password)
  out.requestsWithPassword = requests.filter((r) => r.includes(password)).length
  out.urlChanged = p.url() !== before
  return out
}

async function motion(b, url, root) {
  const { ctx, p } = await open(b, url, 'no-preference')
  const r = root(p)
  await r.scrollIntoViewIfNeeded()
  await r.locator('button').first().click()
  const pop = popup(p)
  await pop.waitFor({ timeout: 5000 }).catch(() => {})
  const samples = []
  for (let i = 0; i < 4; i++) {
    samples.push(await pop.evaluate((e) => {
      const cs = getComputedStyle(e)
      return { opacity: cs.opacity, transform: cs.transform, transition: cs.transitionDuration, animation: `${cs.animationName} ${cs.animationDuration}` }
    }).catch((e) => String(e).slice(0, 80)))
    await p.waitForTimeout(60)
  }
  await ctx.close()
  return samples
}

const b = await chromium.launch()
const results = { started: new Date().toISOString(), browser: `chromium ${b.version()}`, remixBase, phase: after ? 'after' : 'before', cases: {} }
for (const [name, c] of Object.entries(cases)) {
  results.cases[name] = {}
  for (const site of ['shadcn', 'remixcn']) {
    if (!c[site]) {
      results.cases[name][site] = { missing: true }
      continue
    }
    const [url, root] = c[site]
    let out
    for (let attempt = 1; attempt <= 3; attempt++) {
      const { ctx, p } = await open(b, url)
      try {
        // shadcn's previews mount again once scrolled into view: scroll, let them settle, then take a fresh locator.
        for (let settle = 1; ; settle++) {
          try {
            await root(p).evaluate((e) => e.scrollIntoView({ block: 'center' }), undefined, { timeout: 5000 })
            await p.waitForTimeout(1200)
            await root(p).scrollIntoViewIfNeeded({ timeout: 5000 })
            break
          } catch (error) {
            if (settle >= 4) throw error
            await p.waitForTimeout(1000)
          }
        }
        const r = root(p)
        out = await c.run(p, r)
        await ctx.close()
        break
      } catch (error) {
        out = { error: String(error).slice(0, 300) }
        await ctx.close()
      }
    }
    if (name === 'datePickerDemo') out.motion = await motion(b, ...c[site]).catch((e) => String(e).slice(0, 200))
    results.cases[name][site] = out
    console.log(name, site, out.error ?? 'ok')
  }
}
results.finished = new Date().toISOString()
writeFileSync(outFile, JSON.stringify(results, null, 1))
await b.close()
