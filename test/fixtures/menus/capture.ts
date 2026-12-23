// Captures the Context Menu, Menubar and Navigation Menu examples and the
// Dropdown Menu parts they share, in headless Chromium for UI reviews: a menu of each family open in
// both themes on desktop and narrow screens, a menu and its submenu opened
// from the keyboard, a context menu at the pointer, a menu and a context
// menu held open by a press over an item, a name typed after a click opened
// a menu, a menubar menu moved to
// with the arrows, a kept-open menubar menu that refuses a switch, a navigation
// panel under the pointer, the shared surface
// after a switch to the next navigation panel and halfway through one, the
// navigation indicator beside its list, a menubar switched with taps, forced colors,
// right-to-left text, a menu at 320px with text at 200%, the landmark a panel
// takes from a button with an id of its own, an open panel's name before and
// after its button's missing label appears, and a navigation
// panel the browser opens natively without JavaScript.
// Run `bun run capture:menu-examples`.
import { mkdirSync } from 'node:fs'
import { fileURLToPath } from 'node:url'

import { chromium } from 'playwright'
import type { Page } from 'playwright'
import { createTestServer } from 'remix/node-fetch-server/test'

import { createMenuExamples } from './server.tsx'

interface Shot {
  name: string
  path?: string
  width: number
  colorScheme: 'light' | 'dark'
  forcedColors?: 'active'
  // The root font size, such as 32px for text at 200%.
  fontSize?: string
  javaScript?: boolean
  // Capture only this section or example, with the menus open inside it, after an optional interaction.
  section?: string
  example?: string
  // Capture the window as it is, such as a panel the browser centers in it.
  viewport?: boolean
  // A touch screen, for taps.
  touch?: boolean
  // Motion as the system allows it, for a frame during a transition; otherwise reduced.
  motion?: boolean
  prepare?: (page: Page) => Promise<void>
}

/** Tabs from the example's heading to its first control. */
async function tabInto(page: Page, example: string) {
  await page.locator(`[data-example="${example}"] h3`).click()
  await page.keyboard.press('Tab')
}

async function waitOpen(page: Page, selector: string) {
  await page.waitForFunction(
    (selector) => [...document.querySelectorAll(selector)].some((element) => element.matches(':popover-open')),
    selector,
  )
}

/** Holds every running transition halfway, such as a closing menu's fade, once a closing popup still shows. */
async function holdHalfway(page: Page) {
  await page.waitForFunction(() => {
    let animations = document.getAnimations()
    if (!document.querySelector('[inert]:popover-open') || animations.length === 0) return false
    for (let animation of animations) {
      animation.pause()
      animation.currentTime = Number(animation.effect?.getComputedTiming().duration ?? 0) / 2
    }
    return true
  })
}

/**
 * Writes the accessible names of the open Drafts button and its panel, as
 * Playwright's ARIA snapshot computes them, into the Landmark names example,
 * so a screenshot shows them.
 */
