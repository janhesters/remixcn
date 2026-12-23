// RemixCN Sidebar: https://remixcn.com/
// Copyright (c) 2026 Jan Hesters. MIT License.
// Adapted from shadcn/ui (MIT, Copyright (c) 2023 shadcn).
// License texts: https://github.com/janhesters/remixcn/blob/main/THIRD_PARTY_NOTICES.md
import { css, Fragment, on } from 'remix/component'
import type { Handle, Props, RemixElement, RemixNode } from 'remix/component'

import { getSidebarInternals, hasSidebarRail, SidebarPlacementContext } from '#remixcn/lib/sidebar-mixins.tsx'
import type { SidebarCollapsible, SidebarSide } from '#remixcn/lib/sidebar-mixins.tsx'
import { registerPart } from '#remixcn/lib/state.ts'
import { mergeStyles, visuallyHidden } from '#remixcn/lib/styles.ts'
import type { Styles } from '#remixcn/lib/styles.ts'
import { MOBILE_BREAKPOINT } from '#remixcn/lib/use-mobile.ts'
import { dialog, getDialogState, onDialogChange } from '#remixcn/ui/dialog.tsx'
import { sheet } from '#remixcn/ui/sheet.tsx'

export {
  getSidebarContext,
  onSidebarChange,
  onSidebarMobileChange,
  readSidebarCookie,
  sidebar,
  SidebarChangeEvent,
  sidebarCookieMaxAge,
  sidebarCookieName,
  sidebarMenuButtonSizes,
  sidebarMenuButtonVariantNames,
  SidebarMobileChangeEvent,
} from '#remixcn/lib/sidebar-mixins.tsx'
export type {
  SidebarChangeReason,
  SidebarChangeRequest,
  SidebarCollapsible,
  SidebarContext,
  SidebarContextProps,
  SidebarMenuActionOptions,
  SidebarMenuButtonOptions,
  SidebarMenuButtonSize,
  SidebarMenuButtonVariant,
  SidebarMenuSubButtonOptions,
  SidebarSide,
  SidebarState,
  SidebarTooltipContextProps,
} from '#remixcn/lib/sidebar-mixins.tsx'

// Sidebar is a component because it renders several elements and picks them
// by the viewport: a gap and a fixed column on a wide screen, and a Sheet, a
// modal native <dialog>, below the 48rem breakpoint. Everything else is an
// element you render with a role of `sidebar`, whose state and styles live in
// sidebar-mixins.tsx:
//
//   <sidebar.Context>
//     <div mix={sidebar.wrapper()}>
//       <Sidebar>
//         <div mix={sidebar.content()}>…</div>
//       </Sidebar>
//       <main mix={sidebar.inset()}>
//         <button mix={[button({ variant: 'ghost', size: 'icon-sm' }), sidebar.trigger()]} />
//       </main>
//     </div>
//   </sidebar.Context>
//
// The server renders the wide layout. Until the sidebar runs, and without
// scripting, its links stay reachable: a narrow screen shows the parts above
// the page, and a sidebar collapsed off canvas shows expanded, at once
// without scripting and after two seconds when the script still hasn't run.

export type SidebarVariant = 'sidebar' | 'floating' | 'inset'

const space = (steps: number) => `calc(var(--spacing) * ${steps})`
const narrow = `@media (width < ${MOBILE_BREAKPOINT})` as const
// Where a collapsed state applies: a wide screen with scripting. Without
// scripting nothing could expand the sidebar again, so it stays expanded.
const collapsing = `@media (width >= ${MOBILE_BREAKPOINT}) and (scripting: enabled)` as const
const narrowScripted = `@media (width < ${MOBILE_BREAKPOINT}) and (scripting: enabled)` as const

