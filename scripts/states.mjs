// Batch #251's changed states, the same steps on both sites: every edge of Sheet's Side example, Drawer's delivery
// time confirmed with its toast, the whole nested stack and Escape back through it, a snap point drawer dragged to
// its full height, and the Sidebar demo's menus, sections, hover actions and collapsed tooltips.
// Usage: node states.mjs <playwright index.mjs> <remixcn base URL ending in /> <out dir>
// In headless Chromium, light and dark at 1280x800 and 390x844, with reduced motion. Each state screenshots the whole
// window after its steps and records what they changed. Writes <out dir>/states.json; compose-states.mjs lays out
// the pairs. ONLY=<text> runs the states whose name holds it.
import { mkdirSync, writeFileSync } from 'node:fs'
import { join } from 'node:path'

const [pwPath, remixBase, out] = process.argv.slice(2)
const { chromium } = await import(pwPath)
mkdirSync(join(out, 'shots'), { recursive: true })

const sh = 'https://ui.shadcn.com/'
const shAt = (path, index) => ({
  url: `${sh}docs/components/base/${path}`,
  canvas: (p) => p.locator('[data-slot=preview]').nth(index).locator('.preview').first(),
})
const shFrame = (view) => ({ url: `${sh}view/base-nova/${view}`, canvas: (p) => p.locator('body') })
const rx = (path, name) => ({
  url: `${remixBase}docs/components/${path}/`,
  canvas: (p) => p.locator(`[data-docs-example="${name}"] [data-docs-canvas]`).first(),
})

const settle = (p, ms = 700) => p.waitForTimeout(ms)
const describeActive = () => {
  let a = document.activeElement
  if (!a || a === document.body) return null
  return `${a.tagName.toLowerCase()}${a.getAttribute('data-slot') ? `[${a.getAttribute('data-slot')}]` : ''} ${(a.getAttribute('aria-label') || a.textContent || '').trim().replace(/\s+/g, ' ').slice(0, 40)}`
}
const focus = (p) => p.evaluate(describeActive)
const visible = (e) => {
  const r = e.getBoundingClientRect()
  const cs = getComputedStyle(e)
  return r.width > 0 && r.height > 0 && cs.visibility !== 'hidden' && cs.display !== 'none' && cs.opacity !== '0'
}
const openDialogs = (p) =>
  p.evaluate((visibleSrc) => {
    const visible = new Function(`return ${visibleSrc}`)()
    return [...document.querySelectorAll('dialog[open], [role=dialog]')].filter(visible).map((e) => {
      const r = e.getBoundingClientRect()
      return {
        name: (document.getElementById(e.getAttribute('aria-labelledby') ?? '')?.textContent ?? '').trim().slice(0, 40),
        left: Math.round(r.left),
        top: Math.round(r.top),
        right: Math.round(innerWidth - r.right),
        bottom: Math.round(innerHeight - r.bottom),
        width: Math.round(r.width),
        height: Math.round(r.height),
      }
    })
  }, visible.toString())
const lastDialog = (p) => p.locator('dialog[open], [role=dialog]').filter({ visible: true }).last()
const openMenu = (p) =>
  p.evaluate((visibleSrc) => {
    const visible = new Function(`return ${visibleSrc}`)()
    const menu = [...document.querySelectorAll('[role=menu]')].filter(visible).at(-1)
    if (!menu) return null
    const r = menu.getBoundingClientRect()
    return {
      label: menu.getAttribute('aria-label'),
      box: { left: Math.round(r.left), top: Math.round(r.top), width: Math.round(r.width), height: Math.round(r.height) },
      items: [...menu.querySelectorAll('[role^=menuitem]')].map((i) => `${i.getAttribute('role')}${i.getAttribute('aria-checked') === 'true' ? ' (checked)' : ''}: ${i.textContent.trim().replace(/\s+/g, ' ')}`),
    }
  }, visible.toString())
