// RemixCN Menubar mixins: https://remixcn.com/
// Copyright (c) 2026 Jan Hesters. MIT License.
// Adapted from shadcn/ui (MIT, Copyright (c) 2023 shadcn) and Base UI (MIT, Copyright (c) 2019 Material-UI SAS).
// License texts: https://github.com/janhesters/remixcn/blob/main/THIRD_PARTY_NOTICES.md
import { attrs, createMixin, css, ref } from 'remix/component'
import type { Handle, MixInput, RemixNode } from 'remix/component'

import { getNextIndex, isDisabledItem, isFocusableItem, rovingFocus } from '#remixcn/lib/composite.ts'
import { keptRadius } from '#remixcn/lib/styles.ts'
import { getMenu, menu, menuOfTrigger } from '#remixcn/ui/dropdown-menu.tsx'
import type { MenuController, MenuGroup } from '#remixcn/ui/dropdown-menu.tsx'

// A menubar is a row of menu buttons, as at the top of a desktop app. The
// arrow keys move between its buttons, and Arrow Down opens a menu at its
// first item. Inside an open menu, Arrow Left and Right move to the menu
// beside it, unless they open or close a submenu. Once a menu is open, the
// pointer opens the others by moving onto their buttons. Each menu is a
// menu.Context of Dropdown Menu's and holds whether it's open, as in Base
// UI: a switch asks the next menu to open, then the open one to close, and
// when that one refuses, it stays the only open menu and the next one hears
// `'sibling-close-refused'`. menubar.trigger() joins each menu to the
// menubar, so its content and items name themselves menubar-….
//
// Without JavaScript, each button opens its menu natively, as a Dropdown
// Menu's does.

interface MenubarApi extends MenuGroup {
  orientation: 'horizontal' | 'vertical'
  modal: boolean
  disabled: boolean
  loopFocus: boolean
  /** The menu that is open now, if any. */
  readonly openMenu: MenuController | null
  attachRoot(element: HTMLElement, signal: AbortSignal): void
}

export interface MenubarContextProps {
  /** The direction the buttons run: `'horizontal'` (the default) or `'vertical'`. */
  orientation?: 'horizontal' | 'vertical'
  /** Whether the arrow keys wrap from the last button to the first (defaults to `true`). */
  loopFocus?: boolean
  /**
   * Whether the rest of the page waits while a menu is open: it can't be
   * scrolled, and a press outside only closes the menu (defaults to `true`).
   * The menubar itself stays usable.
   */
  modal?: boolean
  /** Whether every menu stays closed. */
  disabled?: boolean
  children?: RemixNode
}

const triggerSelector = '[data-slot="menubar-trigger"]'

/**
 * Holds what the menus of one menubar share: its orientation, which menu is
 * open, and the switch from one to the next. It renders no element. Put a
 * menubar.root() element inside it, with a menu.Context per menu, each with a
 * menubar.trigger() and a menu.content().
 */
function MenubarContext(handle: Handle<MenubarContextProps, MenubarApi>) {
  let openMenu: MenuController | null = null
  let element: HTMLElement | null = null

  function setOpenMenu(menu: MenuController | null) {
    if (openMenu === menu) return
    openMenu = menu
    if (!handle.signal.aborted) void handle.update()
  }

  /** The menus in the order of their buttons, without the ones that can't take focus. */
  function ordered() {
    let triggers = element ? [...element.querySelectorAll<HTMLElement>(triggerSelector)] : []
    return triggers.flatMap((trigger) => {
      let menu = menuOfTrigger(trigger)
      return menu && isFocusableItem(trigger) ? [{ menu, disabled: isDisabledItem(trigger) }] : []
    })
  }

  let api: MenubarApi = {
    orientation: 'horizontal',
    modal: true,
    disabled: false,
    loopFocus: true,
    get openMenu() {
      return openMenu
    },
    attachRoot(node, signal) {
      element = node
      signal.addEventListener('abort', () => {
        if (element === node) element = null
      })
    },
    beforeOpen(menu, cause) {
      let previous = openMenu
      // A menu that is already closing, such as on the press that asks for this one, needs no asking.
      if (!previous || previous === menu || !previous.wantsOpen()) return true
      let refuse = () => {
        // The open menu stays the only one, with focus on its button.
        previous.trigger?.focus({ preventScroll: true })
        return false
      }
      if (!previous.setOpen(false, 'sibling-open', { cause })) return refuse()
      if (!previous.wantsOpen()) return true
      // Its owner took the close, but holds `open`: once it renders, the open menu has closed or stayed.
      void previous.settle().then(() => {
        if (previous.wantsOpen() && previous.open) {
          refuse()
          menu.refuse(cause)
        } else menu.release()
      })
      return 'wait'
    },
    opened(menu) {
      setOpenMenu(menu)
    },
    closed(menu) {
      if (openMenu === menu) setOpenMenu(null)
    },
    hasOpenMenu() {
      return openMenu?.open ?? false
    },
    move(menu, step, event) {
      let entries = ordered()
      let index = entries.findIndex((entry) => entry.menu === menu)
      if (index === -1) return false
      let disabled = entries.map((entry) => entry.disabled)
      let next = getNextIndex(step > 0 ? 'ArrowDown' : 'ArrowUp', index, disabled, {
        orientation: 'vertical',
        loop: api.loopFocus,
      })
      let entry = next === undefined || next === index ? undefined : entries[next]
      return entry ? entry.menu.setOpen(true, 'list-navigation', { cause: event, focus: 'first' }) : false
    },
    keep: () => [element],
  }
  handle.context.set(api)

  return () => {
    let { orientation = 'horizontal', loopFocus = true, modal = true, disabled = false } = handle.props
    api.orientation = orientation
    api.loopFocus = loopFocus
    api.modal = modal
    api.disabled = disabled
    return handle.props.children
  }
}

