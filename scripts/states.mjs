// Batch #256 parity: the states the screenshots of compare.mjs don't show, on both sites.
// Usage: node states.mjs <playwright index.mjs> <remixcn base URL ending in /> <out dir>
// 1. Open menus (Data Table row and Columns menus, English and Arabic, and Table's row menu),
//    by pointer and by keyboard, light and dark at 1280x800: screenshots, boxes against the
//    trigger, menu and item styles, focus on open and after Escape.
// 2. Narrow tables at 390x844 scrolled to their end: scroll offsets, whether Amount shows
//    whole, and where the row's menu button sits before and after; screenshots after.
// 3. Typography's demo with shadcn's article at RemixCN's article width, so lines wrap alike.
import { mkdirSync, writeFileSync } from 'node:fs'
import { join } from 'node:path'

const [pwPath, remixBase, out] = process.argv.slice(2)
const { chromium } = await import(pwPath)
mkdirSync(join(out, 'shots'), { recursive: true })
const sh = 'https://ui.shadcn.com/docs/components/base/'
const rx = (path, name) => ({ url: `${remixBase}docs/components/${path}/`, root: `[data-docs-example="${name}"] [data-docs-preview]` })
const shp = (path, index) => ({ url: `${sh}${path}`, root: `[data-slot=preview] >> nth=${index}` })

const menus = [
  { name: 'data-table-demo-row-menu', shadcn: shp('data-table', 0), remixcn: rx('data-table', 'DataTableDemo'), trigger: 'row' },
  { name: 'data-table-demo-columns-menu', shadcn: shp('data-table', 0), remixcn: rx('data-table', 'DataTableDemo'), trigger: 'columns' },
  { name: 'data-table-rtl-row-menu', shadcn: shp('data-table', 1), remixcn: rx('data-table', 'DataTableRtl'), trigger: 'row' },
  { name: 'data-table-rtl-columns-menu', shadcn: shp('data-table', 1), remixcn: rx('data-table', 'DataTableRtl'), trigger: 'columns' },
  { name: 'table-actions-row-menu', shadcn: shp('table', 2), remixcn: rx('table', 'TableWithActions'), trigger: 'row' },
]
const scrolls = [
  { name: 'table-demo', shadcn: shp('table', 0), remixcn: rx('table', 'TableDemo') },
  { name: 'table-rtl', shadcn: shp('table', 3), remixcn: rx('table', 'TableRtl') },
  { name: 'data-table-demo', shadcn: shp('data-table', 0), remixcn: rx('data-table', 'DataTableDemo') },
  { name: 'data-table-rtl', shadcn: shp('data-table', 1), remixcn: rx('data-table', 'DataTableRtl') },
]

const round = (b) => b && Object.fromEntries(Object.entries(b).map(([k, v]) => [k, Math.round(v)]))
const box = async (l) => round(await l.boundingBox())
const active = (p) =>
  p.evaluate(() => {
    const a = document.activeElement
    return a ? `${a.tagName.toLowerCase()}${a.getAttribute('role') ? `[role=${a.getAttribute('role')}]` : ''} ${(a.getAttribute('aria-label') || a.textContent || '').trim().slice(0, 40)}` : null
  })

async function open(b, url, { width = 1280, height = 800, theme = 'light' } = {}) {
  const ctx = await b.newContext({ viewport: { width, height }, colorScheme: theme, reducedMotion: 'reduce', deviceScaleFactor: 1 })
  await ctx.addInitScript((t) => {
    try {
      localStorage.setItem('theme', t)
      localStorage.setItem('remixcn-theme', t)
    } catch {}
  }, theme)
  await ctx.grantPermissions(['clipboard-read', 'clipboard-write'])
  const p = await ctx.newPage()
  await p.goto(url, { waitUntil: 'networkidle', timeout: 60000 })
  await p.evaluate(() => document.fonts.ready)
  await p.waitForTimeout(800)
  return { ctx, p }
}

function triggerOf(r, kind) {
  return kind === 'columns'
    ? r.locator('button', { hasText: /Columns|الأعمدة/ }).first()
    : r.locator('tbody tr').first().locator('button[aria-haspopup]').first()
}

