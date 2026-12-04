// Batch #235's captures: Accordion, Alert, Alert Dialog and Aspect Ratio.
// `before` compares the public sites, mapping each reference example to the
// example the deployed RemixCN page had then; `after` compares the reference
// with a Pages build of this batch's commit, with the mapping in specs.ts. It
// reaches external sites, so no check lane runs it.
//
// Usage: node --import remix/node-tsx docs/component-parity/batches/235/run.ts <before|after> <component> --out <dir> [--remixcn <origin> --ref <commit>]
import { resolve } from 'node:path'
import { parseArgs } from 'node:util'

import { chromium } from 'playwright'

import { capture } from '../../capture.ts'
import { specs } from '../../specs.ts'
import type { ComponentSpec, ExampleSpec } from '../../specs.ts'

/** What the deployed pages called each reference example before #235, by example id. */
const deployed: Record<string, Record<string, string | null>> = {
  alert: {
    lead: 'AlertBasic',
    basic: 'AlertBasic',
    destructive: 'AlertDestructive',
    action: 'AlertWithActions',
    'custom-colors': 'AlertCustomColors',
    rtl: null,
  },
  'alert-dialog': {
    lead: 'AlertDialogBasic',
    basic: 'AlertDialogBasic',
    small: 'AlertDialogSmall',
    media: 'AlertDialogWithMedia',
    'small-media': 'AlertDialogSmallWithMedia',
    destructive: 'AlertDialogDestructive',
    rtl: null,
  },
  'aspect-ratio': { lead: 'AspectRatioRatios', square: null, portrait: null, rtl: null },
}

/** The spec as the public RemixCN page shipped it before #235. */
export function beforeSpec(spec: ComponentSpec): ComponentSpec {
  let names = deployed[spec.name]
  if (!names) throw new Error(`${spec.name} has its baseline from #240 in evidence/${spec.name}/baseline/`)
  let examples = spec.examples.map((example): ExampleSpec => {
    if (!(example.id in names)) return example
    let name = names[example.id]
    let { remixcn: _remixcn, ...rest } = example
    return name ? { ...rest, remixcn: { selector: `[data-docs-example="${name}"] [data-docs-preview]` } } : rest
  })
  return { ...spec, examples }
}

async function run() {
  let { values, positionals } = parseArgs({
    allowPositionals: true,
    options: {
      out: { type: 'string' },
      remixcn: { type: 'string' },
      ref: { type: 'string' },
    },
  })
  let [when, name] = positionals
  let spec = specs.find((candidate) => candidate.name === name)
  if (!spec || (when !== 'before' && when !== 'after'))
    throw new Error('Usage: run.ts <before|after> <component> --out <dir>')
  if (!values.out) throw new Error('Name the output folder with --out')
  if (when === 'after' && (!values.remixcn || !values.ref))
    throw new Error('An after capture needs the preview origin, --remixcn, and the commit it built, --ref')
  let browser = await chromium.launch()
  try {
    await capture({
      spec: when === 'before' ? beforeSpec(spec) : spec,
      browser,
      out: resolve(values.out),
      origins: { shadcn: 'https://ui.shadcn.com', remixcn: when === 'after' ? values.remixcn! : 'https://remixcn.com' },
      ...(when === 'after' && { ref: values.ref! }),
    })
  } finally {
    await browser.close()
  }
}

if (import.meta.main) await run()
