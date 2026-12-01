import { chromium } from '<remixcn checkout>/node_modules/playwright/index.mjs'
import { writeFileSync, readdirSync } from 'node:fs'
const SITE = '<remixcn checkout>/dist/site'
const comps = readdirSync(`${SITE}/docs/components`, { withFileTypes: true }).filter((d) => d.isDirectory()).map((d) => d.name).sort()
const pairs = [
  ['home', '/', ''],
  ['introduction', '/docs', 'docs/'],
  ['installation', '/docs/installation', 'docs/installation/'],
  ['theming', '/docs/theming', 'docs/theming/'],
  ['components-index', '/docs/components', 'docs/components/'],
  ['cli', '/docs/cli', 'docs/cli/'],
  ['mcp', '/docs/mcp', 'docs/mcp/'],
  ['registry', '/docs/registry', 'docs/registry/'],
  ...comps.map((c) => [c, `/docs/components/base/${c}`, `docs/components/${c}/`]),
]
const shadcnExtract = () => {
  const t = (e) => (e?.textContent || '').trim().replace(/\s+/g, ' ').replace(/#$/, '')
  const main = document.querySelector('main')
  const sidebar = document.querySelector('[data-slot=sidebar]')
  const inSidebar = (e) => sidebar?.contains(e)
  const tocBox = [...document.querySelectorAll('main *')].find((e) => e.children.length === 0 && /^On This Page$/i.test(e.textContent.trim()))?.parentElement
  const toc = tocBox ? [...tocBox.querySelectorAll('a')].map(t) : []
  const h1 = document.querySelector('main h1')
  const content = h1?.closest('div.flex.min-w-0') || main
  const heads = [...main.querySelectorAll('h2,h3')].filter((h) => !inSidebar(h) && !tocBox?.contains(h)).map((h) => ({ level: h.tagName, text: t(h), id: h.id }))
  const h2s = [...main.querySelectorAll('h2')].filter((h) => !inSidebar(h))
  const isExample = (h) => { let n = h.nextElementSibling; while (n && n.tagName !== 'H2') { if ([...n.querySelectorAll('button')].some((b) => /View Code/.test(b.textContent))) return true; n = n.nextElementSibling } return false }
  const examples = h2s.filter(isExample).map(t)
  const pager = [...main.querySelectorAll('a[data-slot=button][data-variant=secondary]')].filter((a) => !inSidebar(a) && a.getAttribute('href')?.startsWith('/docs')).map((a) => a.getAttribute('href') + (t(a) ? ' "' + t(a) + '"' : ' (icon)'))
  const buttons = [...main.querySelectorAll('button')].filter((b) => !inSidebar(b))
  const copyButtons = buttons.filter((b) => /copy/i.test((b.getAttribute('aria-label') || '') + t(b) + (b.querySelector('.sr-only')?.textContent || ''))).length
  const tabs = [...main.querySelectorAll('[role=tab]')].map(t)
  const desc = h1 ? (h1.parentElement.parentElement.querySelector('p') ? t(h1.parentElement.parentElement.querySelector('p')) : '') : ''
  const api = (() => { const i = heads.findIndex((h) => /^API Reference$/i.test(h.text)); return i < 0 ? [] : heads.slice(i + 1).filter((h) => h.level === 'H3').map((h) => h.text) })()
  const apiLinks = [...main.querySelectorAll('a')].map((a) => a.getAttribute('href') || '').filter((h) => /base-ui\.com|radix-ui|react-spectrum/.test(h)).length
  const header = document.querySelector('header')
  const cs = (e, props) => { if (!e) return null; const s = getComputedStyle(e); return Object.fromEntries(props.map((p) => [p, s[p]])) }
  const firstP = [...content.querySelectorAll('p')].find((p) => p !== h1?.nextElementSibling && p.closest('main') && !inSidebar(p) && p.textContent.length > 60)
  return {
    url: location.href, title: document.title, h1: t(h1), description: desc,
    breadcrumbs: [...document.querySelectorAll('nav[aria-label=breadcrumb] li')].map(t).filter(Boolean),
    headings: heads, toc, examples, api, apiLinks, pager, copyButtons, tabs,
    hasTopPreview: !!h1 && (() => { let n = h1.closest('div'); return [...main.querySelectorAll('button')].some((b) => /View Code/.test(b.textContent)) })(),
    viewCodeButtons: buttons.filter((b) => /View Code/.test(b.textContent)).length,
    copyPage: buttons.some((b) => /Copy Page/.test(b.textContent)),
    headerLinks: header ? [...header.querySelectorAll('a')].map(t).filter(Boolean) : [],
    metrics: {
      header: header && Math.round(header.getBoundingClientRect().height),
      sidebarWidth: sidebar && Math.round(sidebar.getBoundingClientRect().width),
      contentWidth: h1 && Math.round(h1.parentElement.getBoundingClientRect().width),
      tocWidth: tocBox && Math.round(tocBox.getBoundingClientRect().width),
      h1: cs(h1, ['fontFamily', 'fontSize', 'fontWeight', 'lineHeight', 'letterSpacing']),
      h1Top: h1 && Math.round(h1.getBoundingClientRect().top + scrollY),
      h2: cs(h2s[0], ['fontSize', 'fontWeight', 'lineHeight', 'letterSpacing', 'marginTop']),
      p: cs(firstP, ['fontSize', 'lineHeight']),
      desc: cs(h1?.parentElement.parentElement.querySelector('p'), ['fontSize', 'lineHeight', 'color']),
    },
  }
}
const remixcnExtract = () => {
  const t = (e) => (e?.textContent || '').trim().replace(/\s+/g, ' ')
  const main = document.querySelector('main')
  const tocNav = document.querySelector('nav[data-docs-toc]')
  const h1 = main.querySelector('h1')
  const heads = [...main.querySelectorAll('h2,h3')].filter((h) => !tocNav?.contains(h) && !h.closest('[role=dialog],dialog') && !h.closest('[data-docs-example] [data-docs-preview]')).map((h) => ({ level: h.tagName, text: t(h), id: h.id }))
  const examples = heads.filter((h) => h.id.startsWith('example-')).map((h) => h.text)
  const api = heads.filter((h) => h.id.startsWith('api-')).map((h) => h.text)
  const buttons = [...main.querySelectorAll('button')]
  const header = document.querySelector('header')
  const sidebar = document.querySelector('#docs-navigation')?.closest('[data-slot=sidebar]') || document.querySelector('[data-slot=sidebar]')
  const cs = (e, props) => { if (!e) return null; const s = getComputedStyle(e); return Object.fromEntries(props.map((p) => [p, s[p]])) }
  const firstH2 = main.querySelector('h2')
  const firstP = [...main.querySelectorAll('p')].find((p) => p.textContent.length > 60 && !p.closest('header'))
  const descEl = h1?.nextElementSibling
  return {
    url: location.href, title: document.title, h1: t(h1), description: descEl?.tagName === 'P' ? t(descEl) : '',
    breadcrumbs: [...document.querySelectorAll('nav[aria-label=breadcrumb] li')].map(t).filter(Boolean),
    headings: heads, toc: tocNav ? [...tocNav.querySelectorAll('a')].map(t) : [], examples, api,
    apiLinks: [...main.querySelectorAll('a')].map((a) => a.getAttribute('href') || '').filter((h) => /base-ui\.com/.test(h)).length,
    pager: [], copyButtons: buttons.filter((b) => /copy/i.test((b.getAttribute('aria-label') || '') + t(b))).length,
    tabs: [...main.querySelectorAll('[role=tab]')].filter((x) => !x.closest('[data-docs-example]')).map(t),
    hasTopPreview: false, viewCodeButtons: 0, copyPage: false,
    exampleBlocks: main.querySelectorAll('[data-docs-example]').length,
    headerLinks: header ? [...header.querySelectorAll('a')].map(t).filter(Boolean) : [],
    metrics: {
      header: header && Math.round(header.getBoundingClientRect().height),
      sidebarWidth: sidebar && Math.round(sidebar.getBoundingClientRect().width),
      contentWidth: h1 && Math.round(h1.parentElement.getBoundingClientRect().width),
      tocWidth: tocNav && Math.round(tocNav.getBoundingClientRect().width),
      h1: cs(h1, ['fontFamily', 'fontSize', 'fontWeight', 'lineHeight', 'letterSpacing']),
      h1Top: h1 && Math.round(h1.getBoundingClientRect().top + scrollY),
      h2: cs(firstH2, ['fontSize', 'fontWeight', 'lineHeight', 'letterSpacing', 'marginTop']),
      p: cs(firstP, ['fontSize', 'lineHeight']),
      desc: cs(descEl, ['fontSize', 'lineHeight', 'color']),
    },
  }
}
const b = await chromium.launch()
const ctx = await b.newContext({ viewport: { width: 1280, height: 800 }, colorScheme: 'light' })
const results = []
const errors = []
for (const [key, up, rx] of pairs) {
  const row = { key, upstream: `https://ui.shadcn.com${up}`, remixcn: `http://localhost:4741/remixcn/${rx}` }
  for (const [side, url, fn] of [['shadcn', row.upstream, shadcnExtract], ['remixcn', row.remixcn, remixcnExtract]]) {
    let attempt = 0
    while (true) {
      attempt++
      const p = await ctx.newPage()
      try {
        const r = await p.goto(url, { waitUntil: 'networkidle', timeout: 45000 })
        row[side + 'Status'] = r.status()
        if (r.status() >= 400) throw new Error('HTTP ' + r.status())
        await p.evaluate(() => document.fonts.ready)
        row[side] = await p.evaluate(fn)
        row[side + 'Attempts'] = attempt
        await p.close(); break
      } catch (e) {
        await p.close()
        errors.push({ key, side, url, attempt, error: String(e).slice(0, 200) })
        if (attempt >= 3) { row[side + 'Error'] = String(e).slice(0, 200); break }
        await new Promise((r) => setTimeout(r, 3000))
      }
    }
  }
  results.push(row)
  console.log(key, row.shadcnStatus, row.remixcnStatus, row.shadcn?.examples?.length, row.remixcn?.examples?.length)
}
writeFileSync('extract.json', JSON.stringify({ at: new Date().toISOString(), results, errors }, null, 1))
await b.close()
