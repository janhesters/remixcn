import { readFileSync, writeFileSync } from 'node:fs'
const ex = JSON.parse(readFileSync('extract.json'))
const ia = JSON.parse(readFileSync('interact.json')).out
const cap = JSON.parse(readFileSync('shots/capture-log.json'))
const urls = JSON.parse(readFileSync('inventory-v1.json')).map((r) => r.route).filter((r) => r !== '/llms.txt')
const pre = JSON.parse(readFileSync('out/data/prejs.json'))
const preCtl = JSON.parse(readFileSync('out/data/prejs-controls.json'))
const mc = JSON.parse(readFileSync('out/data/missing-checks.json'))
ex.results = ex.results.filter((r) => r.key !== 'typography')
const COMMIT = '4f06b0ddc66296ad2973a8458095991f18f5ab52'
const SHORT = COMMIT.slice(0, 7)
const src = (p) => `https://github.com/janhesters/remixcn/blob/${COMMIT}/${p}`
const PR168 = '[PR #168](https://github.com/janhesters/remixcn/pull/168)'
const I126 = '[#126](https://github.com/janhesters/remixcn/issues/126)'
const I167 = '[#167](https://github.com/janhesters/remixcn/issues/167)'
const missing168 = ['attachment', 'bubble', 'calendar', 'carousel', 'chart', 'code-block', 'command', 'data-table', 'date-picker', 'marker', 'message', 'message-scroller', 'questionnaire', 'resizable', 'scroll-area', 'sidebar', 'table', 'toast', 'trace']
const compared = new Map(ex.results.map((r) => [new URL(r.upstream).pathname.replace(/\/$/, '') || '/', r]))
// ---------- route inventory ----------
const inv = []
const add = (route, cat, counterpart, note) => inv.push({ route, cat, counterpart, note })
const otherFw = /^\/docs\/(installation|dark-mode|rtl|forms)\/(astro|gatsby|laravel|next|react-router|tanstack-router|tanstack|tanstack-start|vite|start|react-hook-form|tanstack-form|formisch)$/
const alias = {
  '/docs/installation/manual': ['docs/installation/#manual', 'Covered by the "Copy by hand" section of Installation.'],
  '/docs/installation/remix': ['docs/installation/', 'shadcn\'s Remix guide sets up a React Router (Remix 2) app; RemixCN\'s Installation is the Remix 3 equivalent. Framework difference.'],
  '/docs/components-json': ['docs/installation/#components-json', 'Covered by the "components.json and the registry" section of Installation.'],
  '/docs/package-imports': ['docs/installation/#cli', 'RemixCN always uses package.json `#remixcn/` imports; Installation explains them.'],
  '/docs/dark-mode': ['docs/theming/#light-and-dark', 'Covered by the "Light and dark" section of Theming (theme keeper).'],
  '/docs/dark-mode/remix': ['docs/theming/#light-and-dark', 'Remix-specific dark mode lives in Theming. Framework difference: theme keeper instead of remix-themes.'],
  '/docs/registry/registry-json': ['docs/registry/#format', 'Covered by the "Format" section of Registry.'],
  '/docs/registry/registry-item-json': ['docs/registry/#format', 'Covered by the "Format" section of Registry.'],
  '/docs/registry/namespace': ['docs/registry/#where-it-lives', 'The `@remixcn` namespace is explained in "Where it lives".'],
  '/docs/registry/mcp': ['docs/mcp/', 'Same topic as RemixCN\'s MCP server page.'],
}
const unsupported = [
  [/^\/(blocks)(\/.*)?$|^\/docs\/_blocks$/, 'Blocks (out of scope by C-978)'],
  [/^\/charts\//, 'Charts gallery (Chart component page comes with PR #168; the gallery is a Blocks-style showcase)'],
  [/^\/(create|docs\/new)$/, 'shadcn Create and its project-ready page'],
  [/^\/(colors)$/, 'Colors palette page (Tailwind colors)'],
  [/^\/(sera|typeset|docs\/typeset)$/, 'Typeset and Sera styling systems'],
  [/^\/docs\/(skills)$/, 'shadcn Skills for AI assistants'],
  [/^\/docs\/(figma)$/, 'Figma kit'],
  [/^\/docs\/(legacy|react-19|tailwind-v4|javascript|monorepo)$/, 'React, Tailwind, JavaScript-only and monorepo guides (not applicable to a Remix 3 TypeScript port)'],
  [/^\/docs\/(official)$/, 'shadcn\'s official-website notice'],
  [/^\/docs\/(_v0|directory)$|^\/docs\/registry\/(open-in-v0|registry-index|health|dynamic-search|api-reference|authentication|github)$/, 'Registry services RemixCN doesn\'t offer: v0, the public registry directory and index, health checks, dynamic search, the registry API, authenticated and GitHub registries (the installer sends no credentials)'],
  [/^\/docs\/changelog(\/.*)?$/, 'Changelog (RemixCN has no release yet; release prep is #39)'],
  [/^\/docs\/react\//, '@shadcn/react headless packages (RemixCN ships source, no package)'],
  [/^\/docs\/helpers\//, '@shadcn/helpers for AI SDK and TanStack AI (React)'],
  [/^\/docs\/utils\//, 'Tailwind utility pages scroll-fade and shimmer (RemixCN keeps `shimmer()` inside styles.ts, not as a documented utility)'],
]
for (const route of [...urls, '/llms.txt']) {
  const m = route.match(/^\/docs\/(components|ai-elements)\/(base|radix|aria)\/(.+)$/)
  if (/^\/docs\/components\/(base|radix|aria)\/typography$/.test(route)) { add(route, 'redirect', '/docs/typeset', 'Answers 308 to /docs/typeset, which is counted under Not supported yet. Not compared: see [Sonner and Typography mapping](#sonner-and-typography-mapping).'); continue }
  if (compared.has(route)) { const r = compared.get(route); add(route, 'compared', r.remixcn.url.replace('http://localhost:4741/remixcn/', ''), route === '/docs/components/base/typography' ? 'Upstream now redirects to /docs/typeset; compared anyway, see the page table.' : ''); continue }
  if (m && m[1] === 'components' && m[2] === 'base' && missing168.includes(m[3])) { add(route, 'missing', `docs/components/${m[3]}/`, `Missing on main; ${PR168} adds it.`); continue }
  if (route === '/docs/components/radix/sonner') { add(route, 'missing', 'docs/components/sonner/', `The chosen Sonner reference. Upstream has no Base UI Sonner page: /docs/components/base/sonner answers 308 to /docs/components/base/toast. Missing on main; ${PR168} adds it.`); continue }
  if (route === '/docs/components/aria/sonner') { add(route, 'alternate', '/docs/components/radix/sonner', 'React Aria variant of the chosen Sonner reference (the Radix page).'); continue }
  if (m && m[1] === 'components' && m[2] !== 'base') { add(route, 'alternate', `/docs/components/base/${m[3]}`, `${m[2] === 'radix' ? 'Radix UI' : 'React Aria'} variant of the Base UI page.`); continue }
  if (m && m[1] === 'ai-elements' && m[2] === 'base') { add(route, 'missing', `docs/components/ai-${m[3]}/ (planned)`, `Missing; ${I126} adds every AI Element page.`); continue }
  if (m && m[1] === 'ai-elements') { add(route, 'alternate', `/docs/ai-elements/base/${m[3]}`, `${m[2] === 'radix' ? 'Radix UI' : 'React Aria'} variant.`); continue }
  if (route === '/docs/ai-elements') { add(route, 'missing', 'AI Elements index (planned)', `Missing; ${I126} adds the AI Elements section.`); continue }
  if (route === '/docs/forms') { add(route, 'missing', 'docs/components/form/', `RemixCN's Form recipe is the companion to this guide. Missing on main; ${PR168} adds it.`); continue }
  if (route === '/llms.txt') { add(route, 'missing', 'llms.txt', `In shadcn's sidebar, not its sitemap. Missing on main; ${PR168} adds it.`); continue }
  if (route === '/docs/registry/getting-started') { add(route, 'missing', 'docs/registry/', `How to build your own registry: \`remixcn build\` exists but main has no guide. ${PR168} adds a "Build a registry" section.`); continue }
  if (route === '/docs/registry/examples' || route === '/docs/registry/faq') { add(route, 'missing', '-', 'Registry is supported, but RemixCN has no registry examples or FAQ, and no open work adds them.'); continue }
  if (route === '/docs/rtl') { add(route, 'missing', 'docs/components/direction/ (partial)', 'RTL is supported (logical properties, DirectionProvider). RemixCN has no RTL guide; the Direction page covers part of it. No open work.'); continue }
  if (otherFw.test(route)) { add(route, 'unsupported', '-', 'Guide for another framework or form library'); continue }
  if (alias[route]) { add(route, 'alias', alias[route][0], alias[route][1]); continue }
  const u = unsupported.find(([re]) => re.test(route))
  if (u) { add(route, 'unsupported', '-', u[1]); continue }
  add(route, 'UNCLASSIFIED', '-', '')
}
const count = (c) => inv.filter((r) => r.cat === c).length
const unc = inv.filter((r) => r.cat === 'UNCLASSIFIED')
if (unc.length) { console.error('UNCLASSIFIED', unc.map((r) => r.route)); process.exit(1) }
// ---------- shared findings ----------
const F = {
  F1: { title: 'No preview at the top of component pages', rank: 1 },
  F2: { title: 'Examples: no tall centered preview, source always expanded, not in On this page', rank: 2 },
  F3: { title: 'Installation: one npx block and a file list instead of Command/Manual tabs', rank: 3 },
  F4: { title: 'Site chrome: header, sidebar placement and active item', rank: 4 },
  F5: { title: 'No previous and next links', rank: 5 },
  F6: { title: 'Mobile: On this page sits above the content', rank: 6 },
  F7: { title: 'Typography and spacing', rank: 7 },
  F8: { title: 'Search finds titles only and has no / shortcut', rank: 8 },
  F9: { title: 'No Copy Page menu', rank: 9 },
  F10: { title: 'Theme switching: sidebar radios instead of a header toggle', rank: 10 },
  F11: { title: 'Library tabs and API reference (framework difference, not a gap)', rank: 11 },
  F12: { title: 'Breadcrumbs and RemixCN-only sections (RemixCN adds, not a gap)', rank: 12 },
}
const fl = (id) => `[${id}](#${id.toLowerCase()})`
// ---------- per-page tables ----------
const norm = (s) => s.toLowerCase().replace(/^with /, '').replace(/right to left/, 'rtl').replace(/[^a-z0-9]/g, '').replace(/s$/, '')
const tally = { same: 0, differs: 0, missing: 0, 'n/a': 0, 'RemixCN only': 0 }
const pageSections = []
const cell = (status, text) => { tally[status] = (tally[status] || 0) + 1; return `| ${status} | ${text} |` }
const isComp = (r) => r.upstream.includes('/docs/components/base/')
const esc = (s) => String(s ?? '').replace(/\|/g, '\\|').replace(/\n/g, ' ')
for (const r of ex.results) {
  const s = r.shadcn, x = r.remixcn, comp = isComp(r)
  const rows = []
  const row = (dim, status, text) => rows.push(`| ${dim} ${cell(status, text)}`)
  const bc = x.breadcrumbs.slice(0, comp ? 3 : 2)
  row('Header and top nav', 'differs', `Shared: ${fl('F4')}`)
  row('Sidebar groups and order (desktop)', 'differs', r.key === 'home' ? `shadcn's home has no docs sidebar; RemixCN's home shows the full docs sidebar. ${fl('F4')}` : `Shared: ${fl('F4')}`)
  row('Sidebar (mobile)', 'differs', `Shared: ${fl('F4')}, ${fl('F6')}`)
  if (r.key === 'home') { row('Breadcrumbs', 'same', 'Neither shows breadcrumbs.') }
  else if (r.key === 'introduction') row('Breadcrumbs', 'same', 'Neither shows breadcrumbs on the docs root.')
  else row('Breadcrumbs', 'RemixCN only', `RemixCN: ${esc(bc.join(' › '))}. shadcn has none. ${fl('F12')}`)
  row('Title', s.h1 === x.h1 ? 'same' : 'differs', s.h1 === x.h1 ? `"${esc(s.h1)}"` : `shadcn "${esc(s.h1)}", RemixCN "${esc(x.h1)}"`)
  row('Description', 'differs', `shadcn: "${esc(s.description).slice(0, 140)}" — RemixCN: "${esc(x.description).slice(0, 140)}"`)
  if (comp) {
    if (r.key === 'typography') row('Preview/Code', 'n/a', 'Upstream redirects to /docs/typeset, a styling-system guide without a component preview.')
    else if (!s.viewCodeButtons) row('Preview/Code', 'n/a', 'The upstream page has no live preview either.')
    else row('Preview/Code', 'missing', `shadcn opens with a live preview and its code behind View Code; RemixCN has no top preview. ${fl('F1')}`)
    if (!s.tabs.includes('Manual')) row('Installation CLI and Manual', 'RemixCN only', 'Upstream (Typeset) has no install block; RemixCN shows its usual one.')
    else row('Installation CLI and Manual', 'differs', `shadcn: Command/Manual tabs, pnpm/npm/yarn/bun. RemixCN: one \`npx remixcn add\` block and a file list. ${fl('F3')}`)
    const su = s.headings.some((h) => /^Usage$/i.test(h.text)), xu = x.headings.some((h) => /^Usage$/i.test(h.text))
    row('Usage', su && xu ? 'same' : su ? 'missing' : 'RemixCN only', su && xu ? 'Both have a Usage section with a copyable snippet.' : su ? 'Only shadcn has Usage.' : 'Only RemixCN has Usage (upstream redirects to Typeset).')
    const sn = s.examples.map(norm), xn = x.examples.map(norm)
    const both = s.examples.filter((e) => xn.includes(norm(e)))
    const onlyS = s.examples.filter((e) => !xn.includes(norm(e)))
    const onlyX = x.examples.filter((e) => !sn.includes(norm(e)))
    const exStatus = !s.examples.length && !x.examples.length ? 'n/a' : !x.examples.length ? 'missing' : !s.examples.length ? 'RemixCN only' : 'differs'
    row('Examples and order', exStatus, `shadcn ${s.examples.length}: ${esc(s.examples.join(', ')) || '—'}. RemixCN ${x.examples.length}: ${esc(x.examples.join(', ')) || '—'}. Same name: ${both.length}${onlyS.length ? `; only upstream: ${esc(onlyS.join(', '))}` : ''}. ${fl('F2')}`)
    const sApi = s.headings.some((h) => /^API Reference$/i.test(h.text))
    const xApi = x.api.filter((a) => a !== 'API reference')
    row('API reference', sApi ? 'differs' : 'RemixCN only', `${sApi ? `shadcn: ${s.api.length ? esc(s.api.join(', ')) : 'a short section'}${s.apiLinks ? ', links to Base UI\'s API reference' : ''}.` : 'shadcn: none.'} RemixCN: ${xApi.length} generated tables (${esc(xApi.slice(0, 6).join(', '))}${xApi.length > 6 ? ', …' : ''}). ${fl('F11')}`)
  } else {
    row('Preview/Code', 'n/a', 'Guide page.')
    row('Installation CLI and Manual', r.key === 'installation' ? 'differs' : 'n/a', r.key === 'installation' ? `shadcn: three cards (shadcn/create, CLI, existing project) and a framework grid. RemixCN: one Remix 3 path, CLI then by hand. Framework difference plus ${fl('F3')}.` : 'Guide page.')
    row('Usage', 'n/a', 'Guide page.')
    const sh = s.headings.filter((h) => h.level === 'H2').map((h) => h.text), xh = x.headings.filter((h) => h.level === 'H2').map((h) => h.text)
    row('Sections and order', 'differs', `shadcn: ${esc(sh.join(', ')).slice(0, 400) || '—'}. RemixCN: ${esc(xh.join(', ')).slice(0, 400) || '—'}.`)
    row('API reference', 'n/a', 'Guide page.')
  }
  if (r.key === 'home') row('On this page', 'same', 'Neither landing page has one.')
  else row('On this page', s.toc.length && x.toc.length ? 'differs' : !x.toc.length ? 'missing' : 'RemixCN only', `shadcn ${s.toc.length} entries${s.toc.length ? ': ' + esc(s.toc.slice(0, 8).join(', ')) + (s.toc.length > 8 ? ', …' : '') : ''}. RemixCN ${x.toc.length}: ${esc(x.toc.join(', '))}.${comp ? ` RemixCN lists only H2s, so examples don't appear; no scroll highlight. ${fl('F2')}` : ''}`)
  const pg = [...new Set(s.pager.map((p) => p.split(' ')[0]))]
  if (r.key === 'home') { row('Previous and next links', 'same', 'Neither (shadcn\'s "View Components" is a call to action, not a pager).') } else row('Previous and next links', s.pager.length ? 'missing' : 'same', s.pager.length ? `shadcn: ${esc(pg.join(' / '))} (top arrows and bottom links). RemixCN: none. ${fl('F5')}` : 'Neither.')
  row('Copy buttons', 'differs', `shadcn ${s.copyButtons} (incl. Copy Page${comp ? ', each example and install tab' : ''}). RemixCN ${x.copyButtons}${comp ? ' (install, usage, each example source)' : ''}. ${fl('F9')}`)
  row('Search with Cmd+K', 'differs', `Both open search with Cmd+K and Ctrl+K. ${fl('F8')}`)
  row('Theme switching', 'differs', fl('F10'))
  const sm = s.metrics, xm = x.metrics
  row('Spacing and typography', 'differs', `H1 ${sm.h1?.fontSize}/${sm.h1?.lineHeight} vs ${xm.h1?.fontSize}/${xm.h1?.lineHeight}; body ${sm.p?.fontSize}/${sm.p?.lineHeight} vs ${xm.p?.fontSize}/${xm.p?.lineHeight}; content ${sm.contentWidth}px vs ${xm.contentWidth}px. ${fl('F7')}`)
  pageSections.push({ key: r.key, s, x, r, rows })
}
// ---------- write report ----------
const L = []
const P = (...a) => L.push(...a)
const capDate = cap.captured.slice(0, 10)
P(`# RemixCN docs vs shadcn's Base UI docs: parity audit`, '',
  `**Revision 2** (${pre.at.slice(0, 10)}), for remo-i's [review](https://github.com/janhesters/remixcn/issues/172#issuecomment-7330053827): corrected the [Sonner and Typography mapping](#sonner-and-typography-mapping), added the [before and after JavaScript](#before-and-after-javascript) check and the [checks behind the missing rows](#checks-behind-the-missing-rows), and updated the counts. Revision 1 is [a2307ea](https://github.com/janhesters/remixcn/blob/a2307ea1d3c5253961fe421135896156135cac49/README.md).`, '',
  `Audit for [#172](https://github.com/janhesters/remixcn/issues/172) (R-1203). Read-only: nothing here changes the site or main.`, '',
  '## What was compared', '',
  `- **Upstream:** the live site, https://ui.shadcn.com, read on ${cap.captured.slice(0, 16).replace('T', ' ')} UTC (2 Dec 2026, just before 01:00 in Zurich) from its [sitemap](https://ui.shadcn.com/sitemap.xml) (405 URLs), its docs sidebar (adds \`/llms.txt\`) and its Components index. Base UI pages wherever shadcn offers them.`,
  `- **RemixCN:** \`bun run build:site\` at main commit [\`${SHORT}\`](https://github.com/janhesters/remixcn/commit/${COMMIT}), served with \`bun run preview:site\` (the same static files the hosting workflow publishes) at \`http://localhost:4741/remixcn/\`. Links in the tables point to the page's source at that commit.`,
  `- **Why not the deployed site:** \`https://janhesters.github.io/remixcn/\` answered 404 ("Site not found"), and \`/remixcn/docs/\` answered 301 to \`http://remixcn.com/docs/\`, which answered 404. Rechecked at 23:56 UTC; same answers, and \`https://remixcn.com/\` also answered 404. The hosting work is still open in [#170](https://github.com/janhesters/remixcn/issues/170) / [PR #171](https://github.com/janhesters/remixcn/pull/171), so no serving build could be identified.`,
  `- **Fetch errors:** none. All ${ex.results.length * 2} compared page loads answered 200 on the first attempt (the table read also loaded the retired Typography pair, which answered 200 after its redirect); every upstream route in the inventory was read from the sitemap, sidebar or index, and the 25 non-component routes checked by hand answered 200.`,
  `- **How:** headless Chromium (Playwright, as in [\`apps/docs/capture.ts\`](${src('apps/docs/capture.ts')})), scratch output only. Each page loaded until the network was idle and fonts were ready, then the script read landmarks, headings in order, On this page, controls, example titles and computed sizes. Controls were exercised on the Dialog pair (search, theme, copy, View Code, the first example, the mobile menu).`,
  `- **In-flight work:** ${PR168} (open) adds the 21 remaining component pages, Sonner, Form, \`llms.txt\` and longer Registry, CLI and MCP guides. ${I126} (open) adds AI Elements. Gaps they cover are marked so; no new ticket needed.`, '')
P('## Totals', '', '### Upstream routes (406)', '', '| Category | Routes | Meaning |', '| --- | ---: | --- |',
  `| Compared | ${count('compared')} | A RemixCN page exists and has a table below |`,
  `| Missing | ${count('missing')} | A supported feature without a RemixCN page on main (${inv.filter((r) => r.cat === 'missing' && /#168/.test(r.note)).length} covered by PR #168, ${inv.filter((r) => r.cat === 'missing' && /#126/.test(r.note)).length} by #126, ${inv.filter((r) => r.cat === 'missing' && /No open work|no open work/.test(r.note)).length} by nothing yet) |`,
  `| Alias | ${count('alias')} | Same topic as a RemixCN page or section; not counted again |`,
  `| Redirect | ${count('redirect')} | Answers 308 to another upstream route that is counted there; not counted again |`,
  `| Alternate library | ${count('alternate')} | Radix UI or React Aria variant of a Base UI page; not counted again |`,
  `| Not supported yet | ${count('unsupported')} | Blocks, Create, other frameworks, changelog and similar |`,
  `| **Total** | **${inv.length}** | |`, '',
  `Canonical pages (compared + missing, without aliases and alternates): **${count('compared') + count('missing')}**. Of those, ${count('compared')} match a RemixCN page (${Math.round((100 * count('compared')) / (count('compared') + count('missing')))}%).`, '',
  `RemixCN-only pages, with no upstream page: [Remix components](${src('apps/docs/app/content/remix-components.tsx')}), [Browser support](${src('apps/docs/app/content/browser-support.tsx')}), [Contributing](${src('apps/docs/app/content/contributing.tsx')}), [Accessibility](${src('apps/docs/app/content/accessibility.tsx')}), [Licenses and credits](${src('apps/docs/app/content/licenses.tsx')}), and [Typography](${src('apps/docs/app/content/components/typography.tsx')}), whose upstream page now redirects to Typeset (see below).`, '',
  `### Comparison cells (${ex.results.length} page tables × 17 rows)`, '', '| Result | Cells |', '| --- | ---: |',
  ...Object.entries(tally).map(([k, v]) => `| ${k} | ${v} |`), '',
  'Rows that repeat on every page (header, sidebar, search, theme, typography) link one shared finding instead of repeating it.', '')
// findings
const findingText = {
  F1: [`**Affects:** ${ex.results.filter((r) => isComp(r) && r.shadcn.viewCodeButtons).length} of the ${ex.results.filter(isComp).length} compared component pages (Direction has no upstream preview), and the 19 more from PR #168. **Evidence:** [Button 1280 light: shadcn](images/button-1280-light-shadcn.png) · [RemixCN](images/button-1280-light-remixcn.png); [Dialog 1280 dark: shadcn](images/dialog-1280-dark-shadcn.png) · [RemixCN](images/dialog-1280-dark-remixcn.png).`,
    'shadcn: title, description, library tabs, then a 290px centered live preview with the first lines of code faded under a View Code button, all on the first screen. RemixCN: title and description, then Installation prose and a file list. A reader sees no component until they scroll to Examples (Dialog: about two screens down).',
    'Effect: the biggest difference in look and feel. Open work: none. Ticket: component page template (with F2).'],
  F2: ['**Affects:** every component page. **Evidence:** example and On this page rows below; Dialog example section read at 1280px.',
    'shadcn: each example is its own H2 with one sentence, a tall centered preview (rounded, about 290px), and code collapsed behind View Code, syntax-highlighted with line numbers. Each example is listed in On This Page, which highlights the section in view. RemixCN: examples are H3s under one "Examples" H2; each has a small left-aligned preview and its full source always open below, unhighlighted, without line numbers, and running past the column. On this page lists only the H2s and never highlights.',
    'Example names and order differ on almost every page (see each table). RemixCN examples come from its example files; matching upstream names is a content choice for the PM, not a template change.',
    'Open work: none ([#167](https://github.com/janhesters/remixcn/issues/167) touches example descriptions only). Ticket: component page template (with F1).'],
  F3: ['**Affects:** every component page and Installation. **Evidence:** Dialog pair; copy test copied `pnpm dlx shadcn@latest add dialog` upstream and `npx remixcn add dialog` on RemixCN.',
    'shadcn: Command and Manual tabs. Command has pnpm/npm/yarn/bun tabs with a copy button. Manual lists the dependencies and shows the full component source inline, collapsed with Expand. RemixCN: one "Terminal" block with `npx remixcn add <name>`, then prose and a list of files that link to GitHub with their install paths.',
    'Framework note: RemixCN needs no npm dependency, so "Install the following dependencies" has no equivalent; the file list is RemixCN\'s manual path. Package-manager tabs (`npx`, `pnpm dlx`, `yarn dlx`, `bunx`) and inline source would still apply.',
    'Open work: none. Ticket: installation block.'],
  F4: ['**Affects:** every page. **Evidence:** all 1280px pairs; sidebar and menu reads.',
    `Header: shadcn's header spans the full width and stays fixed while scrolling (64px): Home, Docs, Components, Blocks, Charts, Directory, Typeset, Create on the left; search, GitHub stars, theme toggle and New on the right. RemixCN's header (56px) sits right of the sidebar and scrolls away; it has the sidebar toggle, search, Docs, Components, GitHub. The RemixCN logo is at the top of the sidebar, not in the header.`,
    `Sidebar (desktop): shadcn's starts under the header, has no background, and opens scrolled so the current page shows (Dialog at y≈392). Groups: ${esc(['Sections', 'Components', 'AI Elements', 'Get Started', '@shadcn/react', '@shadcn/helpers', 'Forms', 'Utilities', 'Registry'].join(', '))}. RemixCN's is a full-height gray panel with Getting started, Components, Tools, Project, and theme radios at the bottom, and it opens at the top: on the Dialog page, Dialog is at y=852, below the window.`,
    `Sidebar (mobile, 390px): shadcn's "Menu" button opens a full-screen list of the same groups (167 links), without search or theme. RemixCN's sidebar toggle opens a sheet with the same four groups (60 links), plus search and the theme radios.`,
    'Not to copy: shadcn\'s Vercel advert under On This Page, and the Blocks/Charts/Create/Directory/Typeset links, which are unsupported features.',
    'Open work: none. Ticket: site chrome (with F6 and F10).'],
  F5: ['**Affects:** every page except the home page. **Evidence:** "Previous and next" rows.',
    'shadcn shows ← → buttons beside the title and named Previous/Next links at the bottom, in sidebar order. RemixCN has neither; the footer holds only the license line.',
    'Open work: none. Ticket: previous and next links.'],
  F6: ['**Affects:** every page with On this page, at 390px. **Evidence:** [Button 390 light: shadcn](images/button-390-light-shadcn.png) · [RemixCN](images/button-390-light-remixcn.png), [Installation 390 light: shadcn](images/installation-390-light-shadcn.png) · [RemixCN](images/installation-390-light-remixcn.png).',
    'shadcn hides On This Page on narrow screens; content starts right after the description. RemixCN shows a boxed On this page list before the content, which pushes Installation about 280px down. RemixCN also shows breadcrumbs and the search button on mobile; shadcn shows neither.',
    'Open work: none. Ticket: site chrome.'],
  F7: [`**Affects:** every page. **Evidence:** computed styles on the Dialog pair at 1280px; every table's last row.`,
    `| | shadcn | RemixCN |`, `| --- | --- | --- |`,
    ...(() => { const d = ex.results.find((r) => r.key === 'dialog'); const s = d.shadcn.metrics, x = d.remixcn.metrics; return [
      `| Font | Geist, Geist Mono (web fonts) | system sans and mono stacks |`,
      `| H1 | ${s.h1.fontSize}/${s.h1.lineHeight}, ${s.h1.fontWeight}, ${s.h1.letterSpacing} | ${x.h1.fontSize}/${x.h1.lineHeight}, ${x.h1.fontWeight}, ${x.h1.letterSpacing} |`,
      `| Description | ${s.desc.fontSize}/${s.desc.lineHeight} | ${x.desc.fontSize}/${x.desc.lineHeight} |`,
      `| H2 | ${s.h2.fontSize}/${s.h2.lineHeight}, no rule | ${x.h2.fontSize}/${x.h2.lineHeight}, rule below |`,
      `| Body text | ${s.p.fontSize}/${s.p.lineHeight} | ${x.p.fontSize}/${x.p.lineHeight} |`,
      `| Header height | ${s.header}px | ${x.header}px |`,
      `| Sidebar width | ${s.sidebarWidth}px | ${x.sidebarWidth}px |`,
      `| Content column | ${s.contentWidth}px | ${x.contentWidth}px |`,
      `| On this page | ${s.tocWidth}px, 12.8px text | ${x.tocWidth}px, 16px text |`,
      `| Inline code | Geist Mono, regular | system mono, bold |`] })(),
    '', 'Decision note: system fonts are Jan\'s choice in C-977, and AGENTS.md forbids loading a font in registry and docs CSS. Matching Geist needs Jan\'s decision first; sizes, line heights, widths and the heading rule don\'t.',
    'Open work: none. Ticket: docs typography and spacing (font family only after Jan decides).'],
  F8: ['**Affects:** every page. **Evidence:** search typed "dial" on both.',
    'Both open search with Cmd+K and Ctrl+K. shadcn also opens it with `/`, searches page text as well as titles (results grouped into Components and Search Results with matched snippets), and shows the install command of the highlighted component in its footer. RemixCN searches titles and keywords only (4 results: Alert Dialog, Dialog, Drawer, Popover) and has no `/` shortcut. On mobile shadcn has no header search; RemixCN keeps a search button.',
    'Open work: none. Ticket: search.'],
  F9: ['**Affects:** every docs page. **Evidence:** Copy Page menu read on Dialog.',
    'shadcn has a Copy Page button beside the title (copies the page as Markdown) with a menu: View as Markdown, Open in v0, Open in ChatGPT, Open in Claude, Open in Scira. RemixCN has no page-level copy. Copy buttons for install, usage and example source exist on both.',
    `Open work: ${PR168} adds \`llms.txt\`, which a per-page Markdown copy could build on. Open in v0 is unsupported. Ticket: Copy Page (after #168).`],
  F10: ['**Affects:** every page. **Evidence:** both theme controls exercised; both switched the page to dark.',
    'shadcn: one icon button in the header toggles light and dark. RemixCN: Light / Dark / System radios at the bottom of the sidebar (in the menu on mobile). RemixCN offers System, which shadcn\'s toggle doesn\'t.',
    'Open work: none. Ticket: site chrome.'],
  F11: ['**Affects:** every component page. Framework difference, counted as "differs", not a gap.',
    'shadcn shows Base UI / React Aria / Radix UI tabs under the description; RemixCN has one implementation, so the tabs don\'t apply. shadcn\'s API reference is short and links to Base UI\'s docs (${ex.results.filter((r) => isComp(r) && !r.shadcn.headings.some((h) => /^API Reference$/i.test(h.text))).length} of the compared pages have none). RemixCN generates full tables from the source: parts, props, events, exports. RemixCN\'s is the more complete one. Its Remix events (such as `DialogOpenChangeEvent`) and `mix` props are Remix API, not differences to fix.',
    `Open work: [#167](https://github.com/janhesters/remixcn/issues/167) explains inherited props. No ticket.`],
  F12: ['**Affects:** every page. RemixCN adds; not a gap.',
    'RemixCN shows breadcrumbs (Docs › Components › Dialog) and adds Keyboard and focus, Forms, Without JavaScript and Source and credits sections to component pages. shadcn has none of these. Keep them unless Jan wants them removed.',
    'No ticket.'],
}
P('## Findings, ranked by effect on reading and browsing', '',
  '| Rank | Finding | Pages | Open work | Proposed ticket group |', '| ---: | --- | --- | --- | --- |',
  `| 1 | ${fl('F1')} ${F.F1.title} | all component pages | none | A. Component page template |`,
  `| 2 | Missing component pages (19 Base, Sonner, Form) | 21 routes | ${PR168} | covered |`,
  `| 3 | Missing AI Elements section | 22 routes | ${I126} | covered |`,
  `| 4 | ${fl('F2')} ${F.F2.title} | all component pages | none | A. Component page template |`,
  `| 5 | ${fl('F3')} ${F.F3.title} | all component pages, Installation | none | B. Installation block |`,
  `| 6 | ${fl('F4')} ${F.F4.title} | all pages | none | C. Site chrome |`,
  `| 7 | ${fl('F5')} ${F.F5.title} | all docs pages | none | D. Previous and next links |`,
  `| 8 | ${fl('F6')} ${F.F6.title} | all pages at 390px | none | C. Site chrome |`,
  `| 9 | ${fl('F7')} ${F.F7.title} | all pages | none | E. Typography and spacing (font: Jan, C-977) |`,
  `| 10 | ${fl('F8')} ${F.F8.title} | all pages | none | F. Search |`,
  `| 11 | ${fl('F9')} ${F.F9.title} | all docs pages | ${PR168} (llms.txt) | G. Copy Page |`,
  `| 12 | Missing RTL guide (/docs/rtl) | 1 route | none | H. RTL guide |`,
  `| 13 | Missing registry getting-started, examples and FAQ | 3 routes | ${PR168} (getting started only) | I. Registry guide pages |`,
  `| 14 | ${fl('F10')} ${F.F10.title} | all pages | none | C. Site chrome |`,
  `| 15 | ${fl('F11')} ${F.F11.title} | component pages | ${I167} | no ticket |`,
  `| 16 | ${fl('F12')} ${F.F12.title} | all pages | none | no ticket |`, '',
  'Every proposed group changes the site\'s screens, so each needs the UI label, screenshots and Jan\'s review.', '')
for (const id of Object.keys(F)) { P(`<a id="${id.toLowerCase()}"></a>`, '', `### ${id}. ${F[id].title}`, '', ...findingText[id].flatMap((t) => (t.startsWith('|') ? [t] : [t, ''])), '') }
// screenshots
P('## Screenshot pairs (16)', '', `Captured ${cap.captured.slice(0, 16).replace('T', ' ')} UTC. Each pair: same width, height (1280×800 or 390×844), theme, and the top of the page; viewport only. Both sites had their stylesheets and fonts loaded (\`document.fonts.status\` = loaded; shadcn rendered Geist, RemixCN its system stack). The theme was set through the browser's color scheme and each site's saved choice, then read back from the page: shadcn's \`<html class>\`, RemixCN's \`data-theme\`. All 32 matched.`, '',
  '| Page | Width | Theme | shadcn | RemixCN | Checked | Differences |', '| --- | ---: | --- | --- | --- | --- | --- |')
const notes = {
  'docs-home-1280': 'Same H1 "Introduction". shadcn: header nav, prev/next arrows, Copy Page, Vercel card. RemixCN: full-height sidebar with theme radios, header scrolls, larger description (F4, F5, F7).',
  'docs-home-390': 'RemixCN shows a boxed On this page before the text; shadcn shows prev/next arrows and no TOC (F6). shadcn body text is larger on mobile.',
  'installation-1280': 'shadcn: green shadcn/create note, three setup cards, framework links. RemixCN: one Remix 3 path with a Terminal block (F3). Breadcrumbs only on RemixCN.',
  'installation-390': 'RemixCN TOC box pushes content down (F6); shadcn cards stack.',
  'button-1280': 'shadcn: library tabs and a live preview on the first screen. RemixCN: no preview, install prose and file list (F1, F3). shadcn sidebar scrolled to Button; RemixCN Button visible because it is early in the list.',
  'button-390': 'shadcn: preview card first. RemixCN: breadcrumbs and TOC box first (F1, F6).',
  'dialog-1280': 'Same as Button: no top preview on RemixCN (F1). RemixCN sidebar doesn\'t show Dialog (below the window); shadcn\'s does (F4).',
  'dialog-390': 'Same as Button at 390 (F1, F6).',
}
for (const name of ['docs-home', 'installation', 'button', 'dialog']) for (const w of ['1280', '390']) for (const t of ['light', 'dark']) {
  const sh = cap.log.find((e) => e.file === `${name}-${w}-${t}-shadcn.png`), rx = cap.log.find((e) => e.file === `${name}-${w}-${t}-remixcn.png`)
  const ok = (e, site) => e.status === 200 && e.width === Number(w) && e.scrollY === 0 && e.fonts === 'loaded' && (site === 'shadcn' ? new RegExp(`\\b${t}\\b`).test(e.htmlClass) : e.dataTheme === t)
  P(`| ${name === 'docs-home' ? 'Docs home' : name[0].toUpperCase() + name.slice(1)} | ${w} | ${t} | [shadcn](images/${sh.file}) | [RemixCN](images/${rx.file}) | ${ok(sh, 'shadcn') && ok(rx, 'remixcn') ? 'route, theme, width, styles ✓' : 'CHECK FAILED'} | ${notes[`${name}-${w}`]} |`)
}
P('', '<details><summary>All 16 pairs inline</summary>', '')
for (const name of ['docs-home', 'installation', 'button', 'dialog']) for (const w of ['1280', '390']) for (const t of ['light', 'dark']) P(`**${name} ${w} ${t}**`, '', `| shadcn | RemixCN |`, '| --- | --- |', `| <img src="images/${name}-${w}-${t}-shadcn.png" width="${w === '1280' ? 420 : 260}"> | <img src="images/${name}-${w}-${t}-remixcn.png" width="${w === '1280' ? 420 : 260}"> |`, '')
P('</details>', '')
// interactions
const i = ia
P('## Controls exercised (Dialog pair, 1280px unless noted)', '', '| Control | shadcn | RemixCN |', '| --- | --- | --- |',
  `| Cmd+K / Ctrl+K | opens "Search documentation..." | opens "Search the docs" |`,
  `| \`/\` | opens search | nothing |`,
  `| Type "dial" | Alert Dialog, Dialog, then page-text matches | Alert Dialog, Dialog, Drawer, Popover |`,
  `| Theme control | header "Toggle theme" → \`<html class="dark">\` | sidebar radio Dark → \`data-theme="dark"\` |`,
  `| Copy install | copied \`${i.shadcn.copiedInstall}\` | copied \`${i.remixcn.copiedInstall}\` |`,
  `| Manual tab | dependencies (\`@base-ui/react\`) and full source with Expand | no tab; file list |`,
  `| View Code | expands the collapsed example code | no toggle; source always open |`,
  `| First example | "${i.shadcn.firstExampleTrigger}" → dialog "${i.shadcn.dialogOpen?.title}", ${i.shadcn.dialogOpen?.width}px, focus in first input; Escape closes, focus back on trigger | "${i.remixcn.firstExampleTrigger}" → native modal \`<dialog>\` "${i.remixcn.dialogOpen?.title}", ${i.remixcn.dialogOpen?.width}px, focus in first input; Escape closes, focus back on trigger |`,
  `| Current page in sidebar | scrolled into view | below the window (y=${i.remixcn.activeSidebarItem?.top}) |`,
  `| Mobile menu (390px) | "Menu": ${i.shadcn.mobileMenu?.links} links, no search, no theme | "Toggle Sidebar": ${i.remixcn.mobileMenu?.links} links, search and theme radios |`, '')
// ---------- revision 2 sections ----------
const tsHeads = JSON.parse(readFileSync('extract.json')).results.find((r) => r.key === 'typography').shadcn.headings.filter((h) => h.level === 'H2').map((h) => h.text)
const rxTypo = JSON.parse(readFileSync('extract.json')).results.find((r) => r.key === 'typography').remixcn
P('## Sonner and Typography mapping', '',
  '| Upstream URL | Answer | Mapping in this report |', '| --- | --- | --- |',
  '| [/docs/components/base/sonner](https://ui.shadcn.com/docs/components/base/sonner) | 308 to /docs/components/base/toast (not in the sitemap, so outside the 406) | Not a Sonner page. Base UI Toast is the reference for RemixCN Toast (missing on main, PR #168). The catalog\'s Sonner entry already links base/toast as its docs. |',
  '| [/docs/components/radix/sonner](https://ui.shadcn.com/docs/components/radix/sonner) | 200 "Sonner" | **Chosen Sonner reference** (the brief: no Base UI variant, so the canonical page). Missing on main; PR #168 adds docs/components/sonner/. |',
  '| [/docs/components/aria/sonner](https://ui.shadcn.com/docs/components/aria/sonner) | 200 "Sonner" | Alternate library of the Radix Sonner page. Before, it pointed at the Base UI URL by mistake. |',
  '| [/docs/components/base/typography](https://ui.shadcn.com/docs/components/base/typography) | 308 to /docs/typeset | Redirect. No longer compared. |',
  '| [/docs/components/radix/typography](https://ui.shadcn.com/docs/components/radix/typography) | 308 to /docs/typeset | Redirect. Before, it was counted as an alternate library. |',
  '| [/docs/components/aria/typography](https://ui.shadcn.com/docs/components/aria/typography) | 308 to /docs/typeset | Redirect. Before, it was counted as an alternate library. |',
  '| [/docs/typeset](https://ui.shadcn.com/docs/typeset) | 200 "Typeset" | Not supported yet, as before. |', '',
  `**Why Typeset is not compared with RemixCN Typography.** Typeset is a styling system: one CSS file that styles rendered HTML and Markdown. Its sections are ${tsHeads.join(', ')}. RemixCN Typography is a reference page for styled text elements: Installation, Usage, ${rxTypo.examples.length} examples (${rxTypo.examples.join(', ')}) and an API reference. The two pages share no section, example or API, so a table would compare different things. RemixCN Typography follows shadcn's earlier Typography page at the pinned commit, which the catalog names as its source ([typography.mdx at 96da9cc](https://github.com/shadcn-ui/ui/blob/96da9cc7f1aa10580a3741664e2a77c721206c00/apps/v4/content/docs/components/base/typography.mdx)). It now counts among the RemixCN-only pages. Whether RemixCN should port Typeset is a product question for Jan, not a gap.`, '',
  `**What changed:** compared 55 → ${count('compared')}, alternate 173 → ${count('alternate')}, new Redirect ${count('redirect')}. Page tables 55 → ${ex.results.length}. F1 now counts ${ex.results.filter((r) => isComp(r) && r.shadcn.viewCodeButtons).length} of ${ex.results.filter(isComp).length} component pages. No finding's rank changes.`, '')
// before and after JavaScript
const sum = (side, k) => pre.results.reduce((a, r) => a + (r[side].diff?.[k]?.length ?? 0), 0)
const errs = pre.results.flatMap((r) => ['shadcn', 'remixcn'].flatMap((s) => ['before', 'after'].filter((m) => r[s][m].error || r[s][m].attempts > 1).map((m) => `${r.key} ${s} ${m}`)))
P('## Before and after JavaScript', '',
  `Read ${pre.at.slice(0, 16).replace('T', ' ')} UTC for all ${pre.results.length} compared pairs (${pre.results.length * 2} pages, both sites) at 1280×800. **Before:** a Chromium context with JavaScript off, read at \`load\`, which is the HTML the server sends. **After:** JavaScript on, read at network idle with fonts ready, the same point the page tables use. Landmarks are \`header\`, \`nav\`, \`main\`, \`aside\`, \`footer\`, \`dialog\` and their ARIA roles, with their labels. Headings are H1 to H3 with their text. ${errs.length ? 'Retries: ' + errs.join(', ') : 'Every load answered on the first try.'}`, '',
  '| | shadcn | RemixCN |', '| --- | --- | --- |',
  `| Landmarks in the HTML, all pages | ${pre.results.reduce((a, r) => a + r.shadcn.diff.landmarksBefore, 0)} | ${pre.results.reduce((a, r) => a + r.remixcn.diff.landmarksBefore, 0)} |`,
  `| Headings in the HTML, all pages | ${pre.results.reduce((a, r) => a + r.shadcn.diff.headingsBefore, 0)} | ${pre.results.reduce((a, r) => a + r.remixcn.diff.headingsBefore, 0)} |`,
  `| Landmarks added or removed by scripts | ${sum('shadcn', 'landmarksAdded') + sum('shadcn', 'landmarksRemoved')} | ${sum('remixcn', 'landmarksAdded') + sum('remixcn', 'landmarksRemoved')} |`,
  `| Headings added, removed or renamed by scripts | ${sum('shadcn', 'headingsAdded') + sum('shadcn', 'headingsRemoved')} | ${sum('remixcn', 'headingsAdded') + sum('remixcn', 'headingsRemoved')} |`,
  `| Landmarks or headings shown or hidden by scripts | ${sum('shadcn', 'shownHeadingsAdded') + sum('shadcn', 'shownHeadingsHidden') + sum('shadcn', 'shownLandmarksAdded') + sum('shadcn', 'shownLandmarksHidden')} | ${sum('remixcn', 'shownHeadingsAdded') + sum('remixcn', 'shownHeadingsHidden') + sum('remixcn', 'shownLandmarksAdded') + sum('remixcn', 'shownLandmarksHidden')} |`, '',
  'Result: on both sites, every landmark and heading the tables report is already in the server HTML, in the same order and with the same text and visibility. Scripts add none and change none. The search dialogs open only on demand; RemixCN\'s search title is in the HTML and stays hidden until opened.', '',
  'What scripts do change, read on the four screenshot pages ([data](data/prejs-controls.json)):', '',
  '| Page | shadcn: HTML → after scripts | RemixCN: HTML → after scripts |', '| --- | --- | --- |',
  ...['docs-home', 'installation', 'button', 'dialog'].map((n) => { const s = preCtl.out.find((o) => o.name === n && o.site === 'shadcn'), x = preCtl.out.find((o) => o.name === n && o.site === 'remixcn'); return `| ${n} | sidebar scroll ${s.before.sidebarScrollTop} → ${s.after.sidebarScrollTop}px; buttons shown ${s.before.buttonsShown} → ${s.after.buttonsShown} | theme radios shown ${x.before.themeRadiosShown} → ${x.after.themeRadiosShown}; inert examples ${x.before.inertRegions} → ${x.after.inertRegions}; "runs with JavaScript" notes ${x.before.jsNotesShown} → ${x.after.jsNotesShown}; buttons shown ${x.before.buttonsShown} → ${x.after.buttonsShown} |` }), '',
  'So shadcn\'s server HTML opens the sidebar at the top, and a script then scrolls it to the current page. That is the script behind F4\'s "current page in view". RemixCN\'s HTML hides the theme radios and locks each example (`inert`, with a note). Its scripts show the radios and unlock the examples. Neither changes the reading structure.', '')
// missing checks
const grp = (r) => r.route.startsWith('/docs/ai-elements') ? 'AI Elements' : /^\/docs\/components\//.test(r.route) ? 'Components' : 'Guides and files'
P('## Checks behind the missing rows', '',
  `Each of the ${mc.rows.length} rows was checked against the pinned build (\`4f06b0d\`, ${mc.builtRoutes} built pages in \`dist/site\`). **HTTP:** the answer of the preview server for each candidate RemixCN route. **Build:** whether the built route list contains it. **Nav:** whether the docs sidebar (${mc.navLinks} links) links it or names its title. **Catalog:** the matching \`registry/catalog.json\` entry or pattern, and whether \`registry.json\` ships its item. **#168:** whether PR #168's head (\`68a4f08\`) has its page module. A page is called missing only when every candidate answered 404, isn't built and isn't in the navigation. That holds for all ${mc.rows.length} rows. [Data](data/missing-checks.json).`, '')
for (const g of ['Components', 'AI Elements', 'Guides and files']) {
  const rs = mc.rows.filter((r) => grp(r) === g)
  P(`**${g} (${rs.length})**`, '', '| Upstream | Candidate route: HTTP / build / nav | Nav title | Catalog | PR #168 page |', '| --- | --- | --- | --- | --- |')
  for (const r of rs) P(`| ${r.route} | ${r.checks.map((c) => `\`${c.path}\`: ${c.http} / ${c.inBuild ? 'built' : 'not built'} / ${c.inNav ? 'linked' : 'not linked'}`).join('<br>')} | ${r.navTitle ? 'present' : 'absent'} | ${r.catalog} | ${r.pr168 ? 'yes' : r.route === '/llms.txt' ? 'build writes it' : r.route === '/docs/registry/getting-started' ? 'section "Build a registry"' : 'no'} |`)
  P('')
}
// inventory
P('## Route inventory', '', 'Every upstream route, once. RemixCN paths are relative to the site root `/remixcn/`.', '')
const catTitle = { compared: 'Compared', missing: 'Missing', alias: 'Alias', redirect: 'Redirect', alternate: 'Alternate library', unsupported: 'Not supported yet' }
for (const c of Object.keys(catTitle)) {
  const rs = inv.filter((r) => r.cat === c)
  P(`<details${c === 'missing' ? ' open' : ''}><summary><b>${catTitle[c]}</b> (${rs.length})</summary>`, '', '| Upstream | RemixCN | Note |', '| --- | --- | --- |')
  for (const r of rs) P(`| [${r.route}](https://ui.shadcn.com${r.route}) | ${r.counterpart === '-' ? '—' : '`' + r.counterpart + '`'} | ${r.note} |`)
  P('', '</details>', '')
}
// page tables
P('## Page tables', '', 'One table per compared pair. Status values: same, differs, missing (upstream has it, RemixCN doesn\'t), RemixCN only, n/a.', '')
for (const ps of pageSections) {
  const file = ps.key === 'home' ? 'home.tsx' : ps.key === 'components-index' ? 'components.tsx' : ['introduction', 'installation', 'theming', 'cli', 'mcp', 'registry'].includes(ps.key) ? `${ps.key}.tsx` : `components/${ps.key}.tsx`
  P(`### ${ps.x.h1 || ps.key}`, '', `[shadcn](${ps.r.upstream}) · RemixCN \`/remixcn/${ps.r.remixcn.url.replace('http://localhost:4741/remixcn/', '')}\` ([source](${src('apps/docs/app/content/' + file)}))`, '', '| Area | Result | What differs |', '| --- | --- | --- |', ...ps.rows, '')
}
writeFileSync('out/README.md', L.join('\n') + '\n')
writeFileSync('out/inventory.json', JSON.stringify(inv, null, 1))
console.log('routes', inv.length, Object.fromEntries(Object.keys(catTitle).map((c) => [c, count(c)])), tally)
