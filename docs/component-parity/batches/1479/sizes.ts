// Gives every example of the display, layout and content family whose size
// differs from shadcn's a disposition (#1479), from what family.ts measured.
// It stops when one has none, or when a reason no longer applies to any.
//
// Usage: node docs/component-parity/batches/1479/sizes.ts <folder of family.json>
// It writes sizes.md into that folder.
import { readFileSync, writeFileSync } from 'node:fs'
import { join, resolve } from 'node:path'

interface Fact {
  row: string
  component: string
  step: string
  shadcn: string
  remixcn: string
}

const folder = resolve(process.argv[2]!)
const { inputs, facts } = JSON.parse(readFileSync(join(folder, 'family.json'), 'utf8')) as {
  inputs: { builds: string[]; remixcn: string; browser: string }
  facts: Fact[]
}
const row = (number: number) => `[row ${number}](../../../prior-decisions.md#decisions)`
const pull = (number: number) => `[#${number}](https://github.com/janhesters/remixcn/pull/${number})`
const issue = (number: number) => `[#${number}](https://github.com/janhesters/remixcn/issues/${number})`

/** Why an example has another size, by component, example and window. The font's own differences need no entry. */
const reasons: [component: string, steps: RegExp, disposition: 'Kept' | 'Fix' | 'Fixed since', why: string][] = [
  ['attachment', /^(lead|image),/, 'Kept', `Long names wrap onto a second line of 17.5px, ${row(88)}`],
  [
    'attachment',
    /^trigger,/,
    'Kept',
    `A second card of 58px, which links to its file, 12px below the first, ${row(43)}. At 390 the first card's name also wraps, which makes it 13px taller, ${row(88)}`,
  ],
  ['bubble', /./, 'Kept', `Rhea's bubbles are 4px taller, ${row(38)}`],
  ['card', /^image,/, 'Kept', `2px for the border, and a picture 1px shorter inside it, ${row(10)}`],
  ['card', /./, 'Kept', `2px for the border, ${row(10)}`],
  [
    'carousel',
    /^orientation, 390px/,
    'Fix',
    `The example's own 16px of padding on each side narrows the slides, ${issue(1627)}`,
  ],
  [
    'carousel',
    /^sizes, 390px/,
    'Fixed since',
    `The buttons were below the slides, and ${pull(1624)} put them beside them ([measured](../../../batches/1621/README.md#results)). What's left is 2px for the Card's border, ${row(10)}`,
  ],
  [
    'carousel',
    /, 390px/,
    'Fixed since',
    `The buttons were below the slides, and ${pull(1624)} put them beside them ([measured](../../../batches/1621/README.md#results))`,
  ],
  [
    'code-block',
    /^lead, 390px/,
    'Kept',
    `One more line of code, ${row(21)}, and a longer path that wraps in the header. shadcn's block has Rhea's space around the code, ${row(38)}`,
  ],
  [
    'code-block',
    /^(height|languages|terminal-output|show-more|max-height), 1280px|^(height|languages|show-more|max-height|trace|destructive), 390px/,
    'Kept',
    `As much code shows. Rhea's space around it is 2 to 6px larger in each block, ${row(38)}`,
  ],
  [
    'code-block',
    /^rtl,/,
    'Kept',
    `Other code and a second block, rows [21](../../../prior-decisions.md#decisions) and [43](../../../prior-decisions.md#decisions). shadcn draws this one in Nova, and the space around the code is 54px on both`,
  ],
  ['code-block', /./, 'Kept', `Other code, ${row(21)}, and Rhea's space around it, ${row(38)}`],
  [
    'data-table',
    /^rtl, 390px/,
    'Fix',
    `Each page link sits in a list item with the page's line height, so the links are 5.2px lower and their row is 5.2px taller, ${issue(1625)}`,
  ],
  [
    'direction',
    /^lead,/,
    'Fixed since',
    `36px were empty space, which ${pull(1623)} took out ([measured](../../../batches/1620/README.md#results)). The other 2px are the Card's border, ${row(10)}`,
  ],
  [
    'item',
    /^(icon|header), 390px/,
    'Kept',
    `The text shows whole. shadcn cuts a title after one line and a description after two, ${row(88)}`,
  ],
  [
    'item',
    /^avatar, 390px/,
    'Kept',
    'With under 8rem left for the text, the button moves below it. shadcn squeezes and cuts the text ([Item](../../../item.md#nova-comparison))',
  ],
  [
    'message',
    /^avatar, 390px/,
    'Kept',
    `Rhea's four bubbles are 16px taller together, ${row(38)}. A line more in Inter adds 23px, ${row(9)}`,
  ],
  ['message', /./, 'Kept', `Rhea's bubbles are 4px taller, ${row(38)}`],
  [
    'message-scroller',
    /^visibility, 390px/,
    'Kept',
    "The outline's button is inside the card on a phone. shadcn's ends 7px outside the window",
  ],
  ['skeleton', /^(lead|rtl), 390px/, 'Kept', "The shapes shrink to fit. shadcn's stick 54px out of the frame"],
  ['skeleton', /^card,/, 'Kept', `The Card's border, ${row(10)}`],
  [
    'trace',
    /^lead,/,
    'Fix',
    `The answer is 10px below the steps, against 16px, ${issue(1626)}. The rest is kept: long lines wrap, ${row(88)}, and Rhea's bubble and code block are 6px taller, ${row(38)}`,
  ],
  [
    'trace',
    /^description,|^(commit|dialog|sources|chain-of-thought), 390px/,
    'Kept',
    `Long lines wrap, 20px each, ${row(88)}`,
  ],
  ['trace', /^(link|sources),/, 'Kept', `Links to example.com have other names, ${row(47)}`],
  [
    'trace',
    /^open-state,/,
    'Kept',
    `Rhea's space around the code is 2px larger, and its small button wider, ${row(38)}`,
  ],
  [
    'trace',
    /^whole-turn, 1280px/,
    'Kept',
    "The answer's two lines are in 14px. shadcn's take the 15px of its docs page ([Trace](../../../trace.md#nova-comparison))",
  ],
  [
    'trace',
    /^whole-turn, 390px/,
    'Kept',
    `The answer is in 14px. shadcn's takes the 18.9px of its docs page, which makes it 47px taller ([Trace](../../../trace.md#nova-comparison)). Two long lines wrap on RemixCN, 20px each, ${row(88)}`,
  ],
  ['trace', /^(reasoning|tool),/, 'Kept', `Only a small button shows, and Rhea's has more padding, ${row(38)}`],
  [
    'typography',
    /^lead,/,
    'Kept',
    `shadcn has only a view as wide as its window, ${row(110)}. At one width the styles match`,
  ],
]

