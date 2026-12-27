import { readFileSync } from 'node:fs'
import { fileURLToPath } from 'node:url'

import * as assert from 'remix/assert'
import { describe, it } from 'remix/test'

import {
  checkBlockInventory,
  checkBrowserPackage,
  checkCatalog,
  checkCatalogBlocks,
  checkCatalogCharts,
  checkCliImport,
  checkCliPackage,
  checkImport,
  checkInventory,
  checkPackageMetadata,
  checkRegistryFiles,
  checkSourceHeader,
  checkPagesWorkflow,
  checkNightlyWorkflow,
  checkWorkflow,
  findCssImports,
  findFontFaces,
  findTailwindDirectives,
  parseResolutionTrace,
  seoPhrase,
} from './contracts.ts'
import type { Catalog } from './contracts.ts'

describe('parseResolutionTrace', () => {
  it("reads each file's module imports and type references from TypeScript's trace", () => {
    let trace = [
      "======== Resolving type reference directive 'react', containing file '/app/registry/ui/badge.tsx', root directory '/app/node_modules/@types'. ========",
      "======== Type reference directive 'react' was not resolved. ========",
      "======== Resolving module 'remix/component/jsx-runtime' from '/app/registry/ui/badge.tsx'. ========",
      "Module resolution kind is not specified, using 'NodeNext'.",
      "======== Module name 'remix/component/jsx-runtime' was successfully resolved to '/app/node_modules/remix/dist/component/jsx-runtime.d.ts'. ========",
      "======== Resolving module 'react' from '/app/registry/ui/badge.tsx'. ========",
      "======== Resolving module '#remixcn/lib/cx.ts' from '/app/registry/ui/card.tsx'. ========",
      "======== Resolving module './runtime.ts' from '/app/node_modules/remix/dist/component.d.ts'. ========",
    ].join('\n')

    assert.deepEqual(
      parseResolutionTrace(trace),
      new Map([
        ['/app/registry/ui/badge.tsx', ['react', 'remix/component/jsx-runtime']],
        ['/app/registry/ui/card.tsx', ['#remixcn/lib/cx.ts']],
        ['/app/node_modules/remix/dist/component.d.ts', ['./runtime.ts']],
      ]),
    )
  })
})

describe('findCssImports', () => {
  it('finds quoted and url() @import targets', () => {
    let css = `@import "tailwindcss";\n@import url('./tokens.css') layer(base);\n@import url(./reset.css);`

    assert.deepEqual(findCssImports(css), ['tailwindcss', './tokens.css', './reset.css'])
  })

  it('ignores @import inside comments and strings', () => {
    let css = `/* @import "tailwindcss"; */\n.note::before { content: "@import 'tailwindcss';"; }`

    assert.deepEqual(findCssImports(css), [])
  })
})

describe('findTailwindDirectives', () => {
  it('finds Tailwind at-rules in CSS', () => {
    let css = `@tailwind base;\n.button { @apply px-4; }\n.card { color: gray; }`

    assert.deepEqual(findTailwindDirectives(css), ['@tailwind', '@apply'])
  })

  it('finds nothing in plain CSS, comments or strings', () => {
    let css = `@layer base { :root { --radius: 4px; } }\n/* @apply px-4; */\n.tip::after { content: '@tailwind'; }`

    assert.deepEqual(findTailwindDirectives(css), [])
  })
})

describe('findFontFaces', () => {
  it('counts @font-face rules, which load font files', () => {
    let css = `@font-face { font-family: Inter; src: url('./inter.woff2'); }\n.body { font-family: Inter; }`

    assert.equal(findFontFaces(css), 1)
  })

  it('ignores @font-face inside comments and strings', () => {
    let css = `/* @font-face { } */\n.note::before { content: '@font-face'; }\n:root { --font-sans: system-ui; }`

    assert.equal(findFontFaces(css), 0)
  })
})

describe('checkSourceHeader', () => {
  let license = 'License texts: https://github.com/janhesters/remixcn/blob/main/THIRD_PARTY_NOTICES.md'

  it('accepts the installed-source header in line comments', () => {
    let source = [
      '// RemixCN Button: https://remixcn.com/',
      '// Copyright (c) 2026 Jan Hesters. MIT License.',
      '// Adapted from shadcn/ui (MIT, Copyright (c) 2023 shadcn).',
      `// ${license}`,
      "import { css } from 'remix/component'",
    ].join('\n')

    assert.deepEqual(checkSourceHeader(source, 'Button'), [])
  })

  it('accepts the same header as a CSS block comment', () => {
    let source = [
      '/*',
      ' * RemixCN Theme: https://remixcn.com/',
      ' * Copyright (c) 2026 Jan Hesters. MIT License.',
      ` * ${license}`,
      ' */',
      '@layer base, rmx, app;',
    ].join('\n')

    assert.deepEqual(checkSourceHeader(source, 'Theme'), [])
  })

  it('reports a missing header and one that names another entry', () => {
    assert.deepEqual(checkSourceHeader("import { css } from 'remix/component'", 'Button'), [
      'must start with the installed-source header from SOURCES.md',
    ])

    let source = [
      '// RemixCN Badge: https://remixcn.com/',
      '// Copyright (c) 2025 Jan Hesters.',
      '// Adapted from shadcn/ui.',
    ].join('\n')

    assert.deepEqual(checkSourceHeader(source, 'Button'), [
      'header must start with "RemixCN Button: https://remixcn.com/"',
      'header must carry "Copyright (c) 2026 Jan Hesters. MIT License."',
      `header must end with "${license}"`,
    ])
  })
})

