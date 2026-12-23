import { readFileSync } from 'node:fs'
import { fileURLToPath } from 'node:url'

import { format } from 'prettier'
import * as assert from 'remix/assert'
import { jsx } from 'remix/component/jsx-runtime'
import { renderToString } from 'remix/component/server'
import { describe, it } from 'remix/test'

import * as dialogExamples from '../../../registry/examples/dialog-example.tsx'
import * as formExamples from '../../../registry/examples/form.tsx'
import { PromptInputSubmitEvent } from '../../../registry/lib/prompt-input-mixins.ts'
import { readRegistryItems } from '../../../scripts/registry-manifest.ts'
import { arrangeExamples, componentPage } from './component-page.tsx'
import { pages, searchEntries } from './pages.ts'
import { shadcnAddCommand, shadcnCommands, shadcnUrlCommand } from './install.ts'
import {
  catalogNames,
  componentReference,
  installedFiles,
  installedSources,
  manualSources,
  patternNames,
  referenceSummary,
} from './reference.ts'
import { href } from './site.ts'

const root = new URL('../../../', import.meta.url)

/** The data, advanced-widget, conversation and recipe entries, whose pages also cover edge cases and upstream packages. */
const advanced = [
  'command',
  'calendar',
  'date-picker',
  'table',
  'data-table',
  'chart',
  'carousel',
  'resizable',
  'scroll-area',
  'toast',
  'sonner',
  'sidebar',
  'attachment',
  'bubble',
  'marker',
  'message',
  'code-block',
  'trace',
  'message-scroller',
  'questionnaire',
  'form',
  ...patternNames,
]

/** Upstream imports every port replaces, which no page needs to name: the class helper, React and the icon placeholder. */
const everywhere = new Set(['cn', 'react', 'icon-placeholder'])

const componentPages = pages.filter((page) => page.reference)
const registry = { items: readRegistryItems(fileURLToPath(root)) }
const catalog = JSON.parse(readFileSync(new URL('registry/catalog.json', root), 'utf8')) as {
  entries: Array<{ name: string; upstreamImports: string[] }>
  patterns: Array<{ name: string; upstreamImports: string[] }>
}