// Movement takes the normal duration, linear as in shadcn, and none for reduced motion. A state the Context
// restores from its cookie applies at once, without moving from the server's.
const slide = (...properties: string[]): Styles => ({
  transitionProperty: properties.join(', '),
  transitionDuration: 'var(--duration-normal)',
  transitionTimingFunction: 'linear',
  ':where([data-slot="sidebar-wrapper"][data-restoring]) &': { transitionDuration: '0s' },
})

export interface SidebarProps extends Omit<Props<'div'>, 'id'> {
  /** The edge the sidebar sits on (defaults to `'left'`). Physical, as for Sheet, so `'right'` stays right in right-to-left text. */
  side?: SidebarSide
  /** A column along the edge, a floating panel, or a column beside an inset page (defaults to `'sidebar'`). */
  variant?: SidebarVariant
  /** How it collapses on a wide screen: off the screen, to icons, or not at all (defaults to `'offcanvas'`). */
  collapsible?: SidebarCollapsible
}

function isElement(node: unknown): node is RemixElement {
  return typeof node === 'object' && node !== null && '$rmx' in node
}

/** Splits the direct children, through fragments, into the rails and everything else. */
function splitRails(children: RemixNode): [RemixNode[], RemixNode[]] {
  let rails: RemixNode[] = []
  let rest: RemixNode[] = []
  let visit = (node: RemixNode) => {
    if (Array.isArray(node)) node.forEach(visit)
    else if (isElement(node) && node.type === Fragment) visit(node.props.children as RemixNode)
    else if (isElement(node) && hasSidebarRail(node.props.mix)) rails.push(node)
    else rest.push(node)
  }
  visit(children)
  return [rails, rest]
}

// The wide layout: the sidebar sits beside the page, with its gap in the
// flow. Its order follows its side, so a right sidebar sits on the right
// wherever it comes in the markup and whichever way the text runs.
const rootRule = css({
  '@keyframes remixcn-sidebar-show': {
    to: { position: 'static', visibility: 'visible', height: 'auto', overflow: 'visible' },
  },
  display: 'block',
  flexShrink: 0,
  color: 'var(--sidebar-foreground)',
  '&[data-side="left"]:dir(ltr), &[data-side="right"]:dir(rtl)': { order: -1 },
  '&[data-side="right"]:dir(ltr), &[data-side="left"]:dir(rtl)': { order: 1 },
  [narrow]: { order: -1 },
  // Until it runs, the narrow layout's sheet doesn't exist yet: the parts wait out of sight, and show above the page after two seconds.
  [narrowScripted]: {
    '&[data-pending]': {
      position: 'absolute',
      visibility: 'hidden',
      height: 0,
      overflow: 'hidden',
      animation: 'remixcn-sidebar-show 0s 2s forwards',
    },
  },
})

const gapRule = css(
  mergeStyles(slide('width'), {
    '@keyframes remixcn-sidebar-gap-show': { to: { width: 'var(--sidebar-width)' } },
    position: 'relative',
    width: 'var(--sidebar-width)',
    [narrow]: { display: 'none' },
    [collapsing]: {
      ':where([data-collapsible="offcanvas"]) > &': { width: 0 },
      ':where([data-collapsible="offcanvas"][data-pending]) > &': {
        animation: 'remixcn-sidebar-gap-show 0s 2s forwards',
      },
      ':where([data-collapsible="icon"]) > &': { width: 'var(--sidebar-width-icon)' },
      ':where([data-collapsible="icon"]:is([data-variant="floating"], [data-variant="inset"])) > &': {
        width: `calc(var(--sidebar-width-icon) + ${space(4)})`,
      },
    },
  }),
)

