// Batch #256 parity: scripted interactions on both sites, desktop 1280x800, light, reduced motion, headless Chromium.
// Usage: node interact.mjs <playwright index.mjs> <remixcn base URL ending in /> <out json>
import { writeFileSync } from 'node:fs'

const [pwPath, remixBase, outFile] = process.argv.slice(2)
const { chromium } = await import(pwPath)
const sh = 'https://ui.shadcn.com/docs/components/base/'

const sites = {
  shadcn: {
    table: [`${sh}table`, (p) => p.locator('[data-slot=preview]').nth(2)],
    dataTable: [`${sh}data-table`, (p) => p.locator('[data-slot=preview]').nth(0)],
    typography: ['https://ui.shadcn.com/view/new-york-v4/typography-demo', (p) => p.locator('body > div.bg-background')],
    tableDemo: [`${sh}table`, (p) => p.locator('[data-slot=preview]').nth(0)],
  },
  remixcn: {
    table: [`${remixBase}docs/components/table/`, (p) => p.locator('[data-docs-example="TableWithActions"] [data-docs-preview]')],
    dataTable: [`${remixBase}docs/components/data-table/`, (p) => p.locator('[data-docs-example="DataTableDemo"] [data-docs-preview]')],
    typography: [`${remixBase}docs/components/typography/`, (p) => p.locator('[data-docs-example="TypographyDemo"] [data-docs-preview]')],
    tableDemo: [`${remixBase}docs/components/table/`, (p) => p.locator('[data-docs-example="TableDemo"] [data-docs-preview]')],
  },
}

const active = (p) =>
  p.evaluate(() => {
    const a = document.activeElement
    return a ? `${a.tagName.toLowerCase()} ${a.getAttribute('role') ?? ''} ${(a.getAttribute('aria-label') || a.textContent || '').trim().slice(0, 40)}` : null
  })
const bg = (loc) => loc.evaluate((e) => getComputedStyle(e).backgroundColor)
const box = async (loc) => {
  const b = await loc.boundingBox()
  return b && { x: Math.round(b.x), y: Math.round(b.y), w: Math.round(b.width), h: Math.round(b.height) }
}

async function open(b, url) {
  const ctx = await b.newContext({ viewport: { width: 1280, height: 800 }, colorScheme: 'light', reducedMotion: 'reduce' })
  await ctx.grantPermissions(['clipboard-read', 'clipboard-write'])
  const p = await ctx.newPage()
  await p.goto(url, { waitUntil: 'networkidle', timeout: 60000 })
  await p.evaluate(() => document.fonts.ready)
  await p.waitForTimeout(800)
  return { ctx, p }
}

async function tableActions(b, [url, root]) {
  const { ctx, p } = await open(b, url)
  const r = root(p)
  await r.scrollIntoViewIfNeeded()
  const out = {}
  const row = r.locator('tbody tr').first()
  out.rowBg = await bg(row)
  await row.hover()
  await p.waitForTimeout(300)
  out.rowHoverBg = await bg(row)
  const trigger = r.locator('tbody tr').first().locator('button').first()
  out.trigger = { box: await box(trigger), name: await trigger.evaluate((e) => e.getAttribute('aria-label') || e.textContent.trim()), haspopup: await trigger.getAttribute('aria-haspopup') }
  const icon = trigger.locator('svg').first()
  out.icon = await icon.evaluate((e) => {
    const r = e.getBoundingClientRect()
    const cs = getComputedStyle(e)
    return { w: r.width, h: r.height, strokeWidth: cs.strokeWidth, color: cs.color }
  })
  await trigger.click()
  const menu = p.getByRole('menu').first()
  await menu.waitFor({ timeout: 5000 })
  await p.waitForTimeout(300)
  out.pointerOpen = {
    expanded: await trigger.getAttribute('aria-expanded'),
    rowBgWhileOpen: await bg(row),
    focus: await active(p),
    items: await menu.getByRole('menuitem').allTextContents(),
    menuBox: await box(menu),
    triggerBox: await box(trigger),
    menuStyle: await menu.evaluate((e) => {
      const cs = getComputedStyle(e)
      return { radius: cs.borderRadius, padding: cs.padding, shadow: cs.boxShadow, minWidth: cs.minWidth, width: e.getBoundingClientRect().width }
    }),
    itemStyle: await menu.getByRole('menuitem').first().evaluate((e) => {
      const cs = getComputedStyle(e)
      return { height: e.getBoundingClientRect().height, padding: cs.padding, radius: cs.borderRadius, fontSize: cs.fontSize }
    }),
  }
  await p.keyboard.press('ArrowDown')
  out.pointerOpen.afterArrowDown = await active(p)
  await p.keyboard.press('Escape')
  await p.waitForTimeout(300)
  out.escape = { menuVisible: await menu.isVisible(), focus: await active(p), expanded: await trigger.getAttribute('aria-expanded') }
  await trigger.focus()
  await p.keyboard.press('Enter')
  await p.waitForTimeout(300)
  out.keyboardOpen = { focus: await active(p), menuVisible: await p.getByRole('menu').first().isVisible() }
  await p.keyboard.press('Escape')
  await p.waitForTimeout(200)
  out.keyboardEscape = { focus: await active(p) }
  await ctx.close()
  return out
}