const toasts = (p) =>
  p.evaluate((visibleSrc) => {
    const visible = new Function(`return ${visibleSrc}`)()
    return [...document.querySelectorAll('[data-sonner-toast], [data-slot=toast]')].filter(visible).map((t) => t.textContent.trim().replace(/\s+/g, ' '))
  }, visible.toString())

// On a narrow window both sidebars live in a sheet that their trigger opens.
const sidebarScope = async (p, canvas, mobile) => {
  if (!mobile) return canvas
  await canvas.locator('[data-slot=sidebar-trigger]').first().click()
  await settle(p)
  return lastDialog(p)
}

const sheetEdge = (side) => ({
  component: 'sheet',
  example: `side: ${side}`,
  shadcn: shAt('sheet', 1),
  remixcn: rx('sheet', 'SheetSides'),
  run: async (p, c) => {
    const trigger = c.getByRole('button', { name: new RegExp(`^${side}$`, 'i') })
    await trigger.click()
    await settle(p)
    const recorded = { dialogs: await openDialogs(p), focusOnOpen: await focus(p) }
    return {
      recorded,
      after: async () => {
        await p.keyboard.press('Escape')
        await settle(p)
        return { afterEscape: { dialogs: (await openDialogs(p)).length, focus: await focus(p) } }
      },
    }
  },
})