async function captionDraftsNames(page: Page) {
  let names = page.locator('[data-example="navigation-names"]')
  let button = await names.getByRole('button', { expanded: true }).ariaSnapshot()
  let panel = await page.getByRole('navigation', { name: /in Ledger$/ }).ariaSnapshot()
  // Each snapshot's first line, its role, name and states, such as button "Drafts" [expanded].
  let lines = [button, panel].map((snapshot) => /^- (\w+ "[^"]*"(?: \[[^\]]+\])*)/.exec(snapshot)?.[1] ?? snapshot)
  await names.evaluate((example, lines) => {
    let caption = document.createElement('pre')
    caption.dataset.caption = ''
    caption.style.cssText = 'margin: 1rem 0 0; font-size: 0.75rem; white-space: pre-wrap'
    caption.textContent = `Accessible names:\n${lines.join('\n')}`
    example.append(caption)
  }, lines)
}

/** Presses on `target` and, with the button still down, moves the pointer onto the menu item named `item`. */
async function pressAndHoldOver(
  page: Page,
  target: ReturnType<Page['locator']>,
  item: string,
  button: 'left' | 'right',
  offset?: { x: number; y: number },
) {
  let box = await target.boundingBox()
  if (!box) throw new Error('nothing to press')
  let from = { x: box.x + (offset?.x ?? box.width / 2), y: box.y + (offset?.y ?? box.height / 2) }
  await page.mouse.move(from.x, from.y)
  await page.mouse.down({ button })
  let to = await page.getByRole('menuitem', { name: item }).boundingBox()
  if (!to) throw new Error(`no ${item} item`)
  await page.mouse.move(to.x + to.width / 2, to.y + to.height / 2, { steps: 8 })
}

const desktop = 1280
const narrow = 390
const shots: Shot[] = [
  { name: 'desktop-light', path: '/open', width: desktop, colorScheme: 'light' },
  { name: 'desktop-dark', path: '/open', width: desktop, colorScheme: 'dark' },
  { name: 'narrow-light', path: '/open', width: narrow, colorScheme: 'light', section: 'open' },
  { name: 'narrow-dark', path: '/open', width: narrow, colorScheme: 'dark', section: 'open' },
  {
    name: 'dropdown-submenu-keyboard-dark',
    width: desktop,
    colorScheme: 'dark',
    example: 'dropdown-parts',
    async prepare(page) {
      // Enter opens it at the first item; Arrow Down stops on the disabled item, then reaches Send to, and Arrow Right opens it.
      let focused = page.locator('[role="menuitem"]:focus')
      await tabInto(page, 'dropdown-parts')
      await page.keyboard.press('Enter')
      await focused.filter({ hasText: 'Edit' }).waitFor()
      await page.keyboard.press('ArrowDown')
      await page.keyboard.press('ArrowDown')
      await focused.filter({ hasText: 'Send to' }).waitFor()
      await page.keyboard.press('ArrowRight')
      await waitOpen(page, '[data-slot="dropdown-menu-sub-content"]')
      await page.keyboard.press('ArrowDown')
    },
  },
  {
    name: 'dropdown-checkbox-and-link-light',
    width: desktop,
    colorScheme: 'light',
    example: 'dropdown-parts',
    async prepare(page) {
      await page.locator('[data-example="dropdown-parts"] [aria-haspopup="menu"]:not([role])').click()
      await page.getByRole('menuitem', { name: 'Help center' }).hover()
    },
  },
  {
    name: 'context-menu-right-click-light',
    width: desktop,
    colorScheme: 'light',
    example: 'context-icons',
    async prepare(page) {
      let area = page.locator('[data-example="context-icons"] [data-slot="context-menu-trigger"]')
      await area.click({ button: 'right', position: { x: 60, y: 30 } })
      await waitOpen(page, '[data-slot="context-menu-content"]')
      await page.getByRole('menuitem', { name: 'Copy' }).hover()
    },
  },
  {
    name: 'context-menu-row-button-light',
    width: desktop,
    colorScheme: 'light',
    example: 'context-rows',
    async prepare(page) {
      let button = page.locator('[data-example="context-rows"]').getByRole('button', { name: 'Actions for INV-2042' })
      await button.click()
      await waitOpen(page, `[id="${await button.getAttribute('aria-controls')}"]`)
      await page.getByRole('menuitem', { name: 'Send reminder' }).hover()
    },
  },
  {
    name: 'context-menu-row-button-without-javascript-light',
    width: desktop,
    colorScheme: 'light',
    javaScript: false,
    viewport: true,
    async prepare(page) {
      let button = page.locator('[data-example="context-rows"]').getByRole('button', { name: 'Actions for INV-2042' })
      await button.scrollIntoViewIfNeeded()
      await button.click()
    },
  },
  {
    name: 'dropdown-press-drag-light',
    width: desktop,
    colorScheme: 'light',
    example: 'dropdown-parts',
    async prepare(page) {
      // The button stays down: the menu opened on the press, and the item under the pointer is the one a release runs.
      await pressAndHoldOver(
        page,
        page.locator('[data-example="dropdown-parts"] [aria-haspopup="menu"]:not([role])'),
        'Void invoice',
        'left',
      )
    },
  },
  ...(['light', 'dark'] as const).map((colorScheme): Shot => ({
    name: `dropdown-typeahead-after-press-${colorScheme}`,
    width: desktop,
    colorScheme,
    example: 'dropdown-parts',
    async prepare(page) {
      // A click opens the menu with focus on it; E moves focus to Edit, and X goes on with the same name to Export.
      await page.locator('[data-example="dropdown-parts"] [aria-haspopup="menu"]:not([role])').click()
      await waitOpen(page, '[data-slot="dropdown-menu-content"]')
      await page.keyboard.type('ex')
      await page.waitForFunction(() => document.activeElement?.textContent?.trim() === 'Export')
    },
  })),
  {
    name: 'context-menu-right-press-drag-dark',
    width: desktop,
    colorScheme: 'dark',
    example: 'context-icons',
    async prepare(page) {
      let area = page.locator('[data-example="context-icons"] [data-slot="context-menu-trigger"]')
      await pressAndHoldOver(page, area, 'Paste', 'right', { x: 60, y: 30 })
    },
  },
  {
    name: 'menubar-keyboard-light',
    width: desktop,
    colorScheme: 'light',
    example: 'menubar-basic',
    async prepare(page) {
      // Arrow Down opens File; Arrow Right moves to Edit, then to View.
      await tabInto(page, 'menubar-basic')
      await page.keyboard.press('ArrowDown')
      await page.keyboard.press('ArrowRight')
      await page.keyboard.press('ArrowRight')
      await waitOpen(page, '[data-slot="menubar-content"]')
    },
  },
  {
    name: 'menubar-controlled-refused-light',
    width: desktop,
    colorScheme: 'light',
    example: 'menubar-controlled',
    async prepare(page) {
      let menubar = page.locator('[data-example="menubar-controlled"]')
      await menubar.getByRole('menuitem', { name: 'Invoices' }).click()
      await waitOpen(page, '[data-slot="menubar-content"]')
      await page.getByRole('menuitemcheckbox', { name: 'Keep open' }).click()
      await page.getByRole('menuitemcheckbox', { name: 'Keep open', checked: true }).waitFor()
      await menubar.getByRole('menuitem', { name: 'Reports' }).hover()
      await menubar.getByRole('status').filter({ hasText: 'Reports stayed closed' }).waitFor()
    },
  },
  {
    name: 'navigation-menu-hover-light',
    width: desktop,
    colorScheme: 'light',
    example: 'navigation-basic',
    async prepare(page) {
      await page.locator('[data-example="navigation-basic"]').getByRole('button', { name: 'Reports' }).hover()
      await waitOpen(page, '[data-slot="navigation-menu-content"]')
    },
  },
  {
    name: 'navigation-menu-switch-dark',
    width: desktop,
    colorScheme: 'dark',
    example: 'navigation-basic',
    async prepare(page) {
      let navigation = page.locator('[data-example="navigation-basic"]')
      await navigation.getByRole('button', { name: 'Getting started' }).hover()
      await waitOpen(page, '[data-slot="navigation-menu-content"]')
      await navigation.getByRole('button', { name: 'Reports' }).hover()
      // The shared surface has moved to the next panel and taken its size.
      await page.waitForFunction(() => {
        let root = document.querySelector('[data-example="navigation-basic"]')!
        let open = [...document.querySelectorAll('[data-slot="navigation-menu-content"]')].find((panel) =>
          panel.matches(':popover-open'),
        )
        let surface = root.querySelector('[data-slot="navigation-menu-viewport"]')!.getBoundingClientRect()
        let box = open?.getBoundingClientRect()
        return Boolean(
          box &&
          open!.id.includes(
            document
              .querySelector('[data-example="navigation-basic"] [aria-expanded="true"]')!
              .id.replace(/-trigger$/, ''),
          ) &&
          Math.abs(surface.width - box.width) < 1 &&
          Math.abs(surface.left - box.left) < 1 &&
          Math.abs(surface.height - box.height) < 1,
        )
      })
    },
  },
  {
    name: 'navigation-menu-switch-halfway-dark',
    width: desktop,
    colorScheme: 'dark',
    example: 'navigation-basic',
    motion: true,
    async prepare(page) {
      let navigation = page.locator('[data-example="navigation-basic"]')
      await navigation.getByRole('button', { name: 'Reports' }).hover()
      await waitOpen(page, '[data-slot="navigation-menu-content"]')
      await page.waitForTimeout(500)
      await navigation.getByRole('button', { name: 'Getting started' }).hover()
      // Partway through the surface's glide, with one panel fading into the next over it, everything holds still.
      await page.waitForFunction(() => {
        let animations = document.getAnimations()
        let clip = animations.find(
          (animation) => (animation.effect as KeyframeEffect | null)?.getKeyframes()[0]?.clipPath !== undefined,
        )
        if (!clip) return false
        for (let animation of animations) {
          animation.pause()
          animation.currentTime = 100
        }
        return true
      })
    },
  },
  {
    name: 'navigation-menu-closing-halfway-light',
    width: desktop,
    colorScheme: 'light',
    example: 'navigation-basic',
    motion: true,
    async prepare(page) {
      let navigation = page.locator('[data-example="navigation-basic"]')
      await navigation.getByRole('button', { name: 'Reports' }).click()
      await waitOpen(page, '[data-slot="navigation-menu-content"]')
      await page.waitForTimeout(500)
      // Escape closes it: the panel and its surface fade out together where they were.
      await page.keyboard.press('Escape')
      await holdHalfway(page)
    },
  },
  {
    name: 'menubar-switch-halfway-light',
    width: desktop,
    colorScheme: 'light',
    example: 'menubar-basic',
    motion: true,
    async prepare(page) {
      // Arrow Down opens File; Arrow Right opens Edit while File fades out of reach.
      await tabInto(page, 'menubar-basic')
      await page.keyboard.press('ArrowDown')
      await waitOpen(page, '[data-slot="menubar-content"]')
      await page.waitForTimeout(300)
      await page.keyboard.press('ArrowRight')
      await holdHalfway(page)
    },
  },
  {
    name: 'navigation-menu-indicator-light',
    width: desktop,
    colorScheme: 'light',
    example: 'navigation-indicator',
    async prepare(page) {
      await page.locator('[data-example="navigation-indicator"]').getByRole('button', { name: 'Help' }).hover()
      await waitOpen(page, '[data-slot="navigation-menu-content"]')
    },
  },
  {
    name: 'menubar-tap-switch-light',
    width: desktop,
    colorScheme: 'light',
    example: 'menubar-controlled',
    touch: true,
    async prepare(page) {
      let menubar = page.locator('[data-example="menubar-controlled"]')
      await menubar.getByRole('menuitem', { name: 'Invoices' }).tap()
      await menubar.getByRole('status').filter({ hasText: 'Open menu: Invoices.' }).waitFor()
      await menubar.getByRole('menuitem', { name: 'Reports' }).tap()
      await menubar.getByRole('status').filter({ hasText: 'Open menu: Reports.' }).waitFor()
    },
  },
  {
    name: 'navigation-menu-names-light',
    width: desktop,
    colorScheme: 'light',
    example: 'navigation-names',
    async prepare(page) {
      // A button with an id of its own: its panel is the landmark Reports in Ledger.
      await page
        .locator('[data-example="navigation-names"]')
        .getByRole('button', { name: 'Reports', exact: true })
        .click()
      await page.getByRole('navigation', { name: 'Reports in Ledger', exact: true }).waitFor()
    },
  },
  {
    name: 'navigation-menu-label-missing-light',
    width: desktop,
    colorScheme: 'light',
    example: 'navigation-names',
    async prepare(page) {
      // Drafts' label reference is missing: its open panel is the landmark Drafts in Ledger.
      await page
        .locator('[data-example="navigation-names"] [data-slot="navigation-menu-trigger"]', { hasText: 'Drafts' })
        .click()
      await page.getByRole('navigation', { name: 'Drafts in Ledger', exact: true }).waitFor()
      await captionDraftsNames(page)
    },
  },
  {
    name: 'navigation-menu-label-resolved-light',
    width: desktop,
    colorScheme: 'light',
    example: 'navigation-names',
    async prepare(page) {
      // The label it names appears while the panel is open: the panel becomes Unsent in Ledger.
      await page
        .locator('[data-example="navigation-names"] [data-slot="navigation-menu-trigger"]', { hasText: 'Drafts' })
        .click()
      await page.getByRole('navigation', { name: 'Drafts in Ledger', exact: true }).waitFor()
      await page.evaluate(() => {
        let span = document.createElement('span')
        span.id = 'navigation-names-missing'
        span.textContent = 'Unsent'
        document.querySelector('[data-example="navigation-names"]')!.append(span)
      })
      await page.getByRole('navigation', { name: 'Unsent in Ledger', exact: true }).waitFor()
      await captionDraftsNames(page)
    },
  },
  {
    name: 'forced-colors',
    path: '/open',
    width: desktop,
    colorScheme: 'light',
    forcedColors: 'active',
    section: 'open',
  },
  { name: 'right-to-left-dark', path: '/open', width: desktop, colorScheme: 'dark', section: 'right-to-left' },
  {
    name: 'dropdown-320-text-200-light',
    width: 320,
    colorScheme: 'light',
    fontSize: '32px',
    viewport: true,
    async prepare(page) {
      await tabInto(page, 'dropdown-parts')
      await page.keyboard.press('Enter')
      await waitOpen(page, '[data-slot="dropdown-menu-content"]')
    },
  },
  {
    name: 'without-javascript-light',
    width: desktop,
    colorScheme: 'light',
    javaScript: false,
    viewport: true,
    async prepare(page) {
      let trigger = page.locator('[data-example="server-navigation"] [data-slot="navigation-menu-trigger"]')
      await trigger.scrollIntoViewIfNeeded()
      await trigger.click()
    },
  },
]

const output = fileURLToPath(new URL('../../../docs/images/menus/', import.meta.url))
mkdirSync(output, { recursive: true })

let examples = await createMenuExamples()
let server = await createTestServer(examples.fetch)
let browser = await chromium.launch()

try {
  for (let shot of shots) {
    let javaScript = shot.javaScript ?? true
    let page = await browser.newPage({
      viewport: { width: shot.width, height: 900 },
      javaScriptEnabled: javaScript,
      hasTouch: shot.touch ?? false,
    })
    await page.emulateMedia({
      colorScheme: shot.colorScheme,
      forcedColors: shot.forcedColors ?? 'none',
      reducedMotion: shot.motion ? 'no-preference' : 'reduce',
    })
    await page.goto(new URL(shot.path ?? '/', server.baseUrl).href)
    if (javaScript) await page.locator('html[data-ready]').waitFor({ state: 'attached' })
    if (shot.fontSize) await page.locator('html').evaluate((html, size) => (html.style.fontSize = size), shot.fontSize)

    // A viewport as tall as the page keeps every menu beside its trigger in the picture.
    // The page loads again at that size, so menus open from the start find their room.
    if (!shot.viewport) {
      let height = await page.evaluate(() => document.documentElement.scrollHeight)
      await page.setViewportSize({ width: shot.width, height })
      await page.reload()
      if (javaScript) await page.locator('html[data-ready]').waitFor({ state: 'attached' })
      if (shot.fontSize)
        await page.locator('html').evaluate((html, size) => (html.style.fontSize = size), shot.fontSize)
    }
    await shot.prepare?.(page)
    // Two frames, for the positioning after a resize or an interaction. Without JavaScript nothing moves.
    if (javaScript) {
      await page.evaluate(() => new Promise((resolve) => requestAnimationFrame(() => requestAnimationFrame(resolve))))
    }

    let path = `${output}${shot.name}.png`
    let target = shot.section
      ? page.locator(`section[aria-labelledby="${shot.section}"]`)
      : shot.example
        ? page.locator(`[data-example="${shot.example}"]`)
        : undefined
    if (target) {
      // The box of the target and of every menu open from it, with a margin for focus rings. A menu renders in the
      // body once its entry runs (#826), so it counts when a trigger in the target names it, or for a context menu,
      // whose area doesn't, when an area in the target has its menu open.
      let clip = await target.evaluate((element) => {
        let opened = (part: Element) => {
          let named = new Set(
            [part, ...part.querySelectorAll('[aria-controls]')].map((trigger) => trigger.getAttribute('aria-controls')),
          )
          let contextOpen = part.querySelector('[data-slot="context-menu-trigger"][data-popup-open]') !== null
          return [...document.querySelectorAll(':popover-open')].filter(
            (popup) =>
              part.contains(popup) ||
              named.has(popup.id) ||
              (contextOpen && popup.matches('[data-slot="context-menu-content"]')),
          )
        }
        // A submenu's trigger sits in its parent menu, so each menu found adds the ones it opens.
        let popups = new Set<Element>()
        let queue: Element[] = [element]
        while (queue.length > 0) {
          for (let popup of opened(queue.pop()!)) {
            if (popups.has(popup)) continue
            popups.add(popup)
            queue.push(popup)
          }
        }
        let boxes = [element, ...popups].map((part) => part.getBoundingClientRect())
        let margin = 16
        let left = Math.max(0, Math.min(...boxes.map((box) => box.left)) - margin)
        let top = Math.max(0, Math.min(...boxes.map((box) => box.top)) - margin)
        let right = Math.min(document.documentElement.clientWidth, Math.max(...boxes.map((box) => box.right)) + margin)
        let bottom = Math.max(...boxes.map((box) => box.bottom)) + margin
        return { x: left, y: top, width: right - left, height: bottom - top }
      })
      await page.screenshot({ path, clip })
    } else {
      await page.screenshot({ path })
    }

    await page.close()
    process.stdout.write(`✓ docs/images/menus/${shot.name}.png\n`)
  }
} finally {
  await browser.close()
  await server.close()
  await examples.close()
}
