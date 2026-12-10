// Captures the Popover, Hover Card and Tooltip examples in headless Chromium
// for UI reviews: the desktop and narrow pages in both themes, a popover form
// opened from the keyboard, a popover and a hover card under the pointer, a
// tooltip on keyboard focus, a tooltip that Escape closed under the resting
// mouse and the same one hovered again, a tooltip that follows the pointer, nested
// popovers, forced colors, right-to-left text, the popover form at 320px with
// text at 200%, a popover the browser opens natively without JavaScript, and
// on /dropdown, a popover whose native dropdown kept the browser's default
// choice, which moved to the body, and one whose choice changed before the
// script ran, which stayed where it was with that choice, and on /contained, a
// popover and an inline fixed popup inside transformed boxes, each scrolled.
// Run `bun run capture:overlays`.
import { mkdirSync } from 'node:fs'
import { fileURLToPath } from 'node:url'

import { chromium } from 'playwright'
import type { Page } from 'playwright'
import { createTestServer } from 'remix/node-fetch-server/test'

import { createOverlayExamples } from './server.tsx'

interface Shot {
  name: string
  width: number
  colorScheme: 'light' | 'dark'
  forcedColors?: 'active'
  // The root font size, such as 32px for text at 200%.
  fontSize?: string
  javaScript?: boolean
  // Capture only this section or example, with the popups open inside it, after an optional interaction.
  section?: string
  example?: string
  // Capture the window as it is, such as a popover the browser centers in it.
  viewport?: boolean
  // The page, / by default.
  path?: string
  // Runs on the server's HTML while the page's scripts wait.
  beforeScript?: (page: Page) => Promise<void>
  // Motion as the system allows it, for a frame during a transition; otherwise reduced.
  motion?: boolean
  prepare?: (page: Page) => Promise<void>
}

/** The selector of the popup an example's trigger names, which renders in the body once its entry runs (#824). */
async function popupOf(page: Page, example: string) {
  let id = await page
    .locator(`[data-example="${example}"]`)
    .evaluate((root) =>
      [...root.querySelectorAll('[aria-controls], [aria-describedby]')]
        .flatMap((trigger) =>
          [trigger.getAttribute('aria-controls'), trigger.getAttribute('aria-describedby')].join(' ').split(' '),
        )
        .find((id) =>
          document.getElementById(id)?.matches('[data-slot="popover-content"], [data-slot="tooltip-content"]'),
        ),
    )
  if (!id) throw new Error(`${example} names no popup`)
  return `[id="${id}"]`
}

/** A toolbar button and the selector of the tooltip it names. */
function toolbarTooltip(page: Page, name: string) {
  let trigger = page.locator('[data-example="tooltip-toolbar"]').getByRole('button', { name })
  return {
    trigger,
    content: async () => `[id="${await trigger.getAttribute('aria-describedby')}"]`,
  }
}