const states = [
  ...['top', 'right', 'bottom', 'left'].map(sheetEdge),
  {
    component: 'drawer',
    example: 'demo: delivery time confirmed',
    shadcn: shAt('drawer', 0),
    remixcn: rx('drawer', 'DrawerDemo'),
    run: async (p, c) => {
      await c.getByRole('button', { name: 'Open Drawer' }).click()
      await settle(p)
      const drawer = lastDialog(p)
      await drawer.getByText('5:30 PM – 5:45 PM', { exact: true }).click()
      await settle(p, 300)
      const checked = await drawer.locator('[role=radio][aria-checked=true], input[type=radio]:checked').evaluateAll((els) =>
        els.map((e) => (e.closest('label')?.textContent ?? e.getAttribute('aria-label') ?? '').trim().replace(/\s+/g, ' ').slice(0, 60)),
      )
      await drawer.getByRole('button', { name: 'Confirm Delivery Time' }).click()
      await settle(p, 1200)
      return { recorded: { checkedBeforeConfirm: checked, dialogsAfterConfirm: await openDialogs(p), toasts: await toasts(p), focus: await focus(p) } }
    },
  },
  {
    component: 'drawer',
    example: 'nested: four drawers open',
    shadcn: shAt('drawer', 3),
    remixcn: rx('drawer', 'DrawerNested'),
    run: async (p, c) => {
      await c.getByRole('button', { name: 'Open Drawer' }).click()
      await settle(p)
      const opened = []
      for (let level = 2; level <= 4; level++) {
        const next = lastDialog(p).getByRole('button', { name: /^Open .* Drawer$/ })
        if ((await next.count()) === 0) break
        opened.push((await next.first().textContent()).trim())
        await next.first().click()
        await settle(p)
      }
      const recorded = { triggers: opened, dialogs: await openDialogs(p), focusOnOpen: await focus(p) }
      return {
        recorded,
        after: async () => {
          const escapes = []
          for (let i = 0; i < 4; i++) {
            await p.keyboard.press('Escape')
            await settle(p)
            escapes.push({ open: (await openDialogs(p)).length, focus: await focus(p) })
          }
          return { escapes }
        },
      }
    },
  },
  {
    component: 'drawer',
    example: 'snap points: dragged to full height',
    shadcn: shAt('drawer', 5),
    remixcn: rx('drawer', 'DrawerSnapPoints'),
    run: async (p, c) => {
      await c.getByRole('button', { name: 'Open Snap Drawer' }).click()
      await settle(p, 1000)
      const before = (await openDialogs(p)).at(-1)
      const handle = await lastDialog(p).locator('[data-slot=drawer-swipe-handle], [data-slot=drawer-handle]').first().boundingBox()
      const x = handle.x + handle.width / 2
      const y = handle.y + handle.height / 2
      await p.mouse.move(x, y)
      await p.mouse.down()
      for (let i = 1; i <= 20; i++) {
        await p.mouse.move(x, y - i * 20)
        await p.waitForTimeout(16)
      }
      await p.mouse.up()
      await settle(p, 1200)
      const expanded = await lastDialog(p).evaluate((e) => e.hasAttribute('data-expanded'))
      return { recorded: { dragFrom: Math.round(y), dragBy: 400, before, after: (await openDialogs(p)).at(-1), expanded, focus: await focus(p) } }
    },
  },
  {
    component: 'sidebar',
    example: 'demo: team menu open',
    shadcn: shFrame('sidebar-demo'),
    remixcn: rx('sidebar', 'SidebarDemo'),
    run: async (p, c, size) => {
      const s = await sidebarScope(p, c, size === 'mobile')
      await s.getByRole('button').filter({ hasText: 'Acme Inc' }).first().click()
      await settle(p)
      return { recorded: { menu: await openMenu(p), focus: await focus(p) } }
    },
  },
  {
    component: 'sidebar',
    example: 'demo: another team picked',
    shadcn: shFrame('sidebar-demo'),
    remixcn: rx('sidebar', 'SidebarDemo'),
    run: async (p, c, size) => {
      const s = await sidebarScope(p, c, size === 'mobile')
      const team = s.getByRole('button').filter({ hasText: /Acme Inc|Acme Corp/ }).first()
      await team.click()
      await settle(p)
      await p.locator('[role^=menuitem]').filter({ hasText: 'Acme Corp' }).filter({ visible: true }).first().click()
      await settle(p)
      return { recorded: { menuOpen: !!(await openMenu(p)), team: (await team.textContent()).trim().replace(/\s+/g, ' '), focus: await focus(p) } }
    },
  },
  {
    component: 'sidebar',
    example: 'demo: models section opened',
    shadcn: shFrame('sidebar-demo'),
    remixcn: rx('sidebar', 'SidebarDemo'),
    run: async (p, c, size) => {
      const s = await sidebarScope(p, c, size === 'mobile')
      const section = s.locator('button, summary').filter({ hasText: /^\s*Models\s*$/ }).first()
      await section.click()
      await settle(p)
      const links = await s.locator('a').filter({ hasText: /^(Genesis|Explorer|Quantum)$/ }).evaluateAll((els) =>
        els.filter((e) => e.getBoundingClientRect().height > 0).map((e) => e.textContent.trim()),
      )
      return { recorded: { visiblePages: links, expanded: await section.getAttribute('aria-expanded'), open: await section.evaluate((e) => e.closest('details')?.open ?? null), focus: await focus(p) } }
    },
  },
  {
    component: 'sidebar',
    example: 'demo: project actions on hover',
    shadcn: shFrame('sidebar-demo'),
    remixcn: rx('sidebar', 'SidebarDemo'),
    run: async (p, c, size) => {
      const s = await sidebarScope(p, c, size === 'mobile')
      const row = s.locator('li').filter({ has: p.locator('a', { hasText: 'Design Engineering' }) }).first()
      const action = row.locator('button').first()
      const opacity = () => action.evaluate((e) => getComputedStyle(e).opacity)
      await p.mouse.move(2, 2)
      await settle(p, 300)
      const before = await opacity()
      await row.locator('a').first().hover()
      await settle(p, 500)
      const hovered = await opacity()
      await action.click()
      await settle(p)
      return { recorded: { actionOpacity: { before, hovered }, menu: await openMenu(p), focus: await focus(p) } }
    },
  },
  {
    component: 'sidebar',
    example: 'demo: account menu open',
    shadcn: shFrame('sidebar-demo'),
    remixcn: rx('sidebar', 'SidebarDemo'),
    run: async (p, c, size) => {
      const s = await sidebarScope(p, c, size === 'mobile')
      await s.getByRole('button').filter({ hasText: 'm@example.com' }).first().click()
      await settle(p)
      return { recorded: { menu: await openMenu(p), focus: await focus(p) } }
    },
  },
  {
    component: 'sidebar',
    example: 'demo: collapsed, Playground hovered',
    sizes: ['desktop'],
    shadcn: shFrame('sidebar-demo'),
    remixcn: rx('sidebar', 'SidebarDemo'),
    run: async (p, c) => {
      await c.locator('[data-slot=sidebar-trigger]').first().click()
      await settle(p, 900)
      const section = c.locator('button, summary').filter({ hasText: /^\s*Playground\s*$/ }).first()
      const box = await section.boundingBox()
      await p.mouse.move(box.x + box.width / 2, box.y + box.height / 2)
      await settle(p, 1200)
      const tips = await p.evaluate((visibleSrc) => {
        const visible = new Function(`return ${visibleSrc}`)()
        return [...document.querySelectorAll('[role=tooltip], [data-slot=tooltip-content]')].filter(visible).map((t) => {
          const r = t.getBoundingClientRect()
          return { text: t.textContent.trim(), left: Math.round(r.left), top: Math.round(r.top) }
        })
      }, visible.toString())
      return { recorded: { sectionBox: { left: Math.round(box.x), width: Math.round(box.width) }, tooltips: tips } }
    },
  },
]

