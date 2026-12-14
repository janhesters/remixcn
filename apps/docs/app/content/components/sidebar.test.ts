import * as assert from 'remix/assert'
import { describe, it } from 'remix/test'

import * as collapsible from '../../../../../registry/ui/collapsible.tsx'
import * as dropdownMenu from '../../../../../registry/ui/dropdown-menu.tsx'
import * as sidebar from '../../../../../registry/ui/sidebar.tsx'
import { createDocsSite } from '../../router.tsx'
import { href } from '../../site.ts'
import { cookieRoute, page, partSnippets, partUsage } from './sidebar.tsx'

const sources: Array<[RegExp, Record<string, unknown>, string]> = [
  [/^(?:get)?[Ss]idebar/, sidebar, 'registry/ui/sidebar.tsx'],
  [/^[Dd]ropdownMenu/, dropdownMenu, 'registry/ui/dropdown-menu.tsx'],
  [/^(?:collapsible|onCollapsibleChange|CollapsibleChangeEvent)$/, collapsible, 'registry/ui/collapsible.tsx'],
]

/** The components a snippet renders, the functions it calls, and the names it imports. */
function namesIn(code: string): Set<string> {
  let tags = [...code.matchAll(/<([A-Z]\w*)/g)].map((match) => match[1]!)
  let calls = [...code.matchAll(/\b([a-z]\w*)\(/g)].map((match) => match[1]!)
  let imports = [...code.matchAll(/import\s*(?:type\s*)?\{([^}]*)\}/g)].flatMap((match) =>
    match[1]!
      .split(',')
      .map((name) => name.trim())
      .filter(Boolean),
  )
  return new Set([...tags, ...calls, ...imports])
}

describe("the Sidebar page's usage sections", () => {
  it('give every part #567 names, and controlled state, a section the outline lists under Usage', () => {
    let usage = page.sections.find((section) => section.id === 'usage')
    assert.deepEqual(
      usage?.subsections?.map((subsection) => subsection.id),
      [
        'sidebarheader',
        'sidebarfooter',
        'sidebargroup',
        'sidebarmenuaction',
        'sidebarmenusub',
        'sidebarmenubadge',
        'sidebarmenuskeleton',
        'sidebartrigger',
        'sidebarrail',
        'controlled-sidebar',
      ],
    )
    assert.deepEqual(
      usage?.subsections?.map((subsection) => subsection.id),
      partUsage.map((part) => part.id),
    )
  })

  it('name only exports of the files they import from', () => {
    let checked = 0
    for (let [name, code] of Object.entries(partSnippets)) {
      for (let used of namesIn(code)) {
        let source = sources.find(([pattern]) => pattern.test(used))
        if (!source) continue
        assert.ok(used in source[1], `${name} uses ${used}, which ${source[2]} doesn't export`)
        checked++
      }
    }
    assert.ok(checked > 20, `checked only ${checked} names`)
  })

  it('import each name from the registry file that exports it', async () => {
    let checked = 0
    let usage = page.reference?.usage ?? ''
    assert.ok(usage.includes("from '#remixcn/ui/sidebar.tsx'"), 'the lead usage imports from sidebar.tsx')
    for (let [name, code] of Object.entries({ usage, ...partSnippets, cookieRoute })) {
      for (let [, names, file] of code.matchAll(
        /import\s*(?:type\s*)?\{([^}]*)\}\s*from\s*'#remixcn\/ui\/([\w-]+\.tsx)'/g,
      )) {
        let source: Record<string, unknown> = await import(`../../../../../registry/ui/${file}`)
        for (let imported of names!
          .split(',')
          .map((part) => part.trim())
          .filter(Boolean)) {
          assert.ok(imported in source, `${name} imports ${imported} from ${file}, which doesn't export it`)
          checked++
        }
      }
    }
    assert.ok(checked > 5, `checked only ${checked} imports`)
  })

  it('name each labelled list with a label the snippet itself renders', () => {
    for (let [name, code] of Object.entries(partSnippets)) {
      let ids = new Set([...code.matchAll(/\sid="([^"]+)"/g)].map(([, id]) => id))
      for (let [, id] of code.matchAll(/aria-labelledby="([^"]+)"/g)) {
        assert.ok(ids.has(id), `${name} names its list with #${id}, which it doesn't render`)
      }
    }
  })

  it('name the list the SidebarMenuSkeleton snippet holds Teams, with the label it renders', () => {
    let code = partSnippets.menuSkeleton
    let [, id] = code.match(/<SidebarMenu\s[^>]*aria-labelledby="([^"]+)"/) ?? []
    assert.ok(id, "the skeleton's SidebarMenu names itself with aria-labelledby")
    let [, label] = code.match(new RegExp(`\\sid="${id}"[^>]*>([^<]*)<`)) ?? []
    assert.equal(label?.trim(), 'Teams')
  })

  it('render each section with its heading, and link only to parts of the page that exist', async () => {
    let site = await createDocsSite()
    try {
      let response = await site.fetch(new Request(new URL(href('docs/components/sidebar/'), 'http://localhost')))
      assert.equal(response.status, 200)
      let html = await response.text()
      let ids = new Set([...html.matchAll(/\sid="([^"]+)"/g)].map(([, id]) => id))
      for (let part of partUsage) assert.ok(ids.has(part.id), `no heading with the id ${part.id}`)
      let missing = [...html.matchAll(/\shref="#([^"]*)"/g)]
        .map(([, fragment]) => decodeURIComponent(fragment!))
        // The examples' own placeholder links are `#`, which names no part.
        .filter((fragment) => fragment !== '' && !ids.has(fragment))
      assert.deepEqual(missing, [], 'fragments without a target on the Sidebar page')
      let triggerSection = html.slice(html.indexOf('id="sidebartrigger"'), html.indexOf('id="sidebarrail"'))
      assert.match(
        triggerSection,
        /href="#example-demo"/,
        'the trigger section links the Demo, which shows the trigger',
      )
    } finally {
      await site.close()
    }
  })
})