/** Tabs from the example's heading to its first control. */
async function tabInto(page: Page, example: string) {
  await page.locator(`[data-example="${example}"] h3`).click()
  await page.keyboard.press('Tab')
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

const desktop = 1280
const narrow = 390
const shots: Shot[] = [
  { name: 'desktop-light', width: desktop, colorScheme: 'light' },
  { name: 'desktop-dark', width: desktop, colorScheme: 'dark' },
  { name: 'narrow-light', width: narrow, colorScheme: 'light' },
  { name: 'narrow-dark', width: narrow, colorScheme: 'dark' },
  {
    name: 'popover-form-keyboard-dark',
    width: desktop,
    colorScheme: 'dark',
    example: 'popover-form',
    async prepare(page) {
      // Enter opens it and moves focus to the first field.
      await tabInto(page, 'popover-form')
      await page.keyboard.press('Enter')
      await page.keyboard.press('ArrowUp')
    },
  },
  {
    name: 'popover-closing-halfway-dark',
    width: desktop,
    colorScheme: 'dark',
    example: 'popover-form',
    motion: true,
    async prepare(page) {
      // Escape closes it: it fades out where it was, out of reach, with focus back on its trigger.
      await tabInto(page, 'popover-form')
      await page.keyboard.press('Enter')
      await page.locator(`${await popupOf(page, 'popover-form')}[data-open]`).waitFor()
      await page.waitForTimeout(300)
      await page.keyboard.press('Escape')
      await holdHalfway(page)
    },
  },
  {
    name: 'hover-card-hovered-light',
    width: desktop,
    colorScheme: 'light',
    example: 'hover-card-basic',
    async prepare(page) {
      await page.locator('[data-example="hover-card-basic"] button').first().hover()
      await page.locator('[data-example="hover-card-basic"] [data-popup-open]').waitFor()
    },
  },
  {
    name: 'popover-hovered-dark',
    width: desktop,
    colorScheme: 'dark',
    example: 'popover-hover',
    async prepare(page) {
      await page.locator('[data-example="popover-hover"] [data-slot="popover-trigger"]').hover()
      await page.locator(`${await popupOf(page, 'popover-hover')}[data-open]`).waitFor()
    },
  },
  {
    name: 'tooltip-keyboard-focus-light',
    width: desktop,
    colorScheme: 'light',
    example: 'tooltip-keyboard',
    async prepare(page) {
      await tabInto(page, 'tooltip-keyboard')
      await page.locator(`${await popupOf(page, 'tooltip-keyboard')}[data-open]`).waitFor()
    },
  },
  {
    name: 'tooltip-escaped-mouse-resting-light',
    width: desktop,
    colorScheme: 'light',
    example: 'tooltip-basic',
    async prepare(page) {
      // Keyboard focus opens it, the mouse comes to rest on the trigger, and Escape closes it: it stays closed.
      await tabInto(page, 'tooltip-basic')
      let tooltip = await popupOf(page, 'tooltip-basic')
      await page.locator(`${tooltip}[data-open]`).waitFor()
      let area = (await page.locator('[data-example="tooltip-basic"] button').boundingBox())!
      await page.mouse.move(area.x + area.width / 2, area.y + area.height / 2, { steps: 4 })
      await page.keyboard.press('Escape')
      await page.locator(tooltip).waitFor({ state: 'hidden' })
      await page.mouse.move(area.x + area.width / 2 + 2, area.y + area.height / 2 + 1, { steps: 2 })
      await page.waitForTimeout(300)
    },
  },
  {
    name: 'tooltip-escaped-hovered-again-light',
    width: desktop,
    colorScheme: 'light',
    example: 'tooltip-basic',
    async prepare(page) {
      // After Escape, the mouse leaves and comes back, which opens it again.
      await tabInto(page, 'tooltip-basic')
      let tooltip = await popupOf(page, 'tooltip-basic')
      await page.locator(`${tooltip}[data-open]`).waitFor()
      let trigger = page.locator('[data-example="tooltip-basic"] button')
      await trigger.hover()
      await page.keyboard.press('Escape')
      await page.locator(tooltip).waitFor({ state: 'hidden' })
      await page.mouse.move(5, 5)
      await trigger.hover()
      await page.locator(`${tooltip}[data-open]`).waitFor()
    },
  },
  {
    name: 'tooltip-track-cursor-light',
    width: desktop,
    colorScheme: 'light',
    example: 'tooltip-track-cursor',
    async prepare(page) {
      // The pointer near the end of the first trigger, which the tooltip follows across.
      let trigger = page.locator('[data-example="tooltip-track-cursor"] button').first()
      await trigger.scrollIntoViewIfNeeded()
      let area = (await trigger.boundingBox())!
      await page.mouse.move(area.x + 20, area.y + area.height / 2)
      await page.mouse.move(area.x + area.width - 24, area.y + area.height / 2, { steps: 4 })
      await page.locator(`${await popupOf(page, 'tooltip-track-cursor')}[data-open]`).waitFor()
    },
  },
  {
    name: 'tooltip-toolbar-switch-light',
    width: desktop,
    colorScheme: 'light',
    example: 'tooltip-toolbar',
    motion: true,
    async prepare(page) {
      // From Archive straight to Send: Send fades in, held halfway, and Archive's tooltip is already gone.
      let archive = toolbarTooltip(page, 'Archive')
      let send = toolbarTooltip(page, 'Send')
      await archive.trigger.hover()
      await page.locator(`${await archive.content()}[data-open]`).waitFor()
      await page.waitForTimeout(300)
      await send.trigger.hover()
      let content = await send.content()
      await page.locator(`${content}[data-open]`).waitFor()
      await page.waitForFunction(
        ([archive, send]) => {
          if (document.querySelector(archive)!.matches(':popover-open')) return false
          for (let animation of document.querySelector(send)!.getAnimations()) {
            animation.pause()
            animation.currentTime = Number(animation.effect?.getComputedTiming().duration ?? 0) / 2
          }
          return true
        },
        [await archive.content(), content] as const,
      )
    },
  },
  {
    name: 'tooltip-toolbar-closing-halfway-light',
    width: desktop,
    colorScheme: 'light',
    example: 'tooltip-toolbar',
    motion: true,
    async prepare(page) {
      // The pointer leaves the toolbar: an ordinary close, which fades out where it was.
      let send = toolbarTooltip(page, 'Send')
      await send.trigger.hover()
      await page.locator(`${await send.content()}[data-open]`).waitFor()
      await page.waitForTimeout(800)
      await page.locator('[data-example="tooltip-toolbar"] h3').hover()
      await holdHalfway(page)
    },
  },
  {
    name: 'nested-popovers-light',
    width: desktop,
    colorScheme: 'light',
    example: 'popover-nested',
    async prepare(page) {
      let example = page.locator('[data-example="popover-nested"]')
      await example.getByRole('button', { name: 'Filters' }).click()
      await page.getByRole('button', { name: 'Customer' }).click()
    },
  },
  { name: 'forced-colors', width: desktop, colorScheme: 'light', forcedColors: 'active', section: 'open' },
  { name: 'right-to-left-dark', width: desktop, colorScheme: 'dark', section: 'right-to-left' },
  {
    name: 'popover-form-320-text-200-light',
    width: 320,
    colorScheme: 'light',
    fontSize: '32px',
    example: 'popover-form',
    async prepare(page) {
      await tabInto(page, 'popover-form')
      await page.keyboard.press('Enter')
    },
  },
  {
    name: 'without-javascript-light',
    width: desktop,
    colorScheme: 'light',
    javaScript: false,
    viewport: true,
    async prepare(page) {
      let trigger = page.locator('[data-example="server-popover"] [data-slot="popover-trigger"]')
      await trigger.scrollIntoViewIfNeeded()
      await trigger.click()
    },
  },
  {
    name: 'dropdown-untouched-light',
    width: desktop,
    colorScheme: 'light',
    path: '/dropdown',
    example: 'dropdown-untouched',
    async prepare(page) {
      await page.locator('[data-example="dropdown-untouched"] [data-slot="popover-trigger"]').click()
      await page.locator(`${await popupOf(page, 'dropdown-untouched')}[data-open]`).waitFor()
    },
  },
  {
    name: 'dropdown-changed-light',
    width: desktop,
    colorScheme: 'light',
    path: '/dropdown',
    example: 'dropdown-changed',
    async beforeScript(page) {
      // The browser opens it natively, the reader picks US Dollar, and Escape closes it again.
      await page.locator('[data-example="dropdown-changed"] [data-slot="popover-trigger"]').click()
      await page.locator('[data-example="dropdown-changed"] select').selectOption('usd')
      await page.keyboard.press('Escape')
      await page.locator('h1').click()
    },
    async prepare(page) {
      await page.locator('[data-example="dropdown-changed"] [data-slot="popover-trigger"]').click()
      await page.locator(`${await popupOf(page, 'dropdown-changed')}[data-open]`).waitFor()
    },
  },
  ...(['light', 'dark'] as const).map((colorScheme): Shot => ({
    name: `contained-scrolled-${colorScheme}`,
    width: desktop,
    colorScheme,
    path: '/contained',
    section: 'contained',
    async prepare(page) {
      // Each box scrolls its trigger up, and its popup follows.
      await page.locator('[data-transformed-box]').evaluateAll((boxes) => boxes.forEach((box) => (box.scrollTop = 40)))
    },
  })),
]

const output = fileURLToPath(new URL('../../../docs/images/overlays/', import.meta.url))
mkdirSync(output, { recursive: true })

let examples = await createOverlayExamples()
let server = await createTestServer(examples.fetch)
let browser = await chromium.launch()

try {
  for (let shot of shots) {
    let javaScript = shot.javaScript ?? true
    let page = await browser.newPage({ viewport: { width: shot.width, height: 900 }, javaScriptEnabled: javaScript })
    await page.emulateMedia({
      colorScheme: shot.colorScheme,
      forcedColors: shot.forcedColors ?? 'none',
      reducedMotion: shot.motion ? 'no-preference' : 'reduce',
    })
    let release = () => {}
    if (shot.beforeScript) {
      let released = new Promise<void>((resolve) => (release = resolve))
      await page.route(
        (url) => /\.(ts|tsx|js)$/.test(url.pathname),
        async (route) => {
          await released
          await route.continue()
        },
      )
    }
    await page.goto(new URL(shot.path ?? '/', server.baseUrl).href, shot.beforeScript ? { waitUntil: 'commit' } : {})
    if (shot.beforeScript) {
      await shot.beforeScript(page)
      release()
    }
    if (javaScript) await page.locator('html[data-ready]').waitFor({ state: 'attached' })
    if (shot.fontSize) await page.locator('html').evaluate((html, size) => (html.style.fontSize = size), shot.fontSize)

    // A viewport as tall as the page keeps every popup beside its trigger in the picture.
    if (!shot.viewport) {
      let height = await page.evaluate(() => document.documentElement.scrollHeight)
      await page.setViewportSize({ width: shot.width, height })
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
      // The box of the target and of every popup open from it, with a margin for focus rings. A popup renders in the
      // body once its entry runs (#824), so it counts when a trigger in the target names it, or for a hover card,
      // whose trigger doesn't, when it's placed against an element in the target.
      let clip = await target.evaluate((element) => {
        // The popups each part opens: the ones it names, and the ones placed against it.
        let opened = (part: Element) => {
          let parts = [part, ...part.querySelectorAll('*')]
          let named = new Set(
            parts.flatMap((trigger) =>
              [trigger.getAttribute('aria-controls'), trigger.getAttribute('aria-describedby')]
                .join(' ')
                .split(' ')
                .filter(Boolean),
            ),
          )
          let anchors = new Set(
            parts.flatMap((trigger) =>
              getComputedStyle(trigger)
                .anchorName.split(',')
                .map((name) => name.trim())
                .filter((name) => name.startsWith('--')),
            ),
          )
          return [...document.querySelectorAll(':popover-open')].filter(
            (popup) =>
              part.contains(popup) || named.has(popup.id) || anchors.has(getComputedStyle(popup).positionAnchor),
          )
        }
        // A nested popup's trigger sits in its parent popup, so each popup found adds the ones it opens.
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
    process.stdout.write(`✓ docs/images/overlays/${shot.name}.png\n`)
  }
} finally {
  await browser.close()
  await server.close()
  await examples.close()
}