const sizes = [
  ['desktop', 1280, 800],
  ['mobile', 390, 844],
]
const slug = (s) => s.replace(/[^a-z0-9]+/gi, '-').replace(/^-|-$/g, '').toLowerCase()

const b = await chromium.launch()
const started = new Date().toISOString()
const results = []
const save = (finished) => writeFileSync(join(out, 'states.json'), JSON.stringify({ started, finished, browser: `chromium ${b.version()}`, remixBase, results }, null, 1))
for (const state of states.filter((s) => !process.env.ONLY || `${s.component} ${s.example}`.includes(process.env.ONLY))) {
  for (const [size, w, h] of sizes) {
    for (const theme of ['light', 'dark']) {
      const entry = { component: state.component, example: state.example, size, theme }
      if (state.sizes && !state.sizes.includes(size)) continue
      if ((process.env.SIZE && process.env.SIZE !== size) || (process.env.THEME && process.env.THEME !== theme)) continue
      for (const site of ['shadcn', 'remixcn']) {
        const side = state[site]
        for (let attempt = 1; attempt <= 3; attempt++) {
          const ctx = await b.newContext({ viewport: { width: w, height: h }, colorScheme: theme, reducedMotion: 'reduce', deviceScaleFactor: 1 })
          await ctx.addInitScript((t) => {
            try {
              localStorage.setItem('theme', t)
              localStorage.setItem('remixcn-theme', t)
            } catch {}
          }, theme)
          const p = await ctx.newPage()
          try {
            await p.goto(side.url, { waitUntil: site === 'shadcn' ? 'load' : 'networkidle', timeout: 90000 })
            await p.waitForTimeout(site === 'shadcn' ? 2500 : 500)
            await p.evaluate(() => document.fonts.ready)
            const c = side.canvas(p)
            await c.scrollIntoViewIfNeeded({ timeout: 10000 })
            await p.waitForTimeout(1200)
            const { recorded, after } = await state.run(p, side.canvas(p), size)
            const file = `${slug(`${state.component}-${state.example}`)}-${size}-${theme}-${site}.png`
            await p.screenshot({ path: join(out, 'shots', file) })
            const rest = after ? await after() : {}
            entry[site] = { file, url: side.url, recorded: { ...recorded, ...rest } }
            await ctx.close()
            break
          } catch (error) {
            entry[site] = { url: side.url, error: String(error).slice(0, 300), attempt }
            await ctx.close()
          }
        }
      }
      console.log(state.component, state.example, size, theme, entry.shadcn.error ?? 'ok', entry.remixcn.error ?? 'ok')
      results.push(entry)
      save()
    }
  }
}
save(new Date().toISOString())
await b.close()