const menuStyle = (e) => {
  const cs = getComputedStyle(e)
  const item = e.querySelector('[role^=menuitem]')
  const ics = item && getComputedStyle(item)
  return {
    width: Math.round(e.getBoundingClientRect().width),
    radius: cs.borderRadius,
    padding: cs.padding,
    border: `${cs.borderTopWidth} ${cs.borderTopStyle} ${cs.borderTopColor}`,
    shadow: cs.boxShadow,
    background: cs.backgroundColor,
    direction: cs.direction,
    item: ics && { height: Math.round(item.getBoundingClientRect().height), padding: ics.padding, fontSize: ics.fontSize, color: ics.color, radius: ics.borderRadius },
    text: e.innerText.split('\n').filter(Boolean),
  }
}

async function menuState(b, side, kind, theme, file) {
  const { ctx, p } = await open(b, side.url, { theme })
  const r = p.locator(side.root)
  await r.scrollIntoViewIfNeeded()
  const trigger = triggerOf(r, kind)
  const out = { trigger: { box: await box(trigger), name: await trigger.evaluate((e) => e.getAttribute('aria-label') || e.textContent.trim()) } }
  await trigger.click()
  const menu = p.getByRole('menu').last()
  await menu.waitFor({ timeout: 5000 })
  await p.waitForTimeout(300)
  const mb = await box(menu)
  const tb = await box(trigger)
  out.pointer = {
    menu: mb,
    offset: { start: mb.x - tb.x, end: mb.x + mb.width - (tb.x + tb.width), gap: mb.y - (tb.y + tb.height) },
    style: await menu.evaluate(menuStyle),
    focus: await active(p),
    expanded: await trigger.getAttribute('aria-expanded'),
  }
  const pb = await box(r)
  const x = Math.max(0, Math.min(pb.x, mb.x) - 8)
  const y = Math.max(0, Math.min(pb.y, mb.y) - 8)
  const clip = { x, y, width: Math.min(1280, Math.max(pb.x + pb.width, mb.x + mb.width) + 8) - x, height: Math.max(pb.y + pb.height, mb.y + mb.height) + 8 - y }
  await p.screenshot({ path: join(out_dir, 'shots', file), clip })
  out.file = file
  await p.keyboard.press('Escape')
  await p.waitForTimeout(300)
  out.afterEscape = { open: await menu.isVisible(), focus: await active(p) }
  await trigger.focus()
  await p.keyboard.press('Enter')
  await p.waitForTimeout(300)
  out.keyboard = { open: await p.getByRole('menu').last().isVisible(), focus: await active(p) }
  await p.keyboard.press('ArrowDown')
  out.keyboard.afterArrowDown = await active(p)
  await p.keyboard.press('Escape')
  await p.waitForTimeout(300)
  out.keyboard.afterEscape = await active(p)
  await ctx.close()
  return out
}

async function scrollState(b, side, file) {
  const { ctx, p } = await open(b, side.url, { width: 390, height: 844 })
  const r = p.locator(side.root)
  await r.scrollIntoViewIfNeeded()
  const container = r.locator('[data-slot=table-container]').first()
  const read = () =>
    container.evaluate((c) => {
      const cb = c.getBoundingClientRect()
      const heads = [...c.querySelectorAll('thead th')]
      const amount = heads.find((th) => /Amount|المبلغ|Amount/i.test(th.textContent)) ?? heads.at(-1)
      const ab = amount?.getBoundingClientRect()
      const button = c.querySelector('tbody tr button[aria-haspopup], tbody tr td:last-child button')
      const bb = button?.getBoundingClientRect()
      return {
        dir: getComputedStyle(c).direction,
        clientWidth: c.clientWidth,
        scrollWidth: c.scrollWidth,
        scrollLeft: Math.round(c.scrollLeft),
        amountHeader: amount && { text: amount.textContent.trim(), left: Math.round(ab.left - cb.left), right: Math.round(cb.right - ab.right), whole: ab.left >= cb.left - 0.5 && ab.right <= cb.right + 0.5 },
        rowButton: bb && { left: Math.round(bb.left - cb.left), visible: bb.left >= cb.left - 0.5 && bb.right <= cb.right + 0.5 },
      }
    })
  const out = { before: await read() }
  await container.evaluate((c) => {
    const max = c.scrollWidth - c.clientWidth
    c.scrollLeft = getComputedStyle(c).direction === 'rtl' ? -max : max
  })
  await p.waitForTimeout(300)
  out.atEnd = await read()
  await r.screenshot({ path: join(out_dir, 'shots', file) })
  out.file = file
  await ctx.close()
  return out
}

