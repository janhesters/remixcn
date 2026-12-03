// Adapted from #256's analyze.mjs for #245.
// Compares the measured styles and structure of each example pair (desktop and mobile, light and dark) and writes Markdown.
// Usage: node analyze.mjs <run json> <out md>
import { readFileSync, writeFileSync } from 'node:fs'

const [runFile, outFile] = process.argv.slice(2)
const run = JSON.parse(readFileSync(runFile, 'utf8'))
const props = ['radius', 'padding', 'margin', 'fontFamily', 'fontSize', 'fontWeight', 'fontStyle', 'lineHeight', 'letterSpacing', 'color', 'background', 'border', 'shadow', 'gap', 'textAlign']
const keyOf = (row) => {
  const slot = row.attrs['data-slot']
  if (slot && !['preview'].includes(slot)) return slot
  if (['h1', 'h2', 'h3', 'h4', 'p', 'blockquote', 'ul', 'li', 'code', 'table', 'thead', 'tbody', 'tr', 'th', 'td', 'caption', 'a', 'small', 'svg', 'input', 'button'].includes(row.tag)) return row.tag
  return null
}
const firstByKey = (rows) => {
  const map = new Map()
  for (const row of rows ?? []) {
    const k = keyOf(row)
    if (k && !map.has(k)) map.set(k, row)
  }
  return map
}
const structure = (rows) => {
  const counts = {}
  for (const row of rows ?? []) {
    const k = `${row.tag}${row.attrs.role ? `[role=${row.attrs.role}]` : ''}${row.attrs['data-slot'] ? `[data-slot=${row.attrs['data-slot']}]` : ''}`
    counts[k] = (counts[k] ?? 0) + 1
  }
  return counts
}
const aria = (rows) => {
  const set = new Set()
  for (const row of rows ?? []) for (const [k, v] of Object.entries(row.attrs)) if (k.startsWith('aria-') || k === 'role' || k === 'scope' || k === 'data-state' || k === 'dir') set.add(`${row.tag} ${k}=${k.startsWith('aria-label') ? '…' : v}`)
  return [...set].sort()
}

let md = `# Measured differences\n\nRun: ${run.started} to ${run.finished}, ${run.browser}, RemixCN at ${run.remixBase}. Desktop 1280×800 and mobile 390×844, light and dark. Each row compares the first element of its kind (data-slot, else tag) on both sites; colors in sRGB.\n`
for (const r of run.results) {
  md += `\n## ${r.component}: ${r.example} (${r.size}, ${r.theme})\n\n`
  if (!r.shadcn.measured || !r.remixcn.measured) {
    md += `No pair to measure: shadcn ${r.shadcn.missing ? 'has no counterpart' : r.shadcn.error ?? 'measured'}; RemixCN ${r.remixcn.missing ? 'has no counterpart' : r.remixcn.error ?? 'measured'}.\n`
    continue
  }
  const a = firstByKey(r.shadcn.measured)
  const b = firstByKey(r.remixcn.measured)
  const keys = [...new Set([...a.keys(), ...b.keys()])]
  const rows = []
  let same = 0
  for (const k of keys) {
    const x = a.get(k)
    const y = b.get(k)
    if (!x || !y) {
      rows.push(`| ${k} | ${x ? 'present' : 'absent'} | ${y ? 'present' : 'absent'} |`)
      continue
    }
    for (const p of props) {
      if (x.style[p] === y.style[p]) same++
      else rows.push(`| ${k} ${p} | ${x.style[p]} | ${y.style[p]} |`)
    }
    if (x.box.join() !== y.box.join() && ['table-row', 'tr', 'table-head', 'table-cell', 'td', 'th', 'button', 'svg', 'input', 'code'].includes(k)) rows.push(`| ${k} size | ${x.box.join('×')} | ${y.box.join('×')} |`)
  }
  md += `${same} properties equal. Differences:\n\n| Element and property | shadcn | RemixCN |\n| --- | --- | --- |\n${rows.join('\n') || '| none | | |'}\n`
  if (r.theme === 'light' && r.size === 'desktop') {
    const sa = structure(r.shadcn.measured)
    const sb = structure(r.remixcn.measured)
    const sk = [...new Set([...Object.keys(sa), ...Object.keys(sb)])].filter((k) => /data-slot=(carousel|resizable|scroll-area|card|separator)|role=|^(h\d|p|a|button|input|svg|figure|img|hr)/.test(k)).sort()
    md += `\nStructure (count of each tag, role and data-slot):\n\n| Element | shadcn | RemixCN |\n| --- | --- | --- |\n${sk.map((k) => `| \`${k}\` | ${sa[k] ?? 0} | ${sb[k] ?? 0} |`).join('\n')}\n`
    const aa = aria(r.shadcn.measured)
    const ab = aria(r.remixcn.measured)
    md += `\nARIA, roles and state only on shadcn: ${aa.filter((x) => !ab.includes(x)).map((x) => `\`${x}\``).join(', ') || 'none'}. Only on RemixCN: ${ab.filter((x) => !aa.includes(x)).map((x) => `\`${x}\``).join(', ') || 'none'}.\n`
    md += `\nTab order. shadcn: ${(r.shadcn.tabs ?? []).map((t) => `\`${t.trim()}\``).join(' → ') || 'no stops'}. RemixCN: ${(r.remixcn.tabs ?? []).map((t) => `\`${t.trim()}\``).join(' → ') || 'no stops'}.\n`
  }
}
writeFileSync(outFile, md)
console.log(outFile, md.length)
