// Writes the after-fix cells of each batch #247 comparison page from its
// evidence/<component>/capture.json: the "After the fix" column of "Capture
// inputs" (when it ran, the reference's deployment, the RemixCN commit and
// URL, and the browser), and the "after" columns of "Accessibility tree and
// focus order". "Same tree" compares the desktop accessibility trees in the
// light theme; "Same focus by role" compares the Tab stops without their tags,
// since the reference renders a span with a role where RemixCN renders the
// native input. The baseline cells and the rest of the page stay as they are.
//
// Usage: node docs/component-parity/batches/247/capture-page.ts [--only field,label]
import { readFileSync, writeFileSync } from 'node:fs'
import { join } from 'node:path'
import { parseArgs } from 'node:util'

const root = 'docs/component-parity'
const components = ['checkbox', 'radio-group', 'switch', 'label', 'field']

type Json = Record<string, any>

const cells = (line: string) => line.split(' | ').map((cell) => cell.replace(/^\| ?| ?\|$/g, ''))
const row = (values: string[]) => `| ${values.join(' | ')} |`
const yes = (same: boolean) => (same ? 'yes' : 'no')
const withoutTags = (stops: unknown) =>
  Array.isArray(stops) ? stops.map((stop) => String(stop).replace(/^[a-z0-9]+/, '')) : []

function structure(example: Json) {
  let desktop = example.viewports?.desktop ?? {}
  let { shadcn, remixcn } = desktop
  if (!shadcn || !remixcn) return { tree: 'n/a', focus: 'n/a' }
  return {
    tree: yes(JSON.stringify(shadcn.accessibility) === JSON.stringify(remixcn.accessibility)),
    focus: yes(JSON.stringify(withoutTags(shadcn.focusOrder)) === JSON.stringify(withoutTags(remixcn.focusOrder))),
  }
}

function inputs(capture: Json): Record<string, string> {
  let { capturedAt, urls, builds, remixcnBuild, browser } = capture.inputs
  return {
    Captured: `\`${capturedAt}\``,
    Reference: `${urls.shadcn}, deployment \`${builds.shadcn}\``,
    RemixCN: `The Pages build of commit \`${remixcnBuild}\`, from \`bun run build:site\` and \`bun run preview:site\` at ${urls.remixcn}`,
    Browser: browser,
  }
}

function rewrite(page: string, capture: Json) {
  let after = inputs(capture)
  let examples = new Map<string, Json>(capture.examples.map((example: Json) => [example.title, example]))
  let section = ''
  return page
    .split('\n')
    .map((line) => {
      if (line.startsWith('## ')) section = line
      if (!line.startsWith('| ') || line.startsWith('| ---')) return line
      let values = cells(line)
      if (section === '## Capture inputs' && values[0] in after) return row([values[0], values[1], after[values[0]]])
      if (section === '## Accessibility tree and focus order' && examples.has(values[0])) {
        let { tree, focus } = structure(examples.get(values[0])!)
        return row([values[0], values[1], tree, values[3], focus])
      }
      return line
    })
    .join('\n')
}

let { values } = parseArgs({ options: { only: { type: 'string' } } })
for (let name of values.only?.split(',') ?? components) {
  let file = join(root, `${name}.md`)
  let capture = JSON.parse(readFileSync(join(root, 'evidence', name, 'capture.json'), 'utf8'))
  writeFileSync(file, rewrite(readFileSync(file, 'utf8'), capture))
  process.stdout.write(`Wrote ${file}\n`)
}