describe('checkImport', () => {
  it('allows remix/component and the #remixcn aliases', () => {
    for (let specifier of [
      'remix/component',
      'remix/component/jsx-runtime',
      '#remixcn/ui/button.tsx',
      '#remixcn/lib/cx.ts',
      '#remixcn/components/ai-message.tsx',
      '#remixcn/components/blocks/sidebar-01/app-sidebar.tsx',
    ]) {
      assert.equal(checkImport(specifier, { allowRelative: false }), undefined, specifier)
    }
  })

  it("refuses an alias deeper than a block's own folder, or another folder under components", () => {
    for (let specifier of [
      '#remixcn/components/blocks/sidebar-01/nav/user.tsx',
      '#remixcn/components/blocks/page.tsx',
      '#remixcn/components/extras/sidebar-01/page.tsx',
      '#remixcn/ui/blocks/sidebar-01/page.tsx',
    ]) {
      assert.notEqual(checkImport(specifier, { allowRelative: false }), undefined, specifier)
    }
  })

  it('names each forbidden family', () => {
    let cases: Array<[string, RegExp]> = [
      ['react', /React/],
      ['react-dom/client', /React/],
      ['tailwindcss', /Tailwind/],
      ['tailwind-merge', /Tailwind/],
      ['@base-ui/react/dialog', /Base UI/],
      ['@radix-ui/react-dialog', /Radix/],
      ['radix-ui', /Radix/],
      ['@floating-ui/dom', /Floating UI/],
      ['@remix-run/ui/accordion', /@remix-run\/ui/],
    ]

    for (let [specifier, family] of cases) {
      assert.match(checkImport(specifier, { allowRelative: false }) ?? '', family)
    }
  })

  it('rejects Node built-ins, other packages and other remix entry points', () => {
    assert.match(checkImport('node:fs', { allowRelative: false }) ?? '', /Node built-in/)
    assert.match(checkImport('clsx', { allowRelative: false }) ?? '', /only remix\/component/)
    assert.match(checkImport('remix/component/server', { allowRelative: false }) ?? '', /only remix\/component/)
  })

  it('rejects relative imports in registry source but allows them elsewhere', () => {
    assert.match(checkImport('../lib/cx.ts', { allowRelative: false }) ?? '', /#remixcn\/lib\//)
    assert.equal(checkImport('./nav.tsx', { allowRelative: true }), undefined)
  })
})

function validCatalog(): Catalog {
  let pin = '96da9cc7f1aa10580a3741664e2a77c721206c00'
  let blob = `https://github.com/shadcn-ui/ui/blob/${pin}/apps/v4`
  return {
    name: 'RemixCN',
    namespace: '@remixcn',
    homepage: 'https://remixcn.com/',
    upstream: {
      shadcn: { repository: 'https://github.com/shadcn-ui/ui', commit: pin },
    },
    reconciliation: {
      sourceFiles: 3,
      docsPages: 3,
      docsOnlyRecipes: ['typography'],
      sourceOnly: ['sonner'],
      registryWithoutSource: [],
    },
    batches: [
      { id: 1, title: 'Core primitives', description: 'Static components.' },
      { id: 2, title: 'Feedback', description: 'Toasts.' },
    ],
    outOfScope: [{ name: 'Blocks', reason: 'Not in the first release.' }],
    entries: [
      {
        name: 'button',
        title: 'Button',
        kind: 'component',
        batch: 1,
        source: `${blob}/registry/bases/base/ui/button.tsx`,
        docs: 'https://ui.shadcn.com/docs/components/base/button',
        dependsOn: [],
        upstreamImports: ['@base-ui/react'],
        target: 'registry/ui/button.tsx',
      },
      {
        name: 'sonner',
        title: 'Sonner',
        kind: 'component',
        batch: 2,
        source: `${blob}/registry/bases/base/ui/sonner.tsx`,
        docs: 'https://ui.shadcn.com/docs/components/base/toast',
        compatibleWith: 'toast',
        dependsOn: ['toast'],
        upstreamImports: ['sonner'],
        target: 'registry/ui/sonner.tsx',
      },
      {
        name: 'toast',
        title: 'Toast',
        kind: 'component',
        batch: 2,
        source: `${blob}/registry/bases/base/ui/toast.tsx`,
        docs: 'https://ui.shadcn.com/docs/components/base/toast',
        dependsOn: ['button', 'use-timer'],
        upstreamImports: ['@base-ui/react'],
        target: 'registry/ui/toast.tsx',
      },
      {
        name: 'typography',
        title: 'Typography',
        kind: 'recipe',
        batch: 1,
        source: `${blob}/content/docs/components/base/typography.mdx`,
        docs: 'https://ui.shadcn.com/docs/components/base/typography',
        dependsOn: [],
        upstreamImports: [],
        target: 'registry/examples/typography.tsx',
      },
    ],
    helpers: [
      {
        name: 'use-timer',
        title: 'Timer',
        kind: 'helper',
        batch: 2,
        source: `${blob}/registry/bases/base/hooks/use-timer.ts`,
        dependsOn: [],
        upstreamImports: ['react'],
        target: 'registry/lib/use-timer.ts',
      },
    ],
  }
}

/**
 * The valid catalog with two AI Elements patterns in their own batches: Tool,
 * and a Toast pattern that installs as ai-toast because the base toast entry
 * keeps its name.
 */
function catalogWithPatterns(): Catalog {
  let catalog = validCatalog()
  let pin = catalog.upstream.shadcn.commit
  let page = `https://github.com/shadcn-ui/ui/blob/${pin}/apps/v4/content/docs/ai-elements/base`

  catalog.aiElements = { index: `${page}/meta.json`, docsPages: 2 }
  catalog.batches.push(
    { id: 3, title: 'Tool', description: 'Tool calls.', ticket: '#120' },
    { id: 4, title: 'AI Toast', description: 'Notifications.', ticket: '#124' },
  )
  catalog.patterns = [
    {
      name: 'tool',
      title: 'Tool',
      kind: 'pattern',
      batch: 3,
      source: `${page}/tool.mdx`,
      docs: 'https://ui.shadcn.com/docs/ai-elements/base/tool',
      example: `https://github.com/shadcn-ui/ui/blob/${pin}/apps/v4/examples/base/tool-demo.tsx`,
      dependsOn: ['button'],
      upstreamImports: ['ai', 'react'],
      target: 'registry/examples/tool.tsx',
    },
    {
      name: 'ai-toast',
      title: 'AI Toast',
      kind: 'pattern',
      batch: 4,
      source: `${page}/toast.mdx`,
      docs: 'https://ui.shadcn.com/docs/ai-elements/base/toast',
      dependsOn: ['toast', 'tool'],
      upstreamImports: ['react'],
      target: 'registry/examples/ai-toast.tsx',
    },
  ]
  return catalog
}

function pattern(catalog: Catalog, name: string) {
  let found = catalog.patterns?.find((entry) => entry.name === name)
  if (!found) throw new Error(`no pattern ${name}`)
  return found
}

describe('checkCatalog', () => {
  it('accepts a consistent catalog', () => {
    assert.deepEqual(checkCatalog(validCatalog()), [])
  })

  it('requires the one public origin as its homepage, so headers, registry and site agree', () => {
    let catalog = validCatalog()
    catalog.homepage = 'https://janhesters.github.io/remixcn/'

    assert.deepEqual(checkCatalog(catalog), [
      "catalog: homepage must be https://remixcn.com/, the site's one public origin",
    ])
  })

  it('requires a source pinned to the upstream commit', () => {
    let catalog = validCatalog()
    catalog.entries[0].source = 'https://github.com/shadcn-ui/ui/blob/main/apps/v4/registry/bases/base/ui/button.tsx'

    assert.deepEqual(checkCatalog(catalog), [
      'button: source must link a file at shadcn commit 96da9cc7f1aa10580a3741664e2a77c721206c00',
    ])
  })

  it('lets a helper, but not a component, link a file at another pinned upstream', () => {
    let catalog = validCatalog()
    catalog.upstream.baseUi = { repository: 'https://github.com/mui/base-ui', commit: 'abc123' }
    let baseUiFile =
      'https://github.com/mui/base-ui/blob/abc123/packages/react/src/utils/popups/interactions/useDismiss.ts'
    catalog.helpers[0].source = baseUiFile
    assert.deepEqual(checkCatalog(catalog), [])

    catalog.helpers[0].source =
      'https://github.com/mui/base-ui/blob/master/packages/react/src/utils/popups/interactions/useDismiss.ts'
    catalog.entries[0].source = baseUiFile
    assert.deepEqual(checkCatalog(catalog), [
      'button: source must link a file at shadcn commit 96da9cc7f1aa10580a3741664e2a77c721206c00',
      'use-timer: source must link a file at a pinned upstream commit',
    ])
  })

  it('lets an entry credit files it also adapts, only at a pinned upstream commit', () => {
    let catalog = validCatalog()
    catalog.upstream.remixUi = { repository: 'https://github.com/remix-run/remix', commit: 'def456' }
    catalog.entries[0].adaptedFrom = ['https://github.com/remix-run/remix/blob/def456/packages/ui/src/toast.tsx']
    assert.deepEqual(checkCatalog(catalog), [])

    catalog.entries[0].adaptedFrom = ['https://github.com/remix-run/remix/blob/main/packages/ui/src/toast.tsx']
    assert.deepEqual(checkCatalog(catalog), [
      'button: adaptedFrom must link a file at a pinned upstream commit: https://github.com/remix-run/remix/blob/main/packages/ui/src/toast.tsx',
    ])
  })

  it('requires a Components docs page for components and recipes', () => {
    let catalog = validCatalog()
    delete catalog.entries[3].docs

    assert.deepEqual(checkCatalog(catalog), ['typography: docs must link a page of the Components docs'])
  })

  it('requires an existing batch', () => {
    let catalog = validCatalog()
    catalog.entries[3].batch = 9

    assert.deepEqual(checkCatalog(catalog), ['typography: batch 9 does not exist'])
  })

  it('requires dependencies to exist and land in the same or an earlier batch', () => {
    let catalog = validCatalog()
    catalog.entries[0].dependsOn = ['toast', 'calendar']

    assert.deepEqual(checkCatalog(catalog), [
      'button: depends on toast, which lands in a later batch (2)',
      'button: depends on calendar, which is not in the catalog',
    ])
  })

  it('requires unique names', () => {
    let catalog = validCatalog()
    catalog.entries[3].name = 'button'
    catalog.entries[3].target = 'registry/examples/button.tsx'

    assert.ok(checkCatalog(catalog).includes('button: listed more than once'))
  })

  it('requires the target to match the kind', () => {
    let catalog = validCatalog()
    catalog.entries[3].target = 'registry/ui/typography.tsx'

    assert.deepEqual(checkCatalog(catalog), ['typography: a recipe belongs at registry/examples/typography.tsx'])
  })

  it('lets a helper be a TypeScript, TSX or CSS file in registry/lib', () => {
    for (let target of ['registry/lib/use-timer.ts', 'registry/lib/use-timer.tsx', 'registry/lib/use-timer.css']) {
      let catalog = validCatalog()
      catalog.helpers[0].target = target

      assert.deepEqual(checkCatalog(catalog), [], target)
    }

    let catalog = validCatalog()
    catalog.helpers[0].target = 'registry/lib/use-timer.js'

    assert.deepEqual(checkCatalog(catalog), ['use-timer: a helper belongs at registry/lib/use-timer.ts, .tsx or .css'])
  })

  it('lets a component name its RemixCN example file in registry/examples', () => {
    let catalog = validCatalog()
    catalog.entries[0].exampleTarget = 'registry/examples/button-example.tsx'
    assert.deepEqual(checkCatalog(catalog), [])

    catalog.entries[0].exampleTarget = 'registry/examples/buttons.tsx'
    catalog.entries[3].exampleTarget = 'registry/examples/typography-example.tsx'
    assert.deepEqual(checkCatalog(catalog), [
      'button: its example belongs at registry/examples/button-example.tsx',
      'typography: only a component names an example; a recipe is its own example',
    ])
  })

  it('requires a compatible entry to exist and be a dependency', () => {
    let catalog = validCatalog()
    catalog.entries[1].dependsOn = []
    catalog.entries[1].compatibleWith = 'toaster'

    assert.deepEqual(checkCatalog(catalog), [
      'sonner: compatible with toaster, which is not in the catalog',
      'sonner: must depend on toaster, the entry it is compatible with',
    ])
  })

  it('keeps out-of-scope collections out of the entries', () => {
    let catalog = validCatalog()
    catalog.outOfScope.push({ name: 'button', reason: 'Not now.' })

    assert.deepEqual(checkCatalog(catalog), ['button: listed as out of scope and as an entry'])
  })

  it('requires the reconciliation counts to match the entries', () => {
    let catalog = validCatalog()
    catalog.reconciliation.sourceFiles = 64
    catalog.reconciliation.docsOnlyRecipes = ['typography', 'data-table']

    assert.deepEqual(checkCatalog(catalog), [
      'reconciliation: 3 component entries, but sourceFiles says 64',
      'reconciliation: recipes are typography, but docsOnlyRecipes says typography, data-table',
    ])
  })

  it('accepts a companion recipe that links its guide and counts as no Components page', () => {
    let catalog = validCatalog()
    catalog.reconciliation.companionRecipes = ['form']
    catalog.entries.push({
      name: 'form',
      title: 'Form',
      kind: 'recipe',
      batch: 1,
      source:
        'https://github.com/shadcn-ui/ui/blob/96da9cc7f1aa10580a3741664e2a77c721206c00/apps/v4/content/docs/forms/react-hook-form.mdx',
      docs: 'https://ui.shadcn.com/docs/forms/react-hook-form',
      dependsOn: ['button'],
      upstreamImports: ['react-hook-form'],
      target: 'registry/examples/form.tsx',
    })

    assert.deepEqual(checkCatalog(catalog), [])
  })

  it('counts a companion recipe listed twice once', () => {
    let catalog = validCatalog()
    catalog.reconciliation.companionRecipes = ['form', 'form']
    catalog.entries.push({
      name: 'form',
      title: 'Form',
      kind: 'recipe',
      batch: 1,
      source:
        'https://github.com/shadcn-ui/ui/blob/96da9cc7f1aa10580a3741664e2a77c721206c00/apps/v4/content/docs/forms/react-hook-form.mdx',
      docs: 'https://ui.shadcn.com/docs/forms/react-hook-form',
      dependsOn: ['button'],
      upstreamImports: ['react-hook-form'],
      target: 'registry/examples/form.tsx',
    })

    assert.deepEqual(checkCatalog(catalog), [])
  })

  it('keeps companion recipes to recipe entries, and other entries to Components pages', () => {
    let catalog = validCatalog()
    catalog.reconciliation.companionRecipes = ['button']
    catalog.entries[3].docs = 'https://ui.shadcn.com/docs/forms/react-hook-form'

    assert.deepEqual(checkCatalog(catalog).slice(0, 2), [
      'button: only a recipe can be a companion recipe',
      'typography: docs must link a page of the Components docs',
    ])
  })

  it('requires each companion recipe to be an entry', () => {
    let catalog = validCatalog()
    catalog.reconciliation.companionRecipes = ['form']

    assert.deepEqual(checkCatalog(catalog), [
      'reconciliation: companion recipe form is not an entry',
      'reconciliation: 2 entries have their own docs page, but docsPages says 3',
    ])
  })

  it('requires every batch to hold an entry', () => {
    let catalog = validCatalog()
    catalog.batches.push({ id: 3, title: 'Empty', description: 'Nothing.' })

    assert.deepEqual(checkCatalog(catalog), ['batch 3 has no entries'])
  })
})

describe('checkCatalog with AI Elements patterns', () => {
  it('accepts patterns in their own ticketed batches', () => {
    assert.deepEqual(checkCatalog(catalogWithPatterns()), [])
  })

  it('requires the AI Elements page at the pinned commit and its docs URL', () => {
    let catalog = catalogWithPatterns()
    pattern(catalog, 'tool').source =
      'https://github.com/shadcn-ui/ui/blob/main/apps/v4/content/docs/ai-elements/base/tool.mdx'
    pattern(catalog, 'ai-toast').docs = 'https://ui.shadcn.com/docs/components/base/toast'
    pattern(catalog, 'ai-toast').example =
      'https://github.com/shadcn-ui/ui/blob/main/apps/v4/examples/base/toast-demo.tsx'

    assert.deepEqual(checkCatalog(catalog), [
      'tool: source must link apps/v4/content/docs/ai-elements/base/<pattern>.mdx at shadcn commit 96da9cc7f1aa10580a3741664e2a77c721206c00',
      'ai-toast: docs must link https://ui.shadcn.com/docs/ai-elements/base/toast, the page its source renders',
      'ai-toast: example must link a file in apps/v4/examples/base at shadcn commit 96da9cc7f1aa10580a3741664e2a77c721206c00',
    ])
  })

  it('installs a pattern under its upstream name, or ai-<name> when a base entry has that name', () => {
    let catalog = catalogWithPatterns()
    pattern(catalog, 'tool').name = 'ai-tool'
    pattern(catalog, 'ai-tool').target = 'registry/examples/ai-tool.tsx'
    pattern(catalog, 'ai-toast').dependsOn = ['toast']
    assert.deepEqual(checkCatalog(catalog), ['ai-tool: installs as tool, the name of its upstream page'])

    catalog = catalogWithPatterns()
    pattern(catalog, 'ai-toast').name = 'toast'
    pattern(catalog, 'toast').target = 'registry/examples/toast.tsx'
    assert.deepEqual(checkCatalog(catalog), [
      'toast: installs as ai-toast, so the base toast item keeps its name and install path',
      'toast: listed more than once',
    ])
  })

  it('reports two patterns for one upstream page and a count that misses the AI Elements index', () => {
    let catalog = catalogWithPatterns()
    let copy = { ...pattern(catalog, 'tool'), name: 'tools', target: 'registry/examples/tools.tsx' }
    catalog.patterns?.push(copy)

    assert.deepEqual(checkCatalog(catalog), [
      'tools: installs as tool, the name of its upstream page',
      'tools: links the same AI Elements page as tool',
      'aiElements: 3 patterns, but docsPages says 2',
    ])
  })

  it('keeps patterns and base entries in separate batches', () => {
    let catalog = catalogWithPatterns()
    catalog.entries[3].batch = 3
    pattern(catalog, 'tool').batch = 1

    assert.deepEqual(checkCatalog(catalog), [
      'typography: batch 3 is an AI Elements batch, which holds only patterns',
      'tool: batch 1 has no ticket; a pattern lands in a ticketed AI Elements batch',
    ])
  })

  it('ships a pattern as a recipe in registry/examples, which is its own example', () => {
    let catalog = catalogWithPatterns()
    pattern(catalog, 'tool').target = 'registry/ui/tool.tsx'
    pattern(catalog, 'ai-toast').exampleTarget = 'registry/examples/ai-toast-example.tsx'

    assert.deepEqual(checkCatalog(catalog), [
      'tool: a pattern belongs at registry/examples/tool.tsx',
      'ai-toast: only a component names an example; a pattern is its own example',
    ])
  })

  it('needs the AI Elements index to count patterns against', () => {
    let catalog = catalogWithPatterns()
    delete catalog.aiElements

    assert.deepEqual(checkCatalog(catalog), [
      'aiElements: needs the pinned index of the AI Elements pages to count the 2 patterns against',
    ])

    catalog = catalogWithPatterns()
    if (catalog.aiElements) catalog.aiElements.index = 'https://ui.shadcn.com/docs/ai-elements'
    assert.deepEqual(checkCatalog(catalog), [
      'aiElements: index must link apps/v4/content/docs/ai-elements/base/meta.json at shadcn commit 96da9cc7f1aa10580a3741664e2a77c721206c00',
    ])
  })
})

describe('checkInventory', () => {
  function catalogWithHandover(): Catalog {
    let catalog = catalogWithPatterns()
    catalog.handover = {
      request: 'R-1',
      date: '2026-11-30',
      absent: [
        { name: 'toast', owner: '#12' },
        { name: 'sonner', owner: '#12', delivered: '#40' },
      ],
    }
    return catalog
  }

  it('accepts an owner for every unshipped base entry, and a delivering PR for each that shipped since', () => {
    assert.deepEqual(checkInventory(catalogWithHandover(), ['button', 'sonner', 'typography', 'use-timer']), [])
  })

  it('reports a base entry that ships nothing and has no owner', () => {
    assert.deepEqual(checkInventory(catalogWithHandover(), ['sonner', 'typography']), [
      'button: the registry has no button item, and handover.absent names no owner for it',
    ])
  })

  it('leaves patterns and helpers to their own tickets', () => {
    assert.deepEqual(checkInventory(catalogWithHandover(), ['button', 'sonner', 'typography']), [])
  })

  it('keeps the delivered marks in step with registry.json', () => {
    assert.deepEqual(checkInventory(catalogWithHandover(), ['button', 'toast', 'typography']), [
      'handover: toast ships now, so it needs the PR that delivered it',
      'handover: sonner is marked delivered by #40, but the registry has no sonner item',
    ])
  })

  it('names only base entries, once each, with an owner ticket', () => {
    let catalog = catalogWithHandover()
    catalog.handover?.absent.push(
      { name: 'tool', owner: '#120' },
      { name: 'toast', owner: '#13' },
      { name: 'typography', owner: 'Table work', delivered: 'soon' },
    )

    assert.deepEqual(checkInventory(catalog, ['button', 'sonner', 'typography']), [
      'handover: tool is not a base entry',
      'handover: toast listed more than once',
      'handover: typography needs an owner ticket, such as #21',
      'handover: typography needs the delivering PR, such as #79',
    ])
  })
})

function catalogWithBlocks(): Catalog {
  let catalog = validCatalog()
  let pin = catalog.upstream.shadcn.commit
  let block = (number: string) => ({
    name: `sidebar-${number}`,
    title: `Sidebar ${number}`,
    kind: 'block' as const,
    category: 'sidebar',
    source: `https://github.com/shadcn-ui/ui/tree/${pin}/apps/v4/registry/bases/base/blocks/sidebar-${number}`,
    docs: `https://ui.shadcn.com/blocks/sidebar#sidebar-${number}`,
    dependsOn: ['button'],
    upstreamImports: ['react'],
    files: [`registry/blocks/sidebar-${number}/page.tsx`, `registry/blocks/sidebar-${number}/app-sidebar.tsx`],
  })
  catalog.blocks = {
    index: `https://github.com/shadcn-ui/ui/blob/${pin}/apps/v4/registry/bases/base/blocks/_registry.ts`,
    note: 'Whole layouts.',
    categories: [{ name: 'sidebar', title: 'Sidebar', description: 'Sidebars.', upstreamBlocks: 2, ticket: '#175' }],
    items: [block('01'), block('02')],
  }
  return catalog
}

describe('checkCatalogBlocks', () => {
  it('accepts a category that lists every upstream block, each with its links, dependencies and files', () => {
    assert.deepEqual(checkCatalogBlocks(catalogWithBlocks()), [])
    assert.deepEqual(checkCatalogBlocks(validCatalog()), [])
  })

  it('reports a category that lists fewer blocks than upstream has, or no ticket', () => {
    let catalog = catalogWithBlocks()
    catalog.blocks!.items.pop()
    catalog.blocks!.categories[0]!.ticket = 'soon'
    assert.deepEqual(checkCatalogBlocks(catalog), [
      'blocks: category sidebar lists 1 blocks, and its upstream category has 2',
      'blocks: category sidebar needs the ticket that ports it, such as #175',
    ])
  })

  it("reports a block's unknown category, name, links and dependencies", () => {
    let catalog = catalogWithBlocks()
    let block = catalog.blocks!.items[1]!
    Object.assign(block, {
      category: 'login',
      docs: 'https://ui.shadcn.com/blocks',
      source: 'https://github.com/shadcn-ui/ui/tree/main/apps/v4/registry/bases/base/blocks/sidebar-02',
      dependsOn: ['react-sidebar'],
    })
    assert.deepEqual(checkCatalogBlocks(catalog), [
      'sidebar-02: category login is not in blocks.categories',
      'sidebar-02: a block is named after its category and number, such as login-01',
      `sidebar-02: source must link its folder in shadcn's Base blocks at commit ${catalog.upstream.shadcn.commit}`,
      'sidebar-02: docs must link https://ui.shadcn.com/blocks/login#sidebar-02',
      'sidebar-02: depends on react-sidebar, which is not in the catalog',
      'blocks: category sidebar lists 1 blocks, and its upstream category has 2',
    ])
  })

  it("keeps a block's files in its own folder, its page first, each once", () => {
    let catalog = catalogWithBlocks()
    catalog.blocks!.items[0]!.files = [
      'registry/blocks/sidebar-01/app-sidebar.tsx',
      'registry/blocks/sidebar-02/page.tsx',
      'registry/blocks/sidebar-01/../ui/button.tsx',
      'registry/blocks/sidebar-01/app-sidebar.tsx',
    ]
    assert.deepEqual(checkCatalogBlocks(catalog), [
      'sidebar-01: its first file is registry/blocks/sidebar-01/page.tsx',
      'sidebar-01: registry/blocks/sidebar-02/page.tsx must be a .tsx file in registry/blocks/sidebar-01/',
      'sidebar-01: registry/blocks/sidebar-01/../ui/button.tsx must be a .tsx file in registry/blocks/sidebar-01/',
      'sidebar-01: a file is listed twice',
    ])
  })

  it('reports a block whose name another block or an entry has', () => {
    let catalog = catalogWithBlocks()
    catalog.blocks!.items[1]!.name = 'sidebar-01'
    catalog.blocks!.items[1]!.files = ['registry/blocks/sidebar-01/page.tsx']
    assert.ok(checkCatalogBlocks(catalog).includes('sidebar-01: listed more than once'))
  })
})

describe('checkBlockInventory', () => {
  it('reports each block of the catalog that the registry lacks', () => {
    assert.deepEqual(checkBlockInventory(catalogWithBlocks(), ['button', 'sidebar-01', 'sidebar-02']), [])
    assert.deepEqual(checkBlockInventory(catalogWithBlocks(), ['button', 'sidebar-01']), [
      'sidebar-02: the registry has no sidebar-02 item, and its category ships',
    ])
  })
})

const chartsPin = '4057453399be6b9737a1645da46a78acc415c93a'

function catalogWithCharts(): Catalog {
  let catalog = validCatalog()
  let chart = (name: string, title: string) => ({
    name,
    title,
    category: 'area',
    source: `https://github.com/shadcn-ui/ui/blob/${chartsPin}/apps/v4/registry/new-york-v4/charts/${name}.tsx`,
    docs: `https://ui.shadcn.com/charts/area#${name}`,
    target: `registry/examples/charts/${name}.tsx`,
  })
  catalog.charts = {
    index: `https://github.com/shadcn-ui/ui/blob/${chartsPin}/apps/v4/app/(app)/charts/charts.tsx`,
    ticket: '#448',
    categories: [{ name: 'area', title: 'Area Charts', description: 'Areas.', upstreamCharts: 2 }],
    items: [
      { ...chart('chart-area-interactive', 'Area Chart - Interactive'), fullWidth: true },
      chart('chart-area-default', 'Area Chart'),
    ],
  }
  return catalog
}

describe('checkCatalogCharts', () => {
  it('accepts a category that lists every upstream chart, each with its links and file', () => {
    assert.deepEqual(checkCatalogCharts(catalogWithCharts()), [])
    assert.deepEqual(checkCatalogCharts(validCatalog()), [])
  })

  it('reports a category that lists fewer charts than upstream has, and a chart listed twice', () => {
    let catalog = catalogWithCharts()
    catalog.charts!.items[0] = catalog.charts!.items[1]!
    assert.deepEqual(checkCatalogCharts(catalog), ['chart-area-default: listed more than once'])
    catalog.charts!.items.pop()
    assert.deepEqual(checkCatalogCharts(catalog), [
      'charts: category area lists 1 charts, and its upstream category has 2',
    ])
  })

  it("reports a chart's unknown category, links and file, and an index without a full commit", () => {
    let catalog = catalogWithCharts()
    let chart = catalog.charts!.items[1]!
    chart.source = chart.source.replace(chartsPin, 'main')
    chart.docs = 'https://ui.shadcn.com/charts'
    chart.target = 'registry/examples/chart-area-default.tsx'
    assert.deepEqual(checkCatalogCharts(catalog), [
      "chart-area-default: source must link its file in shadcn's chart examples at commit " + chartsPin,
      'chart-area-default: docs must link https://ui.shadcn.com/charts/area#chart-area-default',
      'chart-area-default: its file belongs at registry/examples/charts/chart-area-default.tsx',
    ])

    catalog = catalogWithCharts()
    catalog.charts!.items[1]!.category = 'bar'
    catalog.charts!.index = 'https://github.com/shadcn-ui/ui/blob/main/apps/v4/app/(app)/charts/charts.tsx'
    assert.deepEqual(checkCatalogCharts(catalog), [
      'charts: index must link apps/v4/app/(app)/charts/charts.tsx at a full shadcn commit',
      'chart-area-default: category bar is not in charts.categories',
      'chart-area-default: a chart is named after its category, such as chart-bar-default',
      'chart-area-default: docs must link https://ui.shadcn.com/charts/bar#chart-area-default',
      'charts: category area lists 1 charts, and its upstream category has 2',
    ])
  })
})

describe('checkRegistryFiles', () => {
  it('accepts files the catalog lists as targets', () => {
    let files = ['registry/ui/button.tsx', 'registry/lib/use-timer.ts', 'registry/ui/button.test.browser.tsx']

    assert.deepEqual(checkRegistryFiles(validCatalog(), files), [])
  })

  it("accepts a component's example file", () => {
    let catalog = validCatalog()
    catalog.entries[0].exampleTarget = 'registry/examples/button-example.tsx'

    assert.deepEqual(checkRegistryFiles(catalog, ['registry/examples/button-example.tsx']), [])
    assert.deepEqual(checkRegistryFiles(validCatalog(), ['registry/examples/button-example.tsx']), [
      'registry/examples/button-example.tsx: not a target in registry/catalog.json',
    ])
  })

  it("accepts a pattern's file", () => {
    assert.deepEqual(checkRegistryFiles(catalogWithPatterns(), ['registry/examples/tool.tsx']), [])
  })

  it("accepts a block's files, and no other file in its folder", () => {
    let files = ['registry/blocks/sidebar-01/page.tsx', 'registry/blocks/sidebar-01/app-sidebar.tsx']
    assert.deepEqual(checkRegistryFiles(catalogWithBlocks(), files), [])
    assert.deepEqual(checkRegistryFiles(catalogWithBlocks(), ['registry/blocks/sidebar-01/extra.tsx']), [
      'registry/blocks/sidebar-01/extra.tsx: not a target in registry/catalog.json',
    ])
  })

  it("accepts a gallery chart's file", () => {
    let files = ['registry/examples/charts/chart-area-default.tsx']
    assert.deepEqual(checkRegistryFiles(catalogWithCharts(), files), [])
    assert.deepEqual(checkRegistryFiles(validCatalog(), files), [
      'registry/examples/charts/chart-area-default.tsx: not a target in registry/catalog.json',
    ])
  })

  it('reports registry files without a catalog entry', () => {
    let files = ['registry/ui/button.tsx', 'registry/ui/banner.tsx']

    assert.deepEqual(checkRegistryFiles(validCatalog(), files), [
      'registry/ui/banner.tsx: not a target in registry/catalog.json',
    ])
  })
})

const keywords = [
  seoPhrase,
  'shadcn',
  'shadcn-ui',
  'remix',
  'remix-v3',
  'registry',
  'ui-components',
  'accessibility',
  'design-system',
]

function validPackage() {
  return {
    name: 'remixcn',
    description: `${seoPhrase}: accessible, dependency-free UI components`,
    keywords,
    homepage: 'https://remixcn.com/',
    repository: { type: 'git', url: 'git+https://github.com/janhesters/remixcn.git' },
    license: 'MIT',
    engines: { node: '>=24.3.0' },
    bin: { remixcn: './dist/bin.js' },
    files: ['dist', 'components.schema.json', 'THIRD_PARTY_NOTICES.md'],
    dependencies: {},
  }
}

describe('checkPackageMetadata', () => {
  it('accepts the approved names, phrase, homepage and keywords', () => {
    assert.deepEqual(checkPackageMetadata(validPackage()), [])
  })

  it('reports each missing piece', () => {
    let pkg = {
      ...validPackage(),
      description: 'shadcn for Remix',
      keywords: ['remix'],
      homepage: 'https://remixcn.dev',
      license: 'ISC',
    }

    assert.deepEqual(checkPackageMetadata(pkg), [
      'remixcn: description must contain "shadcn components for Remix V3"',
      'remixcn: keywords miss "shadcn components for Remix V3", shadcn, shadcn-ui, remix-v3, registry, ui-components, accessibility, design-system',
      'remixcn: homepage must be https://remixcn.com/',
      'remixcn: license must be MIT',
    ])
  })
})

describe('checkCliPackage', () => {
  it('accepts the remixcn executable contract', () => {
    assert.deepEqual(checkCliPackage(validPackage(), { engines: { node: '>=24.3.0' } }), [])
  })

  it('reports runtime dependencies, a missing bin and a different Node range', () => {
    let pkg = {
      ...validPackage(),
      bin: { cn: './dist/bin.js' },
      files: ['src'],
      engines: { node: '>=22' },
      dependencies: { kleur: '4.1.5' },
      peerDependencies: { remix: '3.5.0' },
    }

    assert.deepEqual(checkCliPackage(pkg, { engines: { node: '>=24.3.0' } }), [
      'remixcn: bin must map remixcn to ./dist/bin.js',
      'remixcn: files must be exactly "dist", "components.schema.json", "THIRD_PARTY_NOTICES.md", so the package ships nothing else',
      'remixcn: engines.node must match the workspace (>=24.3.0)',
      'remixcn: dependencies must be empty (kleur)',
      'remixcn: peerDependencies must be empty (remix)',
    ])
  })
})

describe('checkCliImport', () => {
  it('lets the executable import Node built-ins and its own files', () => {
    for (let specifier of ['node:fs', 'node:util', './cli.ts', './mcp/server.ts']) {
      assert.equal(checkCliImport('packages/cli/src/bin.ts', specifier), undefined, specifier)
    }
    assert.equal(checkCliImport('packages/cli/src/mcp/server.ts', '../cli.ts'), undefined)
  })

  it('reports packages, registry aliases and files outside its source', () => {
    assert.deepEqual(
      ['kleur', 'remix/component', '#remixcn/ui/button.tsx', '../../../registry/catalog.json'].map((specifier) =>
        checkCliImport('packages/cli/src/cli.ts', specifier),
      ),
      [
        '"kleur": the remixcn executable runs on Node and Web built-ins only, so it imports no package',
        '"remix/component": the remixcn executable runs on Node and Web built-ins only, so it imports no package',
        '"#remixcn/ui/button.tsx": the remixcn executable runs on Node and Web built-ins only, so it imports no package',
        '"../../../registry/catalog.json": the published package holds only packages/cli/src, so import nothing outside it',
      ],
    )
  })
})

describe('checkBrowserPackage', () => {
  it('lets a browser package depend on remix only', () => {
    assert.deepEqual(checkBrowserPackage({ name: '@remixcn/docs', dependencies: { remix: '3.5.0' } }), [])
  })

  it('reports any other runtime dependency', () => {
    let pkg = { name: '@remixcn/docs', dependencies: { remix: '3.5.0', react: '19.2.0', tailwindcss: '4.1.0' } }

    assert.deepEqual(checkBrowserPackage(pkg), ['@remixcn/docs: dependencies may only list remix (react, tailwindcss)'])
  })
})

describe('checkWorkflow', () => {
  let sha = 'a'.repeat(40)
  let image = 'mcr.microsoft.com/playwright:v1.64.1-noble'
  let workflow = `name: CI

on:
  pull_request:
    types: [opened, synchronize, reopened, edited]
  push:
    branches: [main]
  workflow_dispatch:
  workflow_call:

permissions:
  contents: read

jobs:
  test:
    runs-on: ubuntu-24.04
    container:
      image: ${image}
    timeout-minutes: 15
    steps:
      - name: Check out the commit
        id: checkout
        timeout-minutes: 2
        continue-on-error: true
        uses: actions/checkout@${sha} # v7.0.1
        with:
          persist-credentials: false
      - name: Check out the commit again
        id: checkout_retry
        if: \${{ steps.checkout.outcome == 'failure' }}
        timeout-minutes: 2
        uses: actions/checkout@${sha} # v7.0.1
        with:
          persist-credentials: false
      - uses: actions/cache@${sha} # v6.1.0
        with:
          key: bun-\${{ hashFiles('bun.lock') }}
      - name: Run the checks
        timeout-minutes: 12
        run: bun run check test
      - if: failure()
        uses: actions/upload-artifact@${sha} # v7.0.2
        with:
          path: .diagnostics
          retention-days: 7
`

  it('accepts a read-only workflow for pull requests, main, a manual run and a call, with pinned actions and image', () => {
    assert.deepEqual(checkWorkflow(workflow, { image }), [])
  })

  it('reports production triggers, write access, secrets, publishing, paid runners and unpinned actions', () => {
    let risky = workflow
      .replace('  push:\n    branches: [main]\n', '  push:\n  release:\n    types: [published]\n')
      .replace('  contents: read\n', '  contents: write\n  id-token: write\n')
      .replace('runs-on: ubuntu-24.04', 'runs-on: ubuntu-latest-16-cores')
      .replaceAll(`actions/checkout@${sha}`, 'actions/checkout@v7')
      .replace(
        "key: bun-${{ hashFiles('bun.lock') }}",
        "key: bun-${{ hashFiles('bun.lock') }}\n          restore-keys: bun-",
      )
      .replace(
        'run: bun run check test',
        'run: npm publish\n        env:\n          NODE_AUTH_TOKEN: ${{ secrets.NPM_TOKEN }}\n        environment: production',
      )
      .replace('retention-days: 7', 'retention-days: 90')

    assert.deepEqual(checkWorkflow(risky, { image }), [
      'trigger "release": CI runs only for pull requests, pushes, a manual run and the nightly\'s call',
      'push must run for main only, as "branches: [main]"',
      'permissions must be "contents: read" only, and no job asks for write access ("contents: write", "id-token: write")',
      'runs-on "ubuntu-latest-16-cores": use ubuntu-24.04, a standard hosted runner that is free for public repositories',
      '"actions/checkout@v7": pin each action to a full commit SHA',
      '"actions/checkout@v7": pin each action to a full commit SHA',
      'restore-keys: caches restore their exact key only, so a cache from another lockfile never stands in',
      'workflows read no secrets ("secrets.NPM_TOKEN")',
      'workflows publish and deploy nothing ("npm publish", "environment:")',
      'retention-days 90: keep diagnostics for 14 days at most',
    ])
  })

  it("reports a pull request trigger that misses a change of base, as GitHub's default events do (#1039)", () => {
    let problem =
      'pull_request must run for "opened", "synchronize", "reopened" and "edited", so a pull request moved to main runs again (#1039)'

    assert.deepEqual(
      checkWorkflow(workflow.replace('    types: [opened, synchronize, reopened, edited]\n', ''), { image }),
      [problem],
    )
    assert.deepEqual(checkWorkflow(workflow.replace(', edited]', ']'), { image }), [problem])
  })

  it('lets a job read Actions runs, and reports a job that asks for any other access', () => {
    let job = (permissions: string) =>
      workflow.replace('    timeout-minutes: 15\n', `    timeout-minutes: 15\n    permissions:${permissions}\n`)

    assert.deepEqual(checkWorkflow(job('\n      actions: read\n      contents: read'), { image }), [])
    assert.deepEqual(checkWorkflow(job('\n      actions: read\n      pull-requests: read'), { image }), [
      'a job may ask only for "actions: read", "contents: read" ("pull-requests: read")',
    ])
    assert.deepEqual(checkWorkflow(job(' read-all'), { image }), [
      'a job may ask only for "actions: read", "contents: read" ("read-all")',
    ])
    assert.deepEqual(checkWorkflow(job(' {}'), { image }), [
      'a job may ask only for "actions: read", "contents: read" ("{}")',
    ])
  })

  it('reports an artifact upload without a retention limit', () => {
    assert.deepEqual(checkWorkflow(workflow.replace('          retention-days: 7\n', ''), { image }), [
      'each upload-artifact step sets retention-days (1 upload, 0 limits)',
    ])
  })

  it('reports another image, a job without the image, and a limit over 15 minutes or read from elsewhere', () => {
    let other = workflow.replace(image, 'mcr.microsoft.com/playwright:v1.63.0-noble')
    let none = workflow.replace(`    container:\n      image: ${image}\n`, '')
    let long = workflow.replace('timeout-minutes: 15', 'timeout-minutes: 30')
    let read = workflow.replace('timeout-minutes: 15', 'timeout-minutes: ${{ matrix.jobMinutes }}')

    assert.deepEqual(checkWorkflow(other, { image }), [
      `image "mcr.microsoft.com/playwright:v1.63.0-noble": run in ${image}, the image of the locked Playwright version`,
    ])
    assert.deepEqual(checkWorkflow(none, { image }), [`the test jobs run in the ${image} container`])
    assert.deepEqual(checkWorkflow(long, { image }), [
      'timeout-minutes 30: a job ends within 15 minutes, a fixed number',
    ])
    assert.deepEqual(checkWorkflow(read, { image }), [
      'timeout-minutes ${{ matrix.jobMinutes }}: a job ends within 15 minutes, a fixed number',
    ])
  })

  it('lets only the job named CI run up to 90 minutes, as a fixed number (#1370)', () => {
    let gate = (limits: string) =>
      `${workflow}  ci:\n    name: CI\n    runs-on: ubuntu-24.04\n${limits}    steps:\n      - run: node scripts/check-base.ts\n`
    let other = workflow.replace('timeout-minutes: 15', 'timeout-minutes: 90')

    assert.deepEqual(checkWorkflow(gate('    timeout-minutes: 90\n'), { image }), [])
    assert.deepEqual(checkWorkflow(gate('    timeout-minutes: 91\n'), { image }), [
      'timeout-minutes 91: the CI job ends within 90 minutes, a fixed number',
    ])
    assert.deepEqual(checkWorkflow(gate('    timeout-minutes: ${{ inputs.minutes }}\n'), { image }), [
      'timeout-minutes ${{ inputs.minutes }}: the CI job ends within 90 minutes, a fixed number',
    ])
    assert.deepEqual(checkWorkflow(other, { image }), [
      'timeout-minutes 90: a job ends within 15 minutes, a fixed number',
    ])
  })

  it("reports a check step that may run to the job's limit, so a hung check would leave no time for its diagnostics", () => {
    let problem =
      'each "Run the checks" step stops after 12 minutes, so a hung check leaves time to upload its diagnostics'
    let unlimited = workflow.replace('        timeout-minutes: 12\n', '')
    let whole = workflow.replace('        timeout-minutes: 12\n', '        timeout-minutes: 15\n')
    let unnamed = workflow.replace('      - name: Run the checks\n        timeout-minutes: 12\n', '      - ')

    assert.deepEqual(checkWorkflow(unlimited, { image }), [problem])
    assert.deepEqual(checkWorkflow(whole, { image }), [problem])
    assert.deepEqual(checkWorkflow(unnamed, { image }), ['each job runs its checks in a step named "Run the checks"'])
  })

  it('reports a planner, a lane deadline, and browsers or Ubuntu packages the workflow installs itself', () => {
    let steps = [
      'run: bun run check --plan',
      'run: bun run check e2e --deadline-minutes 9',
      'run: node_modules/.bin/playwright install --with-deps chromium',
      'run: sudo apt-get update',
      'path: ~/.cache/ms-playwright',
    ]
    let problems = steps.map((step) => checkWorkflow(workflow.replace('run: bun run check test', step), { image }))

    assert.deepEqual(problems, [
      ['"check --plan": CI plans no jobs (#543)'],
      ['"--deadline-minutes": CI gives no lane a deadline (#543)'],
      ['"playwright install": CI installs no browser, since the Playwright image brings them (#543)'],
      ['"apt-get": CI installs no Ubuntu package, since the Playwright image brings them (#543)'],
      ['"ms-playwright": CI caches no browser (#543)'],
    ])
  })
})

describe('checkNightlyWorkflow', () => {
  let workflow = `name: Nightly

on:
  schedule:
    - cron: '23 2 * * *'
  workflow_dispatch:

permissions:
  actions: read
  contents: read

concurrency:
  group: nightly
  cancel-in-progress: false

jobs:
  checks:
    uses: ./.github/workflows/ci.yml
    with:
      node: 26.13.0
`

  it('accepts a scheduled, read-only call of CI on the newest Node, in a group of its own', () => {
    assert.deepEqual(checkNightlyWorkflow(workflow, { node: '26.13.0' }), [])
  })

  it("reports a nightly that doesn't grant the Actions read access CI's gate asks for, or grants more", () => {
    let problem = 'permissions must be "actions: read", "contents: read" only'

    assert.deepEqual(checkNightlyWorkflow(workflow.replace('  actions: read\n', ''), { node: '26.13.0' }), [problem])
    assert.deepEqual(
      checkNightlyWorkflow(workflow.replace('  contents: read\n', '  contents: read\n  pull-requests: read\n'), {
        node: '26.13.0',
      }),
      [problem],
    )
  })

  it('reports a push trigger, write access, a shared group, another Node and another workflow', () => {
    let risky = workflow
      .replace('  workflow_dispatch:\n', '  workflow_dispatch:\n  push:\n')
      .replace('  contents: read\n', '  contents: write\n')
      .replace('group: nightly', 'group: ci')
      .replace('node: 26.13.0', 'node: 24.3.0')

    assert.deepEqual(checkNightlyWorkflow(risky, { node: '26.13.0' }), [
      'trigger "push": the nightly runs only on its schedule or by hand',
      'permissions must be "actions: read", "contents: read" only',
      'concurrency must be the "nightly" group, apart from the runs of pull requests and main',
      'the nightly runs on Node 26.13.0',
    ])
    assert.deepEqual(
      checkNightlyWorkflow(workflow.replace('./.github/workflows/ci.yml', './.github/workflows/pages.yml'), {
        node: '26.13.0',
      }),
      ['the nightly calls ./.github/workflows/ci.yml with the Node version it runs on'],
    )
  })
})

describe("a checkout's two tries (#1652)", () => {
  let image = 'mcr.microsoft.com/playwright:v1.64.1-noble'
  let root = fileURLToPath(new URL('..', import.meta.url))
  let ci = readFileSync(`${root}/.github/workflows/ci.yml`, 'utf8')
  let pages = readFileSync(`${root}/.github/workflows/pages.yml`, 'utf8')
  let workflows = [
    { text: ci, check: (text: string) => checkWorkflow(text, { image }), sites: 3 },
    { text: pages, check: checkPagesWorkflow, sites: 2 },
  ]

  /** What the contract finds at each checkout of both workflows once `edit` changed its two steps' text. */
  function problemsAfter(edit: (first: string, retry: string) => [string, string]) {
    return workflows.flatMap(({ text, check, sites }) => {
      let steps = [...text.matchAll(/^ {6}- name: Check out .*\n(?: {8}.*\n)*/gm)]
      assert.equal(steps.length, 2 * sites)
      return Array.from({ length: sites }, (_, site) => {
        let [first, retry] = [steps[2 * site]!, steps[2 * site + 1]!]
        let edited = edit(first[0], retry[0])
        assert.notDeepEqual(edited, [first[0], retry[0]])
        let between = text.slice(first.index + first[0].length, retry.index)
        return check(
          text.slice(0, first.index) + edited[0] + between + edited[1] + text.slice(retry.index + retry[0].length),
        ).filter((problem) => problem.startsWith('checkout "'))
      })
    })
  }

  function everySite(problems: string[][], expected: RegExp) {
    assert.equal(problems.length, 5)
    for (let found of problems) {
      assert.equal(found.length, 1, found.join('\n'))
      assert.match(found[0]!, expected)
    }
  }

  it('reports a checkout without its retry, or with another step between them', () => {
    everySite(
      problemsAfter((first) => [first, '']),
      /the next step retries it once/,
    )
    for (let found of problemsAfter((first, retry) => [`${first}      - run: git status\n`, retry])) {
      assert.ok(found.some((problem) => problem.includes('the next step retries it once')))
    }
  })

  it('reports a try without its two-minute limit', () => {
    let limit = '        timeout-minutes: 2\n'
    let expected = /each try stops after its step's "timeout-minutes: 2"/

    everySite(
      problemsAfter((first, retry) => [first.replace(limit, ''), retry]),
      expected,
    )
    everySite(
      problemsAfter((first, retry) => [first, retry.replace(limit, '        timeout-minutes: 5\n')]),
      expected,
    )
  })

  it('reports a first failure that ends the job, and a second one that does not', () => {
    let lenient = '        continue-on-error: true\n'

    everySite(
      problemsAfter((first, retry) => [first.replace(lenient, ''), retry]),
      /its first try has an "id" and "continue-on-error: true"/,
    )
    everySite(
      problemsAfter((first, retry) => [first, retry.replace('        uses:', `${lenient}        uses:`)]),
      /its retry has no "continue-on-error"/,
    )
  })

  it('reports a retry that reads the conclusion, runs after a success or once the job is canceled', () => {
    let expected = /its retry runs only when the first try failed/

    everySite(
      problemsAfter((first, retry) => [first, retry.replace('.outcome', '.conclusion')]),
      expected,
    )
    for (let condition of ['', '        if: always()\n', '        if: ${{ !cancelled() }}\n']) {
      everySite(
        problemsAfter((first, retry) => [first, retry.replace(/^ {8}if: .*\n/m, condition)]),
        expected,
      )
    }
  })

  it('reports a retry with the id of the first try', () => {
    everySite(
      problemsAfter((first, retry) => [first, retry.replace('_retry\n', '\n')]),
      /its retry has an "id" of its own/,
    )
  })

  it('reports a retry that checks out something else, or with another action', () => {
    let expected = /both tries run the same pinned action with the same inputs/

    for (let input of ['ref: main', 'path: elsewhere', 'repository: acme/widgets']) {
      everySite(
        problemsAfter((first, retry) => [first, `${retry}          ${input}\n`]),
        expected,
      )
    }
    everySite(
      problemsAfter((first, retry) => [first, retry.replace(/checkout@[0-9a-f]{40}/, `checkout@${'b'.repeat(40)}`)]),
      expected,
    )
  })

  it('reports a first try with another condition, such as one that runs once the job is canceled', () => {
    let always = (step: string) =>
      step.replace(/^ {8}(?:if: .*\n {8})?timeout/m, '        if: ${{ always() }}\n        timeout')
    for (let found of problemsAfter((first, retry) => [always(first), retry])) {
      assert.ok(found.some((problem) => problem.includes('its first try has no condition but "${{ !cancelled() }}"')))
    }
  })

  it('reports tries that keep their credentials', () => {
    let kept = (step: string) => step.replace('persist-credentials: false', 'persist-credentials: true')
    everySite(
      problemsAfter((first, retry) => [kept(first), kept(retry)]),
      /keep no credentials/,
    )
  })
})

describe('checkPagesWorkflow', () => {
  let sha = 'a'.repeat(40)
  let setupOrder =
    'after the commit check and before the site build, set up an exact Node with a pinned actions/setup-node, set up mise with a pinned jdx/mise-action, install the Bun that package.json\'s packageManager names with "mise install", put the folder mise names for it on the path, and install with "bun install --frozen-lockfile", in that order'
  let waitLimit = '        uses: ./.pages-workflow/.github/actions/pages-artifact-wait\n        timeout-minutes: 2\n'
  let workflow = `name: Pages

on:
  workflow_dispatch:
    inputs:
      commit:
        description: The reviewed commit on main to deploy
        required: true
        type: string

permissions:
  contents: read

concurrency:
  group: pages
  cancel-in-progress: false

jobs:
  deploy:
    if: github.ref == 'refs/heads/main'
    runs-on: ubuntu-24.04
    timeout-minutes: 10
    permissions:
      contents: read
      pages: write
      id-token: write
    environment:
      name: github-pages
      url: \${{ steps.deployment.outputs.page_url }}
    steps:
      - name: Check out the reviewed commit
        id: checkout
        timeout-minutes: 2
        continue-on-error: true
        uses: actions/checkout@${sha} # v7.0.1
        with:
          ref: \${{ inputs.commit }}
          fetch-depth: 0
          persist-credentials: false
      - name: Check out the reviewed commit again
        id: checkout_retry
        if: \${{ steps.checkout.outcome == 'failure' }}
        timeout-minutes: 2
        uses: actions/checkout@${sha} # v7.0.1
        with:
          ref: \${{ inputs.commit }}
          fetch-depth: 0
          persist-credentials: false
      - name: Check that the commit is on main
        env:
          COMMIT: \${{ inputs.commit }}
        run: git merge-base --is-ancestor "$COMMIT" origin/main
      - uses: actions/setup-node@${sha} # v7.1.0
        with:
          node-version: 24.3.0
      - uses: jdx/mise-action@${sha} # v5.6.0
      - name: Install the commit's Bun
        run: |
          bun="$(node -p 'require("./package.json").packageManager')"
          mise install "$bun"
          echo "$(mise where "$bun")/bin" >> "$GITHUB_PATH"
      - run: bun install --frozen-lockfile
      - name: Build the site
        run: bun run build:site -- --out dist/site
      - name: Check the registry
        run: |
          if [ -f scripts/registry-checks.ts ]; then
            echo "The site build checked the registry."
          else
            bun run build:registry -- --out dist/site/r
          fi
      - name: Record the commit and checksums
        env:
          COMMIT: \${{ inputs.commit }}
        working-directory: dist/site
        run: find . -type f | xargs sha256sum >> "$GITHUB_STEP_SUMMARY"
      - id: upload
        uses: actions/upload-pages-artifact@${sha} # v5.0.0
        with:
          path: dist/site
          include-hidden-files: true
      - name: Check that the upload holds exactly the site's files
        run: tar -tf "$RUNNER_TEMP/artifact.tar"
      - name: Check out the artifact wait
        id: wait_checkout
        timeout-minutes: 2
        continue-on-error: true
        uses: actions/checkout@${sha} # v7.0.1
        with:
          ref: \${{ github.sha }}
          path: .pages-workflow
          sparse-checkout: .github/actions/pages-artifact-wait
          persist-credentials: false
      - name: Check out the artifact wait again
        id: wait_checkout_retry
        if: \${{ steps.wait_checkout.outcome == 'failure' }}
        timeout-minutes: 2
        uses: actions/checkout@${sha} # v7.0.1
        with:
          ref: \${{ github.sha }}
          path: .pages-workflow
          sparse-checkout: .github/actions/pages-artifact-wait
          persist-credentials: false
      - name: Install the artifact wait's client
        working-directory: .pages-workflow/.github/actions/pages-artifact-wait
        run: npm ci --ignore-scripts --no-audit --no-fund
      - name: Wait until the deploy action can find the upload
        uses: ./.pages-workflow/.github/actions/pages-artifact-wait
        timeout-minutes: 2
        with:
          name: github-pages
          artifact-id: \${{ steps.upload.outputs.artifact_id }}
      - id: deployment
        uses: actions/deploy-pages@${sha} # v5.0.1
`

  it('accepts one pinned job that deploys a named commit on main by hand', () => {
    assert.deepEqual(checkPagesWorkflow(workflow), [])
  })

  it('reports a push trigger, which would deploy every merge', () => {
    let pushed = workflow.replace('on:\n', 'on:\n  push:\n    branches: [main]\n')

    assert.deepEqual(checkPagesWorkflow(pushed), [
      'trigger "push": Pages deploys only when Jan starts it by hand, never on a push or merge',
    ])
  })

  it('reports a deploy without a named commit on main, and an input a script reads directly', () => {
    let unpinned = workflow
      .replace('        required: true\n', '        required: false\n')
      .replace("    if: github.ref == 'refs/heads/main'\n", '')
      .replaceAll('          ref: ${{ inputs.commit }}\n', '')
      .replace('run: git merge-base --is-ancestor "$COMMIT" origin/main', 'run: echo ${{ inputs.commit }}')

    assert.deepEqual(checkPagesWorkflow(unpinned), [
      'workflow_dispatch takes the reviewed commit as its required "commit" input',
      'the job runs only from the workflow on main, as "if: github.ref == \'refs/heads/main\'"',
      'checkout takes the named commit, with main\'s history, as "ref: ${{ inputs.commit }}" and "fetch-depth: 0"',
      'the job checks that the commit is on main, with git merge-base --is-ancestor',
      'the input reaches a script only through the environment, as COMMIT ("run: echo ${{ inputs.commit }}")',
    ])
  })

  it('reports other triggers, wider access, another environment, canceled deployments and longer limits', () => {
    let risky = workflow
      .replace('  workflow_dispatch:\n', '  pull_request:\n  workflow_dispatch:\n')
      .replace('      id-token: write\n', '      id-token: write\n      contents: write\n')
      .replace('name: github-pages', 'name: production')
      .replace('cancel-in-progress: false', 'cancel-in-progress: true')
      .replace('timeout-minutes: 10', 'timeout-minutes: 30')
      .replaceAll(`actions/checkout@${sha}`, 'actions/checkout@v7')
      .replace(
        'run: bun install --frozen-lockfile',
        'run: npm publish\n        env:\n          TOKEN: ${{ secrets.NPM_TOKEN }}',
      )

    assert.deepEqual(checkPagesWorkflow(risky), [
      'trigger "pull_request": Pages deploys only when Jan starts it by hand, never on a push or merge',
      'the job\'s permissions must be "contents: read", "pages: write", "id-token: write", and nothing else asks for access',
      'the job deploys in the github-pages environment',
      'concurrency must be the "pages" group, without canceling a deployment in progress',
      'the job ends within 10 minutes, as "timeout-minutes: 10" ("30", "2", "2", "2", "2", "2")',
      '"actions/checkout@v7": pin each action to a full commit SHA',
      '"actions/checkout@v7": pin each action to a full commit SHA',
      '"actions/checkout@v7": pin each action to a full commit SHA',
      '"actions/checkout@v7": pin each action to a full commit SHA',
      'workflows read no secrets ("secrets.NPM_TOKEN")',
      'Pages publishes nothing but the site ("npm publish")',
      setupOrder,
      'check out the artifact wait with actions/checkout pinned to a full commit SHA, from the workflow\'s own revision, as "ref: ${{ github.sha }}", into .pages-workflow, with "persist-credentials: false"',
    ])
  })

  it('reports an upload without .nojekyll or its check, and a script of the checked-out commit', () => {
    let fragile = workflow
      .replace('          include-hidden-files: true\n', '')
      .replace(
        '      - name: Check that the upload holds exactly the site\'s files\n        run: tar -tf "$RUNNER_TEMP/artifact.tar"\n',
        '',
      )
      .replace(
        'run: find . -type f | xargs sha256sum >> "$GITHUB_STEP_SUMMARY"',
        'run: node scripts/site-checksums.ts dist/site >> "$GITHUB_STEP_SUMMARY"',
      )

    assert.deepEqual(checkPagesWorkflow(fragile), [
      'check the commit is on main, build the site into dist/site with its registry, check the registry, record the checksums, upload dist/site, check the upload, and deploy it, in that order',
      'the upload keeps the site\'s .nojekyll, as "include-hidden-files: true"',
      'the checks run as the workflow\'s own steps, since an earlier commit for a rollback may lack a script ("run: node scripts/site-checksums.ts dist/site >> "$GITHUB_STEP_SUMMARY"")',
    ])
  })

  it("reports a wait loaded from the deployed commit, which an older commit lacks, or one that installs the commit's way", () => {
    let fromCommit = workflow
      .replaceAll('          ref: ${{ github.sha }}\n', '          ref: ${{ inputs.commit }}\n')
      .replace('run: npm ci --ignore-scripts --no-audit --no-fund', 'run: npm install')
      .replace(
        '        uses: ./.pages-workflow/.github/actions/pages-artifact-wait\n',
        '        uses: ./.github/actions/pages-artifact-wait\n',
      )

    assert.deepEqual(checkPagesWorkflow(fromCommit), [
      '"./.github/actions/pages-artifact-wait": pin each action to a full commit SHA',
      'check out the artifact wait with actions/checkout pinned to a full commit SHA, from the workflow\'s own revision, as "ref: ${{ github.sha }}", into .pages-workflow, with "persist-credentials: false"',
      'install the artifact wait\'s client from its lockfile without scripts, as "npm ci --ignore-scripts"',
      'wait with ./.pages-workflow/.github/actions/pages-artifact-wait for "name: github-pages", the deploy action\'s artifact, and the "artifact-id" of the upload step, "id: upload"',
    ])
  })

  it("reports the wait's sparse checkout run by another pinned action or an unpinned checkout", () => {
    let [before, wait] = workflow.split('      - name: Check out the artifact wait\n')
    let waitWith = (action: string) =>
      `${before}      - name: Check out the artifact wait\n${wait!.replaceAll(`actions/checkout@${sha}`, action)}`
    let missing =
      'check out the artifact wait with actions/checkout pinned to a full commit SHA, from the workflow\'s own revision, as "ref: ${{ github.sha }}", into .pages-workflow, with "persist-credentials: false"'

    assert.ok(checkPagesWorkflow(waitWith(`acme/checkout@${sha}`)).includes(missing))
    assert.deepEqual(checkPagesWorkflow(waitWith('actions/checkout@v7')), [
      '"actions/checkout@v7": pin each action to a full commit SHA',
      '"actions/checkout@v7": pin each action to a full commit SHA',
      missing,
    ])
  })

  it("reads the wait's checkout action from the step itself, not from a key nested inside it", () => {
    let waitCheckout =
      '      - name: Check out the artifact wait\n        id: wait_checkout\n        timeout-minutes: 2\n        continue-on-error: true\n'
    let uses = `        uses: actions/checkout@${sha} # v7.0.1\n`
    assert.ok(workflow.includes(waitCheckout + uses))
    let firstLine = workflow.replace(
      waitCheckout + uses,
      `      - uses: actions/checkout@${sha} # v7.0.1\n${waitCheckout.replace('      - ', '        ')}`,
    )

    assert.deepEqual(checkPagesWorkflow(firstLine), [])

    let nested = workflow
      .replace(
        `${waitCheckout}${uses}        with:\n`,
        `${waitCheckout}        uses: acme/checkout@${sha} # v1.0.0\n        with:\n          uses: actions/checkout@${sha}\n`,
      )
      .replace(/ {6}- name: Check out the artifact wait again\n(?: {8}.*\n)*/, '')

    assert.deepEqual(checkPagesWorkflow(nested), [
      'check out the artifact wait with actions/checkout pinned to a full commit SHA, from the workflow\'s own revision, as "ref: ${{ github.sha }}", into .pages-workflow, with "persist-credentials: false"',
      'a failed step stops the job before the deployment, so no step has a condition ("continue-on-error: true")',
    ])
  })

  it('reports a wait for another artifact or without a time limit, and one that runs after the deploy action', () => {
    let unbounded = workflow
      .replace('          artifact-id: ${{ steps.upload.outputs.artifact_id }}\n', '          artifact-id: 1\n')
      .replace(waitLimit, waitLimit.replace('        timeout-minutes: 2\n', ''))

    assert.deepEqual(checkPagesWorkflow(unbounded), [
      'wait with ./.pages-workflow/.github/actions/pages-artifact-wait for "name: github-pages", the deploy action\'s artifact, and the "artifact-id" of the upload step, "id: upload"',
      'the wait ends within its step\'s "timeout-minutes: 2" ()',
    ])

    let [before, wait] = workflow.split('      - name: Wait until the deploy action can find the upload\n')
    let [waitStep, deployStep] = wait!.split('      - id: deployment\n')
    let late = `${before}      - id: deployment\n${deployStep}      - name: Wait until the deploy action can find the upload\n${waitStep}`

    assert.deepEqual(checkPagesWorkflow(late), [
      'check the upload, check out and install the wait, wait for the upload, and deploy it, in that order',
    ])
  })

  it('reports a wait whose failure lets the deployment go on', () => {
    let lenient = workflow
      .replace(waitLimit, `${waitLimit}        continue-on-error: true\n`)
      .replace('      - id: deployment\n', '      - id: deployment\n        if: always()\n')

    assert.deepEqual(checkPagesWorkflow(lenient), [
      'a failed step stops the job before the deployment, so no step has a condition ("continue-on-error: true", "if: always()")',
    ])
  })

  it("reports a build without Node, the commit's Bun or the frozen install before it", () => {
    let without = (text: string) => {
      assert.ok(workflow.includes(text), text)
      return checkPagesWorkflow(workflow.replace(text, ''))
    }

    assert.deepEqual(
      without('      - uses: actions/setup-node@' + sha + ' # v7.1.0\n        with:\n          node-version: 24.3.0\n'),
      [setupOrder],
    )
    assert.deepEqual(
      checkPagesWorkflow(workflow.replace('          node-version: 24.3.0\n', '          node-version: lts/*\n')),
      [setupOrder],
    )
    assert.deepEqual(without('      - uses: jdx/mise-action@' + sha + ' # v5.6.0\n'), [setupOrder])
    assert.deepEqual(without('          mise install "$bun"\n'), [setupOrder])
    assert.deepEqual(without('          echo "$(mise where "$bun")/bin" >> "$GITHUB_PATH"\n'), [setupOrder])
    assert.deepEqual(
      checkPagesWorkflow(
        workflow.replace('      - run: bun install --frozen-lockfile\n', '      - run: bun install\n'),
      ),
      [setupOrder],
    )

    let late = workflow
      .replace('      - run: bun install --frozen-lockfile\n', '')
      .replace(
        '      - name: Check the registry\n',
        '      - run: bun install --frozen-lockfile\n      - name: Check the registry\n',
      )
    assert.deepEqual(checkPagesWorkflow(late), [setupOrder])
  })

  it("accepts mise's folder kept in a variable, and puts nothing else on the path", () => {
    let kept = workflow.replace(
      '          echo "$(mise where "$bun")/bin" >> "$GITHUB_PATH"\n',
      '          installed="$(mise where "$bun")"\n          echo "$installed/bin" >> "$GITHUB_PATH"\n',
    )
    assert.deepEqual(checkPagesWorkflow(kept), [])
    assert.deepEqual(
      checkPagesWorkflow(kept.replace('          installed="$(mise where "$bun")"\n', '          installed=/opt\n')),
      [setupOrder],
    )

    let unrelated = workflow.replace(
      '          mise install "$bun"\n          echo "$(mise where "$bun")/bin" >> "$GITHUB_PATH"\n',
      '          echo "$HOME/.bun/bin" >> "$GITHUB_PATH"\n',
    )
    assert.deepEqual(checkPagesWorkflow(unrelated), [
      setupOrder,
      'only the folder mise names for the commit\'s Bun goes on the path ("echo "$HOME/.bun/bin" >> "$GITHUB_PATH"")',
    ])

    let extra = workflow.replace(
      '      - run: bun install --frozen-lockfile\n',
      '      - run: echo /opt/tools >> "$GITHUB_PATH"\n      - run: bun install --frozen-lockfile\n',
    )
    assert.deepEqual(checkPagesWorkflow(extra), [
      'only the folder mise names for the commit\'s Bun goes on the path ("- run: echo /opt/tools >> "$GITHUB_PATH"")',
    ])
  })

  it('reports a registry step that drops its checks or runs before the site build', () => {
    let missing =
      'after the site build, a step named "Check the registry" deploys the registry the site build checked when the commit has scripts/registry-checks.ts, and builds it again with "bun run build:registry -- --out dist/site/r" otherwise'

    assert.deepEqual(
      checkPagesWorkflow(
        workflow.replace(
          '            bun run build:registry -- --out dist/site/r\n',
          '            echo "Nothing to check."\n',
        ),
      ),
      [missing],
    )
    assert.deepEqual(checkPagesWorkflow(workflow.replace('if [ -f scripts/registry-checks.ts ]', 'if true')), [missing])

    let step = workflow.slice(
      workflow.indexOf('      - name: Check the registry\n'),
      workflow.indexOf('      - name: Record the commit and checksums\n'),
    )
    let early = workflow
      .replace(step, '')
      .replace('      - name: Build the site\n', step + '      - name: Build the site\n')
    assert.deepEqual(checkPagesWorkflow(early), [
      'check the commit is on main, build the site into dist/site with its registry, check the registry, record the checksums, upload dist/site, check the upload, and deploy it, in that order',
    ])
  })
})