const containerRule = css(
  mergeStyles(slide('translate', 'width'), {
    '@keyframes remixcn-sidebar-container-show': { to: { translate: 'none' } },
    position: 'fixed',
    insetBlock: 0,
    zIndex: 10,
    display: 'flex',
    boxSizing: 'border-box',
    width: 'var(--sidebar-width)',
    height: '100svh',
    '&[data-side="left"]': { left: 0 },
    '&[data-side="right"]': { right: 0 },
    ':where([data-variant="floating"], [data-variant="inset"]) > &': { padding: space(2) },
    ':where([data-variant="sidebar"]) > &[data-side="left"]': { borderRight: '1px solid var(--sidebar-border)' },
    ':where([data-variant="sidebar"]) > &[data-side="right"]': { borderLeft: '1px solid var(--sidebar-border)' },
    [collapsing]: {
      ':where([data-collapsible="offcanvas"]) > &[data-side="left"]': { translate: '-100%' },
      ':where([data-collapsible="offcanvas"]) > &[data-side="right"]': { translate: '100%' },
      ':where([data-collapsible="offcanvas"][data-pending]) > &': {
        animation: 'remixcn-sidebar-container-show 0s 2s forwards',
      },
      ':where([data-collapsible="icon"]) > &': { width: 'var(--sidebar-width-icon)' },
      ':where([data-collapsible="icon"]:is([data-variant="floating"], [data-variant="inset"])) > &': {
        width: `calc(var(--sidebar-width-icon) + ${space(4)} + 2px)`,
      },
    },
    // In the page's flow above the content, before the narrow layout runs or without scripting.
    [narrow]: {
      position: 'static',
      width: 'auto',
      height: 'auto',
      translate: 'none',
      '&[data-side]': { borderInline: 0, borderBottom: '1px solid var(--sidebar-border)' },
    },
  }),
)

const innerRule = css(
  mergeStyles(slide('visibility'), {
    '@keyframes remixcn-sidebar-inner-show': { to: { visibility: 'visible' } },
    display: 'flex',
    flexDirection: 'column',
    width: '100%',
    height: '100%',
    minWidth: 0,
    backgroundColor: 'var(--sidebar)',
    // shadcn's ring-1 is a border here, so forced colors keeps the edge.
    ':where([data-variant="floating"]) > * > &': {
      border: '1px solid var(--sidebar-border)',
      borderRadius: 'var(--radius-lg)',
      boxShadow: 'var(--shadow-sm)',
    },
    // Off the screen, it hides once it slid out, so Tab and screen readers skip it.
    [collapsing]: {
      ':where([data-collapsible="offcanvas"]) > * > &': { visibility: 'hidden' },
      ':where([data-collapsible="offcanvas"][data-pending]) > * > &': {
        animation: 'remixcn-sidebar-inner-show 0s 2s forwards',
      },
    },
  }),
)

const staticRule = css({
  display: 'flex',
  flexDirection: 'column',
  width: 'var(--sidebar-width, 16rem)',
  maxWidth: '100%',
  height: '100%',
  backgroundColor: 'var(--sidebar)',
  color: 'var(--sidebar-foreground)',
})

// The sheet of the narrow layout: the sidebar's colors at the narrow width, with no close button.
// Its parts scroll inside it, so it doesn't clip the rail, whose outer half lies past its edge.
const sheetRule = css({
  overflow: 'visible',
  width: 'var(--sidebar-width-mobile, 18rem)',
  maxWidth: '100%',
  padding: 0,
  gap: 0,
  backgroundColor: 'var(--sidebar)',
  color: 'var(--sidebar-foreground)',
})
const sheetInnerRule = css({
  display: 'flex',
  flexDirection: 'column',
  width: '100%',
  height: '100%',
  overflowY: 'auto',
  overscrollBehavior: 'contain',
})

/** Whether a click on this link navigates the current tab: the main button, no modifier keys, no other target, no download. */
function navigatesHere(event: MouseEvent, link: HTMLAnchorElement) {
  return (
    event.button === 0 &&
    !event.metaKey &&
    !event.ctrlKey &&
    !event.shiftKey &&
    !event.altKey &&
    !link.hasAttribute('download') &&
    (link.target === '' || link.target === '_self')
  )
}
const hiddenRule = css(visuallyHidden)

