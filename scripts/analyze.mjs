// Summarizes capture runs as Markdown: for each example pair, each site's trigger, the popup's box, the focus on
// open, the Tab order inside it, and what Escape left; then the key styles of each popup at desktop size in light.
// Usage: node analyze.mjs <title> <run json>... > measured.md
import { readFileSync } from 'node:fs'

const [title, ...files] = process.argv.slice(2)
const runs = files.map((f) => JSON.parse(readFileSync(f, 'utf8')))
const cell = (v) => String(v ?? '—').replace(/\|/g, '\\|').replace(/\n/g, ' ')
const out = [`# ${title}`, '']
for (const run of runs) out.push(`- ${run.only ?? 'all'}: ${run.browser}, RemixCN at ${run.remixBase}, phase ${run.phase}, ${run.started} to ${run.finished ?? 'unfinished'}`)
out.push('')
for (const run of runs) {
  const byPair = new Map()
  for (const r of run.results) {
    const key = `${r.component} — ${r.example}`
    if (!byPair.has(key)) byPair.set(key, [])
    byPair.get(key).push(r)
  }
  for (const [key, rows] of byPair) {
    out.push(`## ${key}`, '', '| View | Site | Trigger | Popup box | Focus on open | After Escape | Sidebar state |', '| --- | --- | --- | --- | --- | --- | --- |')
    for (const r of rows) {
      for (const site of ['shadcn', 'remixcn']) {
        const s = r[site] ?? {}
        if (s.missing) {
          out.push(`| ${r.size} ${r.theme} | ${site} | no counterpart | | | | |`)
          continue
        }
        if (s.error) {
          out.push(`| ${r.size} ${r.theme} | ${site} | not captured: ${cell(s.error.split('\n')[0])} | | | | |`)
          continue
        }
        const box = s.popup?.box ? `${s.popup.box.x},${s.popup.box.y} ${s.popup.box.width}×${s.popup.box.height}` : ''
        const esc = s.afterEscape ? `${s.afterEscape.popupOpen ? 'still open' : 'closed'}; focus ${cell(s.afterEscape.focus)}` : ''
        const sb = s.sidebarState ? `${s.sidebarState.state ?? ''} ${s.sidebarState.collapsible ?? ''}` : ''
        out.push(`| ${r.size} ${r.theme} | ${site} | ${cell(s.trigger?.text)} | ${box} | ${cell(s.focusOnOpen)} | ${esc} | ${sb} |`)
      }
    }
    const tabs = rows.find((r) => r.shadcn?.tabs || r.remixcn?.tabs)
    if (tabs) {
      out.push('', 'Tab order inside the open popup, desktop light:', '', '| # | shadcn | RemixCN |', '| --- | --- | --- |')
      const n = Math.max(tabs.shadcn?.tabs?.length ?? 0, tabs.remixcn?.tabs?.length ?? 0)
      for (let i = 0; i < n; i++) out.push(`| ${i + 1} | ${cell(tabs.shadcn?.tabs?.[i])} | ${cell(tabs.remixcn?.tabs?.[i])} |`)
    }
    const light = rows.find((r) => r.size === 'desktop' && r.theme === 'light')
    const top = (s) => s?.popup?.measured?.[0]
    if (light && (top(light.shadcn) || top(light.remixcn))) {
      out.push('', 'The popup itself, desktop light:', '', '| Style | shadcn | RemixCN |', '| --- | --- | --- |')
      const a = top(light.shadcn), b = top(light.remixcn)
      out.push(`| tag and attributes | ${cell(a && `${a.tag} ${JSON.stringify(a.attrs)}`)} | ${cell(b && `${b.tag} ${JSON.stringify(b.attrs)}`)} |`)
      for (const k of ['radius', 'padding', 'gap', 'background', 'border', 'shadow', 'width', 'maxWidth', 'height', 'fontSize']) out.push(`| ${k} | ${cell(a?.style?.[k])} | ${cell(b?.style?.[k])} |`)
    }
    out.push('')
  }
}
console.log(out.join('\n'))
