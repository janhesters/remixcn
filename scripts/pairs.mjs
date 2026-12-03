// Batch #251's example map: every example of shadcn's Base UI pages for Dialog, Drawer, Sheet and Sidebar, in its order,
// with RemixCN's counterpart, then RemixCN's extras. PHASE=before maps the deployed site's examples.
const sh = 'https://ui.shadcn.com/'
const phase = process.env.PHASE ?? 'after'
const after = phase === 'after'
const shAt = (path, index) => ({ url: `${sh}docs/components/base/${path}`, index })
const shFrame = (view) => ({ url: `${sh}view/base-nova/${view}`, frame: true })
const rx = (base, path, name) => ({ url: `${base}docs/components/${path}/`, name })

export function pairs(base) {
  const r = (path, name) => rx(base, path, name)
  return [
    { component: 'dialog', example: 'lead', shadcn: shAt('dialog', 0), remixcn: r('dialog', 'DialogWithForm') },
    { component: 'dialog', example: 'custom close button', shadcn: shAt('dialog', 1), remixcn: r('dialog', 'DialogCustomCloseButton') },
    { component: 'dialog', example: 'no close button', shadcn: shAt('dialog', 2), remixcn: r('dialog', 'DialogNoCloseButton') },
    { component: 'dialog', example: 'sticky footer', shadcn: shAt('dialog', 3), remixcn: r('dialog', 'DialogWithStickyFooter') },
    { component: 'dialog', example: 'scrollable content', shadcn: shAt('dialog', 4), remixcn: r('dialog', 'DialogScrollableContent') },
    { component: 'dialog', example: 'rtl', shadcn: shAt('dialog', 5), remixcn: after ? r('dialog', 'DialogRtl') : null, rtl: true },
    { component: 'dialog', example: 'with choices (RemixCN extra)', shadcn: null, remixcn: r('dialog', 'DialogWithChoices') },
    { component: 'dialog', example: 'non modal (RemixCN extra)', shadcn: null, remixcn: r('dialog', 'DialogNonModal') },
    { component: 'dialog', example: 'controlled (RemixCN extra)', shadcn: null, remixcn: r('dialog', 'DialogControlled') },
    { component: 'drawer', example: 'lead', shadcn: shAt('drawer', 0), remixcn: r('drawer', 'DrawerDemo') },
    { component: 'drawer', example: 'position', shadcn: shAt('drawer', 1), remixcn: r('drawer', 'DrawerSides') },
    { component: 'drawer', example: 'swipe handle', shadcn: shAt('drawer', 2), remixcn: r('drawer', 'DrawerWithSwipeHandle') },
    { component: 'drawer', example: 'nested', shadcn: shAt('drawer', 3), remixcn: r('drawer', 'DrawerNested') },
    { component: 'drawer', example: 'non modal', shadcn: shAt('drawer', 4), remixcn: r('drawer', 'DrawerNonModal') },
    { component: 'drawer', example: 'snap points', shadcn: shAt('drawer', 5), remixcn: r('drawer', 'DrawerSnapPoints') },
    { component: 'drawer', example: 'responsive', shadcn: shAt('drawer', 6), remixcn: r('drawer', 'DrawerResponsive') },
    { component: 'drawer', example: 'scrollable content (RemixCN extra)', shadcn: null, remixcn: r('drawer', 'DrawerScrollableContent') },
    { component: 'drawer', example: 'custom size (RemixCN extra)', shadcn: null, remixcn: r('drawer', 'DrawerCustomSize') },
    { component: 'drawer', example: 'with form (RemixCN extra)', shadcn: null, remixcn: r('drawer', 'DrawerWithForm') },
    { component: 'drawer', example: 'controlled (RemixCN extra)', shadcn: null, remixcn: r('drawer', 'DrawerControlled') },
    { component: 'sheet', example: 'lead', shadcn: shAt('sheet', 0), remixcn: r('sheet', 'SheetWithForm') },
    { component: 'sheet', example: 'side', shadcn: shAt('sheet', 1), remixcn: r('sheet', 'SheetSides') },
    { component: 'sheet', example: 'no close button', shadcn: shAt('sheet', 2), remixcn: r('sheet', 'SheetNoCloseButton') },
    { component: 'sheet', example: 'rtl', shadcn: shAt('sheet', 3), remixcn: after ? r('sheet', 'SheetRtl') : null, rtl: true },
    { component: 'sheet', example: 'long content (RemixCN extra)', shadcn: null, remixcn: r('sheet', 'SheetLongContent') },
    { component: 'sidebar', example: 'lead', shadcn: shFrame('sidebar-demo'), remixcn: r('sidebar', after ? 'SidebarDemo' : 'SidebarDocs'), sidebar: true },
    ...(after ? [{ component: 'sidebar', example: 'docs (RemixCN extra)', shadcn: null, remixcn: r('sidebar', 'SidebarDocs'), sidebar: true }] : []),
    { component: 'sidebar', example: 'icons (RemixCN extra)', shadcn: null, remixcn: r('sidebar', 'SidebarIcons'), sidebar: true },
    { component: 'sidebar', example: 'floating right (RemixCN extra)', shadcn: null, remixcn: r('sidebar', 'SidebarFloatingRight'), sidebar: true },
    { component: 'sidebar', example: 'inset layout (RemixCN extra)', shadcn: null, remixcn: r('sidebar', 'SidebarInsetLayout'), sidebar: true },
    { component: 'sidebar', example: 'controlled (RemixCN extra)', shadcn: null, remixcn: r('sidebar', 'SidebarControlled'), sidebar: true },
    { component: 'sidebar', example: 'settings (RemixCN extra)', shadcn: null, remixcn: r('sidebar', 'SidebarSettings'), sidebar: true },
  ].filter((pair) => !process.env.ONLY || process.env.ONLY.split(',').includes(pair.component))
}

export const slug = (s) => s.replace(/\(.*?\)/g, '').trim().replace(/[^a-z0-9]+/gi, '-').toLowerCase().replace(/-+$/, '')