async function typographyWidths(b) {
  const rxSide = rx('typography', 'TypographyDemo')
  const { ctx, p } = await open(b, rxSide.url)
  const article = p.locator(`${rxSide.root} article`).first()
  await article.scrollIntoViewIfNeeded()
  const width = await article.evaluate((e) => e.getBoundingClientRect().width)
  const lines = (e) =>
    [...e.querySelectorAll('h1, h2, h3, p, blockquote, li')].map((x) => `${x.tagName.toLowerCase()} ${Math.round(x.getBoundingClientRect().height / parseFloat(getComputedStyle(x).lineHeight))}`)
  const remixLines = await article.evaluate(lines)
  await article.screenshot({ path: join(out_dir, 'shots', 'typography-demo-matched-remixcn.png') })
  await ctx.close()
  // shadcn's view pads its article; widen or narrow the window until the article has RemixCN's width.
  const probe = await open(b, 'https://ui.shadcn.com/view/new-york-v4/typography-demo')
  const sel = 'body > div.bg-background'
  const contentWidth = () => probe.p.locator(sel).evaluate((e) => (e.querySelector('h1')?.parentElement ?? e).getBoundingClientRect().width)
  const first = await contentWidth()
  const viewport = Math.round(1280 - first + width)
  await probe.ctx.close()
  const { ctx: c2, p: p2 } = await open(b, 'https://ui.shadcn.com/view/new-york-v4/typography-demo', { width: viewport })
  const root = p2.locator(sel)
  const shWidth = await root.evaluate((e) => (e.querySelector('h1')?.parentElement ?? e).getBoundingClientRect().width)
  const shLines = await root.evaluate(lines)
  await root.screenshot({ path: join(out_dir, 'shots', 'typography-demo-matched-shadcn.png') })
  await c2.close()
  return { remixcnArticleWidth: Math.round(width), shadcnViewport: viewport, shadcnArticleWidth: Math.round(shWidth), linesPerBlock: { shadcn: shLines, remixcn: remixLines } }
}

const out_dir = out
const b = await chromium.launch()
const result = { captured: new Date().toISOString(), browser: `chromium ${b.version()}`, remixBase, menus: {}, scrolls: {} }
for (const m of menus) {
  for (const theme of ['light', 'dark']) {
    for (const site of ['shadcn', 'remixcn']) {
      const key = `${m.name} ${theme} ${site}`
      try {
        result.menus[key] = await menuState(b, m[site], m.trigger, theme, `${m.name}-${theme}-${site}.png`)
      } catch (error) {
        result.menus[key] = { error: String(error).slice(0, 300) }
      }
      console.log(key, JSON.stringify(result.menus[key]).slice(0, 300))
    }
  }
}
for (const s of scrolls) {
  for (const site of ['shadcn', 'remixcn']) {
    const key = `${s.name} ${site}`
    try {
      result.scrolls[key] = await scrollState(b, s[site], `${s.name}-mobile-scrolled-${site}.png`)
    } catch (error) {
      result.scrolls[key] = { error: String(error).slice(0, 300) }
    }
    console.log(key, JSON.stringify(result.scrolls[key]).slice(0, 400))
  }
}
try {
  result.typography = await typographyWidths(b)
} catch (error) {
  result.typography = { error: String(error).slice(0, 300) }
}
console.log('typography', JSON.stringify(result.typography).slice(0, 600))
writeFileSync(join(out, 'states.json'), JSON.stringify(result, null, 1))
await b.close()