const suffix = ', in one font'
const sizes = facts.filter((fact) => fact.row === 'size' && /^\S+, \d+px$/.test(fact.step))
const used = new Set<number>()
const lines = sizes
  .filter((fact) => fact.shadcn !== fact.remixcn)
  .map(({ component, step, shadcn, remixcn }) => {
    let one = facts.find((fact) => fact.component === component && fact.step === step + suffix)
    if (!one) throw new Error(`${component}, ${step}: not measured in one font`)
    let at = reasons.findIndex(([name, steps]) => name === component && steps.test(step))
    used.add(at)
    let same = one.shadcn === one.remixcn
    let given = at >= 0
    if (same === given) throw new Error(`${component}, ${step}: ${same ? 'only the font differs' : 'no reason yet'}`)
    let [, , disposition, why] = same ? ['', '', 'Kept', `The font, ${row(9)}`] : reasons[at]!
    let cells = [component, step, shadcn, remixcn, same ? 'The same' : `${one.shadcn}, ${one.remixcn}`]
    return `| ${[...cells, `**${disposition}.** ${why}`].join(' | ')} |`
  })
for (let [index, [component, steps]] of reasons.entries())
  if (!used.has(index)) throw new Error(`${component}, ${steps}: no example has this difference now`)
writeFileSync(
  join(folder, 'sizes.md'),
  [
    '# Size of each example',
    '',
    `Made by [\`sizes.ts\`](../../../batches/1479/sizes.ts) from [\`family.md\`](family.md): the room each example's visible content takes on shadcn's live pages (${inputs.builds.join(', ')}) and on RemixCN at ${inputs.remixcn}, in ${inputs.browser}. ${sizes.length} sizes were compared, and ${sizes.length - lines.length} are the same. These are the others, each with what becomes of it. "In one font" is the size with Inter on both sites, and the computer's own font for Arabic. Where that's the same, only the font differs.`,
    '',
    '| Component | Example | shadcn | RemixCN | In one font | Disposition |',
    '| --- | --- | --- | --- | --- | --- |',
    ...lines,
    '',
  ].join('\n'),
)
console.log(
  `${sizes.length} sizes, ${lines.length} differ, ${lines.filter((line) => line.includes('**Fix.**')).length} to fix`,
)
