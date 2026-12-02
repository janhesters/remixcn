import { readFileSync, writeFileSync, readdirSync, statSync } from 'node:fs'
import { join } from 'node:path'
const W = process.argv[2]
const SITE = join(W, 'dist/site')
const inv = JSON.parse(readFileSync('out/data/inventory.json'))
const catalog = JSON.parse(readFileSync(join(W, 'registry/catalog.json')))
const registry = JSON.parse(readFileSync(join(W, 'registry.json')))
const pr168 = readFileSync('pr168-components.txt', 'utf8').trim().split('\n').map((f) => f.replace(/\.tsx$/, ''))
const walk = (d) => readdirSync(d).flatMap((f) => { const p = join(d, f); return statSync(p).isDirectory() ? walk(p) : [p] })
const files = walk(SITE).map((p) => p.slice(SITE.length + 1))
const routes = files.filter((f) => f.endsWith('index.html')).map((f) => f.replace(/index\.html$/, ''))
const docsHtml = readFileSync(join(SITE, 'docs/index.html'), 'utf8')
const navHtml = docsHtml.match(/<nav id="docs-navigation"[\s\S]*?<\/nav>/)[0]
const navLinks = [...navHtml.matchAll(/href="\/remixcn\/([^"]*)"/g)].map((m) => m[1])
const navTitles = [...navHtml.matchAll(/<span>([^<]*)<\/span>/g)].map((m) => m[1].toLowerCase())
const registryHtml = readFileSync(join(SITE, 'docs/registry/index.html'), 'utf8')
const sectionIds = [...registryHtml.matchAll(/<h2[^>]*id="([^"]+)"/g)].map((m) => m[1]).filter((id) => !id.endsWith("-title"))
const status = async (path) => { const r = await fetch(`http://localhost:4741/remixcn/${path}`, { redirect: 'manual' }); return r.status }
const rows = []
for (const r of inv.filter((x) => x.cat === 'missing')) {
  const m = r.route.match(/^\/docs\/(components|ai-elements)\/(base|radix|aria)\/(.+)$/)
  let candidates = [], catalogResult = '', name = '', title = ''
  if (m && m[1] === 'components') {
    name = m[3]; candidates = [`docs/components/${name}/`]
    const e = catalog.entries.find((x) => x.name === name)
    title = e?.title ?? name
    catalogResult = e ? `catalog entry \`${e.name}\` (${e.kind}, batch ${e.batch}, target \`${e.target}\`); registry.json item ${registry.items.some((i) => i.name === name) ? 'ships' : 'absent'}` : 'no catalog entry'
  } else if (m && m[1] === 'ai-elements') {
    const p = catalog.patterns.find((x) => x.docs === `https://ui.shadcn.com${r.route}`)
    name = p?.name ?? m[3]; title = p?.title ?? m[3]
    candidates = [`docs/components/${name}/`, `docs/ai-elements/${m[3]}/`]
    catalogResult = p ? `catalog pattern \`${p.name}\` (batch ${p.batch}, target \`${p.target}\`); registry.json item ${registry.items.some((i) => i.name === p.name) ? 'ships' : 'absent'}` : 'no catalog pattern'
  } else if (r.route === '/docs/ai-elements') { name = 'ai-elements'; title = 'AI Elements'; candidates = ['docs/ai-elements/']; catalogResult = `catalog \`aiElements\` index lists ${catalog.aiElements.docsPages} pages, \`patterns\` has ${catalog.patterns.length}` }
  else if (r.route === '/docs/forms') { name = 'form'; title = 'Form'; candidates = ['docs/components/form/', 'docs/forms/']; const e = catalog.entries.find((x) => x.name === 'form'); catalogResult = e ? `catalog entry \`form\` (${e.kind}, docs ${e.docs}); registry.json item ${registry.items.some((i) => i.name === 'form') ? 'ships' : 'absent'}` : 'no entry' }
  else if (r.route === '/llms.txt') { name = 'llms.txt'; title = 'llms.txt'; candidates = ['llms.txt']; catalogResult = 'not a catalog item' }
  else if (r.route === '/docs/rtl') { name = 'rtl'; title = 'RTL'; candidates = ['docs/rtl/']; const e = catalog.entries.find((x) => x.name === 'direction'); catalogResult = `no RTL guide in the catalog; related entry \`direction\` ${e ? 'exists and has its page' : 'absent'}` }
  else if (r.route.startsWith('/docs/registry/')) { name = r.route.split('/').pop(); title = name; candidates = [`docs/registry/${name}/`]; catalogResult = `not a catalog item; Registry page sections at the pinned build: ${sectionIds.join(', ')}` }
  const checks = []
  for (const c of candidates) checks.push({ path: c, http: await status(c), inBuild: routes.includes(c), inNav: navLinks.includes(c) })
  const navTitle = navTitles.includes(String(title).toLowerCase())
  rows.push({ route: r.route, note: r.note, name, title, checks, navTitle, catalog: catalogResult, pr168: pr168.includes(name) })
}
writeFileSync('out/data/missing-checks.json', JSON.stringify({ at: new Date().toISOString(), build: '4f06b0d', builtRoutes: routes.length, navLinks: navLinks.length, rows }, null, 1))
for (const r of rows) console.log(r.route, r.checks.map((c) => `${c.path}:${c.http}:${c.inBuild}:${c.inNav}`).join(' '), r.navTitle, r.pr168, '|', r.catalog.slice(0, 90))
console.log('built routes', routes.length, 'nav links', navLinks.length)
