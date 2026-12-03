// Summarizes the base-style measurements of each component's examples on both sites,
// at both sizes and in both themes: type, line height, colors, radii, spacing and control sizes.
// Usage: node theme.mjs <compare json> <out md>
import { readFileSync, writeFileSync } from 'node:fs'

const [runFile, outFile] = process.argv.slice(2)
const run = JSON.parse(readFileSync(runFile, 'utf8'))
const slot = (name) => (row) => row.attrs['data-slot'] === name
const text = (tag, value) => (row) => row.tag === tag && (row.text ?? '').trim().startsWith(value)
const first = (...tests) => (row) => tests.some((test) => test(row))

// Each component: [example, element label, how to find it on either site, properties].
const typeProps = ['fontFamily', 'fontSize', 'lineHeight', 'fontWeight', 'color']
const plan = {
  carousel: [
    ['demo (lead)', 'slide number', text('span', '1'), typeProps],
    ['demo (lead)', 'card', slot('card'), ['radius', 'padding', 'gap', 'background', 'border', 'shadow']],
    ['demo (lead)', 'card content', slot('card-content'), ['padding']],
    ['size', 'card content', slot('card-content'), ['padding']],
    ['size', 'slide number', text('span', '1'), ['fontSize', 'lineHeight', 'fontWeight']],
    ['spacing', 'card content', slot('card-content'), ['padding']],
    ['spacing', 'slide number', text('span', '1'), ['fontSize', 'lineHeight', 'fontWeight']],
    ['demo (lead)', 'Previous button', slot('carousel-previous'), ['size', 'radius', 'background', 'border', 'color', 'shadow']],
  ],
  resizable: [
    ['demo (lead)', 'panel label', text('span', 'One'), typeProps],
    ['demo (lead)', 'panel group', slot('resizable-panel-group'), ['radius', 'border', 'background']],
    ['demo (lead)', 'handle', slot('resizable-handle'), ['size', 'background', 'border']],
    ['vertical', 'panel label', text('span', 'Header'), typeProps],
    ['handle', 'panel label', text('span', 'Sidebar'), typeProps],
  ],
  'scroll-area': [
    ['demo (lead)', 'heading', (row) => row.tag === 'h4', typeProps],
    ['demo (lead)', 'tag', text('div', 'v1.2.0-beta'), typeProps],
    ['demo (lead)', 'area', slot('scroll-area'), ['radius', 'border', 'background']],
    ['demo (lead)', 'separator', first(slot('separator'), (row) => row.tag === 'hr'), ['size', 'background', 'border']],
    ['demo (lead)', 'thumb', slot('scroll-area-thumb'), ['radius', 'background']],
    ['horizontal-demo', 'caption', (row) => row.tag === 'figcaption', typeProps],
    ['horizontal-demo', 'picture frame', (row) => row.tag === 'div' && row.box[0] === 300 && row.box[1] === 400, ['radius']],
  ],
}

const value = (row, prop) => {
  if (!row) return 'absent'
  if (prop === 'size') return `${row.box[0]}×${row.box[1]}px`
  let v = row.style[prop]
  if (prop === 'fontFamily') return v.split(',')[0].replaceAll('"', '')
  if (prop === 'border') return v === 'none' ? 'none' : v.split(', ')[0].replace(/^top /, '')
  if (prop === 'shadow') return v === 'none' || /^(rgba\(0, 0, 0, 0\) 0px 0px 0px 0px(, )?)+$/.test(v) ? 'none' : v.replaceAll('rgba(0, 0, 0, 0) 0px 0px 0px 0px, ', '')
  return v
}
const combos = [
  ['desktop', 'light'],
  ['desktop', 'dark'],
  ['mobile', 'light'],
  ['mobile', 'dark'],
]

let md = `# Base styles on both sites\n\nRun: ${run.started} to ${run.finished}, ${run.browser}. shadcn: https://ui.shadcn.com/ (Base UI pages, Nova, Neutral). RemixCN: the submitted commit's Pages build at ${run.remixBase}. Desktop 1280×800 and mobile 390×844, light and dark, reduced motion. Each cell reads shadcn → RemixCN, or one value when both match. Fonts name the first family; colors are sRGB.\n`
let totals = { same: 0, differ: 0 }
for (const [component, rows] of Object.entries(plan)) {
  md += `\n## ${component}\n\n| Example | Element | Property | ${combos.map(([s, t]) => `${s}, ${t}`).join(' | ')} |\n| --- | --- | --- | ${combos.map(() => '---').join(' | ')} |\n`
  for (const [example, label, find, props] of rows) {
    for (const prop of props) {
      const cells = combos.map(([size, theme]) => {
        const r = run.results.find((x) => x.component === component && x.example === example && x.size === size && x.theme === theme)
        const a = value(r?.shadcn?.measured?.find(find), prop)
        const b = value(r?.remixcn?.measured?.find(find), prop)
        if (a === b) {
          totals.same++
          return a
        }
        totals.differ++
        return `${a} → **${b}**`
      })
      md += `| ${example} | ${label} | ${prop} | ${cells.join(' | ')} |\n`
    }
  }
}
md += `\n${totals.same} cells match and ${totals.differ} differ.\n`
writeFileSync(outFile, md)
console.log(outFile, totals)
