// Puts the screenshots of `capture.ts` side by side, one WebP per view,
// window, theme and state: shadcn first, then each RemixCN label in order,
// such as before and after.
//
// Usage: node --import remix/node-tsx docs/block-parity/sidebar-05/pairs.ts --in <dir>
//   --out <dir> shadcn before after
import { existsSync, mkdirSync, readFileSync, writeFileSync } from 'node:fs'
import { join } from 'node:path'
import { parseArgs } from 'node:util'

import { chromium } from 'playwright'

let { values, positionals } = parseArgs({
  options: { in: { type: 'string' }, out: { type: 'string' }, only: { type: 'string' } },
  allowPositionals: true,
})
let input = values.in!
let out = values.out!
mkdirSync(out, { recursive: true })

let records = positionals.map(
  (label) =>
    [label, JSON.parse(readFileSync(join(input, label, 'capture.json'), 'utf8'))] as [
      string,
      { view: string; window: string; theme: string; shots: { state: string; file: string }[] }[],
    ],
)
let names: Record<string, string> = {
  shadcn: 'shadcn (ui.shadcn.com)',
  before: 'RemixCN before',
  after: 'RemixCN after',
}

let browser = await chromium.launch()
try {
  let page = await browser.newPage()
  let written: string[] = []
  for (let record of records[0][1]) {
    let states = [
      ...new Set(
        records.flatMap(
          ([, list]) =>
            list
              .find(
                (other) => other.view === record.view && other.window === record.window && other.theme === record.theme,
              )
              ?.shots.map((shot) => shot.state) ?? [],
        ),
      ),
    ]
    for (let shot of states.map((state) => ({ state }))) {
      let combo = `${record.view}-${record.window}-${record.theme}-${shot.state}`
      if (values.only && !combo.includes(values.only)) continue
      let images = records.map(([label, list]) => {
        let match = list
          .find((other) => other.view === record.view && other.window === record.window && other.theme === record.theme)
          ?.shots.find((other) => other.state === shot.state)
        let file = match ? join(input, label, match.file) : null
        return {
          label: names[label] ?? label,
          source: file && existsSync(file) ? `data:image/png;base64,${readFileSync(file).toString('base64')}` : null,
        }
      })
      let caption = `Sidebar 05, ${record.view}, ${record.window}, ${record.theme}, ${shot.state}`
      let data = await page.evaluate(
        async ({ caption, images }) => {
          let loaded = await Promise.all(
            images.map(async ({ source }) => {
              if (!source) return null
              let image = new Image()
              image.src = source
              await image.decode()
              return image
            }),
          )
          let gap = 16
          let head = 52
          let width = (image: HTMLImageElement | null) => image?.width ?? 320
          let canvas = document.createElement('canvas')
          canvas.width = loaded.reduce((sum, image) => sum + width(image), 0) + gap * (loaded.length - 1)
          canvas.height = head + Math.max(...loaded.map((image) => image?.height ?? 120))
          let context = canvas.getContext('2d')!
          context.fillStyle = '#ffffff'
          context.fillRect(0, 0, canvas.width, canvas.height)
          context.fillStyle = '#111111'
          context.font = '600 15px sans-serif'
          context.fillText(caption, 4, 18)
          context.font = '13px sans-serif'
          let x = 0
          loaded.forEach((image, index) => {
            context.fillText(images[index].label, x + 4, 42)
            if (image) context.drawImage(image, x, head)
            else {
              context.strokeStyle = '#999999'
              context.strokeRect(x + 0.5, head + 0.5, 319, 119)
              context.fillText('No frame at this width', x + 12, head + 64)
            }
            x += width(image) + gap
          })
          return canvas.toDataURL('image/webp', 0.8)
        },
        { caption, images },
      )
      let file = `${combo}.webp`
      writeFileSync(join(out, file), Buffer.from(data.split(',')[1], 'base64'))
      written.push(file)
    }
  }
  console.log(`${written.length} pairs in ${out}`)
} finally {
  await browser.close()
}