describe('the component pages', () => {
  it('give every catalog entry one page under docs/components/, in alphabetical order', () => {
    let entryPages = componentPages.filter((page) => page.path.startsWith('docs/components/'))
    let documented = entryPages.map((page) => page.reference!.name)
    assert.deepEqual([...documented].sort(), [...catalogNames].sort())
    let titles = entryPages.map((page) => page.title)
    assert.deepEqual(
      titles,
      [...titles].sort((a, b) => a.localeCompare(b, 'en')),
    )
    for (let page of entryPages) assert.equal(page.path, `docs/components/${page.reference!.name}/`)
  })

  it('give each of the 21 AI Elements patterns one page under docs/ai-elements/, by its install name, in alphabetical order', () => {
    let patternPages = componentPages.filter((page) => page.path.startsWith('docs/ai-elements/'))
    let documented = patternPages.map((page) => page.reference!.name)
    assert.equal(patternNames.length, 21)
    assert.deepEqual([...documented].sort(), [...patternNames].sort())
    let titles = patternPages.map((page) => page.title)
    assert.deepEqual(
      titles,
      [...titles].sort((a, b) => a.localeCompare(b, 'en')),
    )
    for (let page of patternPages) assert.equal(page.path, `docs/ai-elements/${page.reference!.name}/`)
    let message = componentPages.filter((page) => page.reference!.name.endsWith('message'))
    assert.deepEqual(
      message.map((page) => [page.title, page.path]),
      [
        ['Message', 'docs/components/message/'],
        ['Message', 'docs/ai-elements/ai-message/'],
      ],
    )
  })

  it("take their title from the catalog, apart from AI Message, which shows shadcn/ui's Message, and open with where they come from, in one sentence with what the registry item's description says it does", () => {
    for (let page of componentPages) {
      let reference = componentReference(page.reference!.name)
      let item = registry.items.find((candidate) => candidate.name === reference.name)
      assert.equal(page.title, reference.name === 'ai-message' ? 'Message' : reference.title)
      assert.equal(page.summary, referenceSummary({ ...reference, title: page.title }))
      assert.ok(
        page.summary.endsWith(item!.description!.replace(/^An AI Elements pattern: /, '').slice(1)),
        reference.name,
      )
      assert.equal(page.seo?.description, item?.description, reference.name)
    }
  })

  it('say in their first sentence what each entry ports from shadcn/ui to Remix V3 and what it does, and call RemixCN-only entries RemixCN components', () => {
    let firstSentence = (name: string) =>
      /^.*?\.(?=\s|$)/.exec(componentPages.find((page) => page.reference!.name === name)!.summary)![0]
    assert.equal(
      firstSentence('dialog'),
      "RemixCN's Dialog ports shadcn/ui's Dialog component to Remix V3, as source you copy into your app: a native dialog over a dimmed page, modal or not, controlled or not, with triggers, close buttons, a title, a description, a header and a footer.",
    )
    assert.ok(
      firstSentence('data-table').startsWith(
        "RemixCN's Data Table ports shadcn/ui's Data Table recipe to Remix V3, as source you copy into your app: a typed data table on Table",
      ),
    )
    assert.ok(
      firstSentence('aspect-ratio').endsWith(
        'to Remix V3, as source you copy into your app: an aspectRatio() mixin that keeps your own element at a width-to-height ratio with the native aspect-ratio property.',
      ),
    )
    assert.ok(firstSentence('sonner').includes("into your app: Sonner's Toaster and toast() names"))
    assert.ok(
      firstSentence('form').startsWith(
        'Form is a RemixCN component for Remix V3, written for RemixCN rather than ported from a shadcn/ui component, as source you copy into your app: a native form that posts to your action',
      ),
    )
    let message = componentPages.find((page) => page.reference!.name === 'ai-message')!
    assert.ok(
      message.summary.startsWith(
        "RemixCN's Message ports the Message pattern of shadcn/ui's AI Elements to Remix V3, as source you copy into your app: one turn of a conversation",
      ),
    )
  })

  it("show a file another item ships exactly as that item's files to copy have it", () => {
    for (let page of componentPages) {
      let name = page.reference!.name
      for (let file of installedSources([name]).filter((candidate) => candidate.item !== name)) {
        let copy = manualSources(file.item).find((candidate) => candidate.installsTo === file.installsTo)
        assert.equal(copy?.code, file.code, `${name}: ${file.installsTo}`)
      }
    }
  })

  it('list in the rendered API reference every runtime export of the component file, and nothing it lacks', async () => {
    for (let page of componentPages) {
      let { target } = componentReference(page.reference!.name)
      let html = await renderToString(jsx(page.Content, {}))
      let start = html.indexOf('id="api-reference"')
      assert.ok(start >= 0, `${target}: the page renders no API reference`)
      let section = html.slice(start, html.indexOf('<h2', start))
      let types = section.indexOf('id="api-types"')
      let exportsShown = types >= 0 ? section.slice(0, types) : section
      let headings = [...exportsShown.matchAll(/<h3 [^>]*><code[^>]*>([^<]+)<\/code><\/h3>/g)]
      let rows = [...exportsShown.matchAll(/role="region" aria-label="([^"]*)"[^>]*>([\s\S]*?)<\/table>/g)]
        .filter(([, label]) => label!.endsWith(' functions and values') || label!.includes(' parts from '))
        .flatMap(([, , table]) => [...table!.matchAll(/<tr[^>]*><td[^>]*><code[^>]*>([^<]+)<\/code><\/td>/g)])
      // A recipe's examples live in its own file: the page shows them as examples, not as parts.
      let shown = page.reference!.exampleFile === target ? page.reference!.examples : []
      let rendered = [...headings, ...rows]
        .map(([, name]) => name!)
        .concat(shown)
        .sort()
      let runtime = Object.keys(await import(new URL(target, root).href)).sort()
      assert.deepEqual(rendered, runtime, `${target}: ${rendered.join(',')} vs ${runtime.join(',')}`)
    }
  })

  it("promise that preventDefault() keeps the state only for Dialog's proposal, not for its completion", async () => {
    let page = componentPages.find((page) => page.reference!.name === 'dialog')!
    let html = await renderToString(jsx(page.Content, {}))
    let text = (event: string) => {
      let start = html.indexOf(`aria-labelledby="api-${event.toLowerCase()}"`)
      assert.ok(start >= 0, `the reference has no ${event} section`)
      return html
        .slice(start, html.indexOf('</section>', start))
        .replace(/<[^>]+>/g, '')
        .replace(/\s+/g, ' ')
    }
    assert.match(text('DialogChangeEvent'), /preventDefault\(\) keeps the current state/)
    let complete = text('DialogChangeCompleteEvent')
    assert.doesNotMatch(complete, /keeps the current state/)
    assert.match(complete, /preventDefault\(\) changes nothing/)
  })

  it('give each role that Object.assign() adds to a mixin, such as pagination.link(), its own entry in the rendered API reference', async () => {
    for (let page of componentPages) {
      let { target } = componentReference(page.reference!.name)
      let source = readFileSync(new URL(target, root), 'utf8')
      let module: Record<string, unknown> = await import(new URL(target, root).href)
      let mixinRoot = (name: string) => {
        let root = new RegExp(`^export const ${name} = Object\\.assign\\(([\\w$]+),`, 'm').exec(source)?.[1]
        let start = root ? source.indexOf(`function ${root}(`) : -1
        return start >= 0 && source.slice(start, source.indexOf(' {\n', start)).includes('MixInput')
      }
      let namespaces = Object.entries(module).filter(([name, value]) => typeof value === 'function' && mixinRoot(name))
      if (namespaces.length === 0) continue
      let html = await renderToString(jsx(page.Content, {}))
      for (let [name, value] of namespaces) {
        for (let [role, member] of Object.entries(value as object)) {
          if (typeof member !== 'function') continue
          let id = `api-${name.toLowerCase()}-${role.toLowerCase()}`
          assert.ok(html.includes(`id="${id}"`), `${target}: ${name}.${role} has no entry #${id}`)
        }
      }
    }
  })

  it('show examples that the example file exports as components', async () => {
    for (let page of componentPages) {
      let { examples, exampleFile } = page.reference!
      assert.ok(examples.length > 0, `${page.title} shows no example`)
      let module = (await import(new URL(exampleFile, root).href)) as Record<string, unknown>
      for (let name of examples) assert.equal(typeof module[name], 'function', `${exampleFile} exports no ${name}`)
    }
  })

  it('open with a lead example before Installation, and list the others under Examples in the outline', () => {
    for (let page of componentPages) {
      let { examples, lead, name } = page.reference!
      assert.ok(lead && examples.includes(lead), `${name} opens with no example`)
      let below = page.sections.find((section) => section.id === 'examples')
      let others = examples.filter((example) => example !== lead)
      assert.equal(below?.subsections?.length ?? 0, others.length, name)
      // A lead with no other example keeps the Examples link on the page itself, see test/site-previews.test.e2e.ts.
      if (others.length === 0) assert.equal(below, undefined, `${name} keeps an empty Examples section`)
      for (let subsection of below?.subsections ?? []) assert.match(subsection.id, /^example-[a-z0-9-]+$/)
    }
    let lead = (name: string) => componentPages.find((page) => page.reference!.name === name)!.reference!.lead
    // Base UI's Calendar opens with its demo, and its Direction page with a login card in Arabic (#243).
    assert.equal(lead('calendar'), 'CalendarDemo')
    assert.equal(lead('direction'), 'DirectionDemo')
    // Base UI's Trace and Typography pages open with trace-demo and typography-demo (#208).
    assert.equal(lead('trace'), 'TraceDemo')
    assert.equal(lead('typography'), 'TypographyDemo')
    let calendar = componentPages.find((page) => page.reference!.name === 'calendar')!
    // Base UI's examples in its order, then RemixCN's own (#243).
    assert.deepEqual(
      calendar.sections.find((section) => section.id === 'examples')!.subsections!.map((subsection) => subsection.id),
      [
        'example-persian-hijri-jalali-calendar',
        'example-basic',
        'example-range',
        'example-month-and-year-selector',
        'example-with-presets',
        'example-with-time',
        'example-booked-dates',
        'example-custom-days',
        'example-week-numbers',
        'example-right-to-left',
        'example-single',
        'example-multiple',
        'example-range-multiple-months',
        'example-in-card',
        'example-in-popover',
      ],
    )
    let button = componentPages.find((page) => page.reference!.name === 'button')!
    // Base UI's Button, Button Group, Toggle and Toggle Group open with their demos (#242).
    assert.equal(button.reference!.lead, 'ButtonDemo')
    assert.equal(lead('button-group'), 'ButtonGroupDemo')
    assert.equal(lead('toggle'), 'ToggleDemo')
    assert.equal(lead('toggle-group'), 'ToggleGroupDemo')
    assert.deepEqual(button.sections.find((section) => section.id === 'examples')!.subsections!.slice(0, 2), [
      { id: 'example-size', title: 'Size' },
      { id: 'example-default', title: 'Default' },
    ])
  })

  it('lead with the example a page names, and refuse one it leaves out', () => {
    let dialog = {
      name: 'dialog',
      usage: "import { dialog } from '#remixcn/ui/dialog.tsx'",
      accessibility: () => null,
      withoutJavaScript: () => null,
    }
    let examples = {
      module: dialogExamples,
      exclude: ['DialogStartsOpen'],
      props: { DialogWithForm: { action: '/customers' } },
    }

    let page = componentPage({ ...dialog, examples: { ...examples, lead: 'DialogControlled' } })
    assert.equal(page.reference!.lead, 'DialogControlled')
    let below = page.sections.find((section) => section.id === 'examples')!.subsections!
    assert.equal(below[0]!.id, 'example-with-form')
    assert.ok(below.every((subsection) => subsection.id !== 'example-controlled'))
    assert.throws(
      () => componentPage({ ...dialog, examples: { ...examples, lead: 'DialogStartsOpen' } }),
      /the lead example DialogStartsOpen is one the page leaves out/,
    )
  })

  it("list the examples that match Base UI's demos in its order in the outline", () => {
    // Each page's Base UI demos, in the order its pinned page shows them
    // (apps/v4/content/docs/components/base/<name>.mdx at 96da9cc), by the
    // RemixCN example's outline id, leaving out the lead and the demos with no
    // RemixCN example. A page a parity batch compared follows the live page of
    // its capture instead (R-1229).
    let reference: Record<string, string[]> = {
      button: [
        'size',
        'default',
        'outline',
        'secondary',
        'ghost',
        'destructive',
        'link',
        'icon',
        'with-icon',
        'rounded',
        'spinner',
        'button-group',
        'login-link',
        'right-to-left',
      ],
      checkbox: ['invalid', 'basic', 'with-description', 'disabled', 'group', 'select-all', 'rtl'],
      'button-group': [
        'orientation',
        'size',
        'nested',
        'separator',
        'split',
        'with-input',
        'input-group',
        'dropdown-menu',
        'select',
        'popover',
        'right-to-left',
      ],
      combobox: [
        'multiple',
        'with-clear',
        'with-groups',
        'with-custom-items',
        'invalid',
        'disabled',
        'auto-highlight',
        'in-popup',
        'input-addon',
        'right-to-left',
      ],
      dialog: ['custom-close-button', 'no-close-button', 'with-sticky-footer', 'scrollable-content', 'right-to-left'],
      drawer: ['sides', 'with-swipe-handle', 'nested', 'non-modal', 'snap-points', 'responsive'],
      field: [
        'inputs',
        'textareas',
        'native-selects',
        'sliders',
        'fieldset',
        'checkboxes',
        'radios',
        'switches',
        'choice-card',
        'field-group',
        'rtl',
        'responsive',
      ],
      input: [
        'basic',
        'field',
        'field-group',
        'disabled',
        'invalid',
        'file',
        'inline',
        'grid',
        'required',
        'badge',
        'input-group',
        'button-group',
        'form',
        'rtl',
      ],
      'input-group': [
        'inline-start',
        'inline-end',
        'block-start',
        'block-end',
        'icon',
        'text',
        'button',
        'kbd',
        'dropdown',
        'spinner',
        'textarea',
        'custom-input',
        'rtl',
      ],
      'input-otp': [
        'digits-only',
        'with-separator',
        'disabled',
        'controlled',
        'invalid',
        'four-digits',
        'alphanumeric',
        'form',
        'rtl',
      ],
      sheet: ['sides', 'no-close-button', 'right-to-left'],
      label: ['label-in-field', 'rtl'],
      'radio-group': ['with-descriptions', 'choice-card', 'with-fieldset', 'disabled', 'invalid', 'rtl'],
      select: ['item-aligned', 'with-groups', 'large-list', 'disabled', 'invalid', 'right-to-left'],
      switch: ['with-description', 'choice-card', 'disabled', 'invalid', 'sizes', 'rtl'],
      textarea: ['field', 'disabled', 'invalid', 'button', 'rtl'],
      toggle: ['outline', 'with-text', 'sizes', 'disabled', 'right-to-left'],
      'toggle-group': ['outline', 'sizes', 'spacing', 'vertical', 'disabled', 'custom', 'right-to-left'],
    }
    for (let [name, demos] of Object.entries(reference)) {
      let page = componentPages.find((candidate) => candidate.reference!.name === name)!
      let outline = page.sections.find((section) => section.id === 'examples')!.subsections!.map(({ id }) => id)
      let ids = demos.map((demo) => `example-${demo}`)
      assert.deepEqual(
        outline.filter((id) => ids.includes(id)),
        ids,
        name,
      )
    }
  })

  it('put the examples Base UI shows in its order, and leave the others where they are', () => {
    assert.deepEqual(
      arrangeExamples(
        ['A', 'x', 'B', 'C', 'y', 'D'].map((name) => ({ name })),
        ['D', 'C', 'A', 'B'],
      ).map(({ name }) => name),
      ['D', 'x', 'C', 'A', 'y', 'B'],
    )
    let dialog = componentPages.find((page) => page.reference!.name === 'dialog')!
    assert.deepEqual(
      dialog.sections.find((section) => section.id === 'examples')!.subsections!.map(({ id }) => id),
      [
        'example-custom-close-button',
        'example-no-close-button',
        'example-with-sticky-footer',
        'example-scrollable-content',
        'example-right-to-left',
        'example-with-choices',
        'example-non-modal',
        'example-controlled',
      ],
    )
    for (let order of [['DialogNonModal', 'DialogNonModal'], ['DialogStartsOpen'], ['DialogMissing']]) {
      assert.throws(() =>
        componentPage({
          name: 'dialog',
          usage: "import { dialog } from '#remixcn/ui/dialog.tsx'",
          accessibility: () => null,
          withoutJavaScript: () => null,
          examples: {
            module: dialogExamples,
            exclude: ['DialogStartsOpen'],
            order,
            props: { DialogWithForm: { action: '/customers' } },
          },
        }),
      )
    }
  })

  it('install the component file, its dependencies, the theme and the license texts', () => {
    for (let page of componentPages) {
      let reference = componentReference(page.reference!.name)
      let paths = reference.files.map((file) => file.path)
      assert.ok(paths.includes(reference.target), `${reference.name} misses ${reference.target}`)
      for (let path of ['registry/lib/theme.css', 'LICENSE', 'THIRD_PARTY_NOTICES.md'])
        assert.ok(paths.includes(path), `${reference.name} misses ${path}`)
      for (let file of reference.files) assert.match(file.installsTo, /^app\/ui\/public\//, file.path)
      assert.equal(reference.payload, `https://remixcn.com/r/${reference.name}.json`)
    }
  })

  it('explain the #remixcn/ aliases only under a usage that imports through them, so Form keeps its relative import', async () => {
    let usageText = async (name: string) => {
      let page = componentPages.find((candidate) => candidate.reference!.name === name)!
      let html = await renderToString(jsx(page.Content, {}))
      return html.slice(html.indexOf('id="usage"'), html.indexOf('id="api-reference"'))
    }
    let aliasNote = 'The snippet imports through the'

    assert.ok((await usageText('button')).includes(aliasNote))
    let form = await usageText('form')
    assert.ok(form.includes('../ui/public/components/form.tsx'))
    assert.ok(!form.includes(aliasNote), form)
  })

  it("show Alert Dialog's controlled close as TSX that parses, on its page and in its guide", async () => {
    let page = componentPages.find((entry) => entry.reference!.name === 'alert-dialog')!.reference!.usage
    let guide = readFileSync(new URL('docs/components/alert-dialog.md', root), 'utf8').match(
      /```tsx\n([\s\S]*?)```/,
    )![1]
    for (let [where, usage] of [
      ['page', page],
      ['guide', guide],
    ]) {
      assert.ok(usage.includes('open={open}'), `the ${where} shows the controlled dialog`)
      await format(usage, { filepath: 'usage.tsx' }).catch((error: Error) => {
        throw new Error(`the ${where}'s usage doesn't parse: ${error.message.split('\n')[0]}`)
      })
    }
  })

  it('install every file their usage imports, and name each extra item in the command', () => {
    for (let page of componentPages) {
      let { name, usage, installs, files } = page.reference!
      assert.equal(installs[0], name)
      for (let [, directory, file] of usage.matchAll(/from '#remixcn\/(ui|lib|components)\/([^']+)'/g)) {
        let path = `registry/${directory === 'components' ? 'examples' : directory}/${file}`
        assert.ok(files.includes(path), `${name}'s usage imports ${path}, which its install list lacks`)
      }
    }
    let select = componentPages.find((page) => page.reference!.name === 'select')!.reference!
    assert.deepEqual(select.installs, ['select', 'field'])
    let checkbox = componentPages.find((page) => page.reference!.name === 'checkbox')!.reference!
    assert.deepEqual(checkbox.installs, ['checkbox'])
  })

  it("lead with shadcn's command for every item of the install list, in order, each in the @remixcn registry", () => {
    let items = new Set(registry.items.map((item) => item.name))
    for (let page of componentPages) {
      let { installs } = page.reference!
      for (let name of installs) assert.ok(items.has(name), `${name} isn't an item of the registry`)
    }
    assert.equal(shadcnAddCommand(['button']), shadcnCommands.namespaced)
    assert.equal(shadcnAddCommand(['button']), 'npx shadcn@latest add @remixcn/button')
    assert.equal(shadcnAddCommand(['select', 'field']), 'npx shadcn@latest add @remixcn/select @remixcn/field')
  })

  it("offer shadcn's command with each item's URL for an app without the @remixcn registry", () => {
    assert.equal(shadcnUrlCommand(['button']), shadcnCommands.url)
    assert.equal(
      shadcnUrlCommand(['select', 'field']),
      'npx shadcn@latest add https://remixcn.com/r/select.json https://remixcn.com/r/field.json',
    )
  })

  it('show each file to copy by hand with its imports relative and everything else as the registry holds it', () => {
    for (let names of [['button'], ['dialog'], ['select', 'field']]) {
      let sources = installedSources(names)
      assert.deepEqual(
        sources.map(({ code: _code, ...file }) => file),
        installedFiles(names),
      )
      for (let file of sources) {
        let original = readFileSync(new URL(file.path, root), 'utf8')
        assert.doesNotMatch(file.code, /#remixcn\//, `${file.installsTo} keeps an alias import`)
        assert.equal(file.code.replace(/'(\.\.?\/[^']+)'/g, "'_'"), original.replace(/'#remixcn\/[^']+'/g, "'_'"))
      }
    }
    let button = installedSources(['button']).find((file) => file.path === 'registry/ui/button.tsx')!
    assert.ok(button.code.includes("from '../../lib/styles.ts'"))
  })

  it('cover the edge cases, the related components and each upstream package of the advanced entries', () => {
    for (let name of advanced) {
      let page = componentPages.find((candidate) => candidate.reference!.name === name)
      assert.ok(page, `${name} has no page`)
      let ids = page.sections.map((section) => section.id)
      for (let id of ['loading-errors-and-edge-cases', 'without-javascript', 'related', 'credits'])
        assert.ok(ids.includes(id), `${name} has no ${id} section`)
      assert.ok(page.reference!.related.length > 0, `${name} links no related component`)

      let entry = [...catalog.entries, ...catalog.patterns].find((candidate) => candidate.name === name)!
      let packages = entry.upstreamImports.filter((upstream) => !everywhere.has(upstream))
      assert.deepEqual([...page.reference!.replaces].sort(), packages.sort(), `${name} upstream packages`)
      if (packages.length > 0) assert.ok(ids.includes('in-place-of-upstream-packages'), name)
    }
  })

  it('refuse to build a page that shows no example, such as Form without its InvoiceForm mapping', () => {
    let form = {
      name: 'form',
      usage: "import { InvoiceForm } from '#remixcn/components/form.tsx'",
      accessibility: () => null,
      withoutJavaScript: () => null,
    }
    assert.throws(
      () => componentPage({ ...form, examples: { module: formExamples } }),
      /form: .* has no example to show/,
    )
    let page = componentPage({
      ...form,
      examples: { module: formExamples, include: ['InvoiceForm'], props: { InvoiceForm: { action: '/invoices' } } },
    })
    assert.deepEqual(page.reference!.examples, ['InvoiceForm'])
  })

  it('link only related pages that exist, and never themselves', () => {
    for (let page of componentPages) {
      for (let name of page.reference!.related) {
        assert.ok([...catalogNames, ...patternNames].includes(name), `${page.title} links ${name}, which has no page`)
        assert.notEqual(name, page.reference!.name)
      }
    }
  })

  it('link the base Message and AI Message to each other', () => {
    let related = (name: string) => componentPages.find((page) => page.reference!.name === name)!.reference!.related
    assert.ok(related('message').includes('ai-message'), 'Message links no AI Message')
    assert.ok(related('ai-message').includes('message'), 'AI Message links no Message')
  })

  it("show Model Selector's menu on the caller's own button and menu, as TSX that parses", async () => {
    let usage = componentPages.find((page) => page.reference!.name === 'model-selector')!.reference!.usage
    assert.ok(usage.includes('<button mix={modelSelector.trigger()}>') && usage.includes('mix={menu.radioItem('), usage)
    await format(usage, { filepath: 'usage.tsx' }).catch((error: Error) => {
      throw new Error(`Model Selector's usage doesn't parse: ${error.message.split('\n')[0]}`)
    })
  })

  it("show Prompt Input's roles on the caller's own form, as TSX that parses", async () => {
    let usage = componentPages.find((page) => page.reference!.name === 'prompt-input')!.reference!.usage
    assert.ok(usage.includes('promptInput(),') && usage.includes('promptInput.remove(file)'), usage)
    await format(usage, { filepath: 'usage.tsx' }).catch((error: Error) => {
      throw new Error(`Prompt Input's usage doesn't parse: ${error.message.split('\n')[0]}`)
    })
  })

  it("list the fields of Prompt Input's submit event as the event carries them", async () => {
    let page = componentPages.find((page) => page.reference!.name === 'prompt-input')!
    let html = await renderToString(jsx(page.Content, {}))
    let table = html.slice(html.indexOf('aria-label="PromptInputSubmitEvent fields"'))
    let rows = table
      .slice(0, table.indexOf('</table>'))
      .match(/<tr[\s\S]*?<\/tr>/g)!
      .slice(1)
    let fields = rows.map((row) => row.match(/<code[^>]*>([^<]+)<\/code>/)![1])

    let event = new PromptInputSubmitEvent(
      'Hi',
      [],
      () => new FormData(),
      () => {},
    )
    assert.deepEqual(fields, ['text', 'files', 'formData', 'clear'])
    assert.ok(
      fields.every((field) => field! in event),
      'the event lacks a field the page lists',
    )
  })

  it('are found in the search by their exports', () => {
    let menubar = searchEntries.find((entry) => entry.href === href('docs/components/menubar/'))
    assert.ok(menubar?.keywords.includes('onMenuOpenChange'))
    let select = searchEntries.find((entry) => entry.href === href('docs/components/select/'))
    assert.ok(select?.keywords.includes('onSelectChange'))
    let dataTable = searchEntries.find((entry) => entry.href === href('docs/components/data-table/'))
    assert.ok(dataTable?.keywords.includes('sortDataTableRows'))
    let sonner = searchEntries.find((entry) => entry.href === href('docs/components/sonner/'))
    assert.ok(sonner?.keywords.includes('toast'))
    let tool = searchEntries.find((entry) => entry.href === href('docs/ai-elements/tool/'))
    assert.ok(tool?.keywords.includes('toolView'))
    assert.equal(tool?.group, 'AI Elements')
  })

  it('show each pattern its demo or example first, and credit its AI Elements page, source and demo', () => {
    for (let name of patternNames) {
      let page = componentPages.find((candidate) => candidate.reference!.name === name)!
      let { examples, exampleFile } = page.reference!
      assert.equal(exampleFile, componentReference(name).target)
      assert.match(examples[0]!, /(Demo|Example)$/, `${name} leads with ${examples[0]}`)
      let { upstream, kind } = componentReference(name)
      assert.equal(kind, 'pattern')
      assert.match(upstream.docs, /^https:\/\/ui\.shadcn\.com\/docs\/ai-elements\/base\//)
      assert.ok(upstream.example, `${name} has no upstream demo`)
    }
  })
})