/** Tells the Context the id of the sheet's dialog, so the trigger points at it. */
function SheetId(handle: Handle) {
  return () => {
    let state = getSidebarInternals(handle, 'Sidebar')
    let id = getDialogState(handle, 'Sidebar').ids.popup
    if (state.controls !== id) handle.queueTask(() => state.adoptSheetId(id))
    return null
  }
}

/**
 * The sidebar. On a wide screen, a column along one edge that expands and
 * collapses; on a narrow one, the same parts in a Sheet. Put elements with
 * `sidebar.header()`, `sidebar.content()`, `sidebar.footer()` and
 * `sidebar.rail()` inside.
 */
export function Sidebar(handle: Handle<SidebarProps>) {
  return () => {
    let state = getSidebarInternals(handle, 'Sidebar')
    let { side = 'left', variant = 'sidebar', collapsible = 'offcanvas', mix, children, ...props } = handle.props
    let placed = (element: RemixNode) => (
      <SidebarPlacementContext side={side} collapsible={collapsible}>
        {element}
      </SidebarPlacementContext>
    )

    if (collapsible === 'none') {
      return placed(
        <div data-slot="sidebar" {...props} mix={[staticRule, mix]}>
          {children}
        </div>,
      )
    }

    let [rails, parts] = splitRails(children)

    if (state.isMobile) {
      // Your props and mixins reach the sheet as they reach the wide column, but its role stays the dialog's.
      let { role: _role, ...sheetProps } = props
      return placed(
        <dialog.Context open={state.openMobile}>
          <dialog.Portal>
            <dialog
              {...(sheetProps as Props<'dialog'>)}
              data-sidebar="sidebar"
              data-slot="sidebar"
              data-mobile="true"
              mix={[
                sheet.content({ side, finalFocus: () => state.returnTarget() }),
                sheetRule,
                mix as Props<'dialog'>['mix'],
                onDialogChange((event) => {
                  if (event.target !== event.currentTarget) return
                  if (!state.setOpenMobile(event.open, { reason: event.reason, event: event.cause })) {
                    event.preventDefault()
                  }
                }),
                // A link that navigates in place, as Remix's runtime does, would leave the sheet over the new page.
                on('click', (event) => {
                  let link = event.target instanceof Element ? event.target.closest('a[href]') : null
                  if (event.defaultPrevented || !(link instanceof HTMLAnchorElement) || !navigatesHere(event, link))
                    return
                  state.setOpenMobile(false, { reason: 'link-press', event })
                }),
              ]}
            >
              <div mix={[sheet.header(), hiddenRule]}>
                <h2 mix={dialog.title()}>Sidebar</h2>
                <p mix={dialog.description()}>Displays the mobile sidebar.</p>
              </div>
              <SheetId />
              <div
                data-slot="sidebar-inner"
                data-sidebar="sidebar"
                mix={[sheetInnerRule, registerPart(state.regions, true)]}
              >
                {parts}
              </div>
              {rails}
            </dialog>
          </dialog.Portal>
        </dialog.Context>,
      )
    }

    let collapsed = state.state === 'collapsed'
    let hidden = state.running && collapsed && collapsible === 'offcanvas'

    return placed(
      <div
        data-slot="sidebar"
        data-state={state.state}
        data-collapsible={collapsed ? collapsible : ''}
        data-variant={variant}
        data-side={side}
        data-pending={state.running ? undefined : ''}
        mix={rootRule}
      >
        <div data-slot="sidebar-gap" mix={gapRule} />
        <div data-slot="sidebar-container" data-side={side} id={state.sidebarId} {...props} mix={[containerRule, mix]}>
          <div
            data-slot="sidebar-inner"
            data-sidebar="sidebar"
            inert={hidden ? true : undefined}
            mix={[innerRule, registerPart(state.regions, true)]}
          >
            {parts}
          </div>
          {rails}
        </div>
      </div>,
    )
  }
}