async function dataTable(b, [url, root]) {
  const { ctx, p } = await open(b, url)
  const r = root(p)
  await r.scrollIntoViewIfNeeded()
  const out = {}
  const emails = () => r.locator('tbody tr').evaluateAll((rows) => rows.map((row) => (row.textContent.match(/[\w.]+@example\.com/i) ?? [''])[0]))
  out.start = await emails()
  const filter = r.locator('input[type=text], input[type=search], input:not([type])').first()
  out.filterBox = await box(filter)
  out.filterPlaceholder = await filter.getAttribute('placeholder')
  await filter.click()
  await p.keyboard.type('ken')
  await p.waitForTimeout(300)
  out.filtered = await emails()
  await filter.fill('')
  await p.waitForTimeout(300)
  const sort = r.getByRole('button', { name: /^Email/ })
  out.sortButtons = await r.locator('thead button').allTextContents()
  await sort.click()
  await p.waitForTimeout(300)
  out.sortedOnce = await emails()
  out.ariaSort = await r.locator('thead th').evaluateAll((ths) => ths.map((th) => th.getAttribute('aria-sort')))
  out.focusAfterSort = await active(p)
  await sort.click()
  await p.waitForTimeout(300)
  out.sortedTwice = await emails()
  const box1 = r.locator('tbody tr').first().getByRole('checkbox')
  await box1.click()
  await p.waitForTimeout(300)
  out.summaryAfterSelect = (await r.textContent()).match(/\d+ of \d+ row\(s\) selected\./)?.[0]
  out.selectedRowState = await r.locator('tbody tr').first().getAttribute('data-state')
  out.selectedRowBg = await bg(r.locator('tbody tr').first())
  const columns = r.getByRole('button', { name: /^Columns/ })
  out.columnsBox = await box(columns)
  await columns.click()
  const menu = p.getByRole('menu').first()
  await menu.waitFor({ timeout: 5000 })
  out.columnsItems = await menu.getByRole('menuitemcheckbox').allTextContents()
  out.columnsMenuBox = await box(menu)
  await menu.getByRole('menuitemcheckbox').first().click()
  await p.waitForTimeout(300)
  out.menuOpenAfterToggle = await menu.isVisible()
  out.headersAfterToggle = await r.locator('thead th').allTextContents()
  await p.keyboard.press('Escape')
  await p.waitForTimeout(200)
  out.focusAfterEscape = await active(p)
  out.pager = await r.getByRole('link').or(r.getByRole('button', { name: /Previous|Next/ })).evaluateAll((els) =>
    els.filter((e) => /Previous|Next/.test(e.textContent)).map((e) => ({ tag: e.tagName.toLowerCase(), text: e.textContent.trim(), disabled: e.disabled ?? null, ariaDisabled: e.getAttribute('aria-disabled'), h: e.getBoundingClientRect().height })),
  )
  await ctx.close()
  return out
}

async function typography(b, [url, root]) {
  const { ctx, p } = await open(b, url)
  const r = root(p)
  const link = r.locator('a').first()
  await link.scrollIntoViewIfNeeded()
  const style = () => link.evaluate((e) => {
    const cs = getComputedStyle(e)
    return { color: cs.color, decoration: cs.textDecorationLine, offset: cs.textUnderlineOffset, weight: cs.fontWeight }
  })
  const out = { link: await style() }
  await link.hover()
  await p.waitForTimeout(200)
  out.linkHover = await style()
  await link.focus()
  out.linkFocusOutline = await link.evaluate((e) => getComputedStyle(e).outlineStyle + ' ' + getComputedStyle(e).outlineWidth)
  await ctx.close()
  return out
}

async function tableDemo(b, [url, root]) {
  const { ctx, p } = await open(b, url)
  const r = root(p)
  await r.scrollIntoViewIfNeeded()
  const row = r.locator('tbody tr').first()
  const out = { rowBg: await bg(row) }
  await row.hover()
  await p.waitForTimeout(300)
  out.rowHoverBg = await bg(row)
  out.rowTransition = await row.evaluate((e) => getComputedStyle(e).transition)
  out.rowHeights = await r.locator('tr').evaluateAll((rows) => rows.map((x) => Math.round(x.getBoundingClientRect().height * 10) / 10))
  await ctx.close()
  return out
}

const b = await chromium.launch()
const result = { captured: new Date().toISOString(), browser: `chromium ${b.version()}`, remixBase }
for (const [site, cfg] of Object.entries(sites)) {
  result[site] = {}
  for (const [name, fn] of [['tableDemo', tableDemo], ['tableActions', tableActions], ['dataTable', dataTable], ['typography', typography]]) {
    const key = name === 'tableActions' ? 'table' : name
    try {
      result[site][name] = await fn(b, cfg[key])
    } catch (error) {
      result[site][name] = { error: String(error).slice(0, 300) }
    }
    console.log(site, name, JSON.stringify(result[site][name]).slice(0, 400))
  }
}
writeFileSync(outFile, JSON.stringify(result, null, 1))
await b.close()
