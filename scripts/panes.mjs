// Checks each example's View Code pane on a served build against the export's source.
// Usage, from the repo root: node --import remix/node-tsx panes.mjs <playwright index.mjs> <base URL ending in /> <out json>
import { writeFileSync } from 'node:fs'
import { pathToFileURL } from 'node:url'
import { join } from 'node:path'

const [pwPath, base, out] = process.argv.slice(2)
const { chromium } = await import(pwPath)
const { readExample } = await import(pathToFileURL(join(process.cwd(), 'apps/docs/app/source.ts')).href)
const pages = [
  ['carousel', 'registry/examples/carousel-example.tsx'],
  ['resizable', 'registry/examples/resizable-example.tsx'],
  ['scroll-area', 'registry/examples/scroll-area-example.tsx'],
]
const browser = await chromium.launch()
const results = []
for (const [page, file] of pages) {
  const context = await browser.newContext()
  const tab = await context.newPage()
  await tab.goto(`${base}docs/components/${page}/`, { waitUntil: 'load' })
  const panes = await tab.evaluate(() =>
    [...document.querySelectorAll('section[data-docs-example]')].map((section) => {
      const source = section.querySelector('[data-docs-source]')
      const content = source?.querySelector('[data-slot=code-block-content]')
      return {
        name: section.dataset.docsExample,
        language: source?.dataset.language ?? null,
        tones: content ? content.querySelectorAll('[data-tone]').length : 0,
        text: content ? content.textContent : null,
      }
    }),
  )
  for (const pane of panes) {
    const expected = readExample(file, pane.name)
    results.push({
      page,
      name: pane.name,
      language: pane.language,
      colored: pane.tones > 0,
      matches: pane.text !== null && pane.text.replace(/\n$/, '') === expected.replace(/\n$/, ''),
      length: pane.text?.length ?? 0,
      expectedLength: expected.length,
    })
  }
  await context.close()
}
await browser.close()
writeFileSync(out, JSON.stringify({ base, checked: new Date().toISOString(), results }, null, 2))
console.log(results.map((r) => `${r.page} ${r.name} ${r.language} colored=${r.colored} matches=${r.matches} ${r.length}/${r.expectedLength}`).join('\n'))