function getMenubar(handle: { context: { get(type: any): unknown } }, part: string): MenubarApi {
  let api = handle.context.get(MenubarContext) as MenubarApi | undefined
  if (!api) throw new Error(`${part} must be inside a menubar.Context`)
  return api
}

const rootStyles = css({
  display: 'flex',
  // Wraps rather than scrolling sideways on a narrow screen.
  flexWrap: 'wrap',
  alignItems: 'center',
  gap: 'calc(var(--spacing) * 1)',
  minHeight: 'calc(var(--spacing) * 9)',
  boxSizing: 'border-box',
  padding: 'calc(var(--spacing) * 1)',
  border: '1px solid var(--border)',
  borderRadius: keptRadius('md', 'var(--radius-lg)'),
  backgroundColor: 'var(--background)',
  boxShadow: 'var(--shadow-xs)',
  '&:where([aria-orientation="vertical"])': { flexDirection: 'column', alignItems: 'stretch', width: 'fit-content' },
})

const rootBehavior = createMixin<HTMLElement>((handle) => () => {
  let bar = getMenubar(handle, 'menubar.root()')
  let { orientation, modal, loopFocus } = bar

  return (
    <handle.element
      role="menubar"
      aria-orientation={orientation}
      data-orientation={orientation}
      data-modal={modal ? '' : undefined}
      data-has-submenu-open={bar.openMenu?.open ? '' : undefined}
      mix={[
        attrs({ 'data-slot': 'menubar' }),
        ref((node, signal) => bar.attachRoot(node, signal)),
        rovingFocus({ items: triggerSelector, orientation, loop: loopFocus }),
      ]}
    />
  )
})

const triggerStyles = css({
  display: 'flex',
  alignItems: 'center',
  paddingInline: 'calc(var(--spacing) * 2)',
  paddingBlock: 'calc(var(--spacing) * 1)',
  border: 'none',
  borderRadius: keptRadius('sm', 'var(--radius-md)'),
  backgroundColor: 'transparent',
  color: 'inherit',
  font: 'inherit',
  fontSize: 'var(--text-sm)',
  lineHeight: 'var(--text-sm--line-height)',
  fontWeight: 500,
  cursor: 'default',
  userSelect: 'none',
  '&:hover, &[aria-expanded="true"]': { backgroundColor: 'var(--muted)' },
  '&:where(:disabled, [aria-disabled="true"])': { opacity: 0.5 },
  // Forced colors drop the background, so an outline marks the open menu's button.
  '@media (forced-colors: active)': {
    '&[aria-expanded="true"]': { outline: '1px solid CanvasText', outlineOffset: '-1px' },
  },
})

// It renders before menu.trigger(), so the trigger and the content after it take the menubar's family.
const triggerJoin = createMixin<HTMLElement>((handle) => () => {
  getMenu(handle, 'menubar.trigger()').join('menubar', getMenubar(handle, 'menubar.trigger()'))
  return <handle.element role="menuitem" />
})

function menubarRoot(): MixInput<HTMLElement> {
  return [rootStyles, rootBehavior()]
}

function menubarTrigger(): MixInput<HTMLElement> {
  return [triggerStyles, triggerJoin(), menu.trigger()]
}

/** Menubar's roles, and the Context its menus share. */
export const menubar = {
  /**
   * Holds what the menus of one menubar share. Its props: `orientation`,
   * `loopFocus`, `modal` and `disabled`. Each menu inside it is a
   * menu.Context, which holds whether that menu is open.
   */
  Context: MenubarContext,
  /**
   * Makes the element you render the bar, `role="menubar"`, with one tab
   * stop: the arrow keys move between its buttons, and skip disabled ones.
   */
  root: menubarRoot,
  /**
   * Makes the `<button>` you render inside a menu.Context the menu's button
   * in the bar, `role="menuitem"`: menu.trigger() joined to the menubar.
   * Arrow Down, Enter and Space open its menu, and once a menu is open, the
   * pointer opens the others by moving onto their buttons. Without
   * JavaScript, it opens its menu natively.
   */
  trigger: menubarTrigger,
}
