// RemixCN Context Menu examples: https://remixcn.com/
// Copyright (c) 2026 Jan Hesters. MIT License.
// Adapted from shadcn/ui (MIT, Copyright (c) 2023 shadcn).
// License texts: https://github.com/janhesters/remixcn/blob/main/THIRD_PARTY_NOTICES.md
import { clientEntry, css, on } from 'remix/component'
import type { Handle } from 'remix/component'

import { CopyIcon, EllipsisIcon, Icon } from '#remixcn/lib/icons.tsx'
import type { IconProps } from '#remixcn/lib/icons.tsx'
import { visuallyHidden } from '#remixcn/lib/styles.ts'
import { button } from '#remixcn/ui/button.tsx'
import { menu, onMenuValueChange } from '#remixcn/ui/context-menu.tsx'

// Each example is a client entry, so its menu runs in the browser. Without
// JavaScript, a right click shows the browser's own menu, and On rows' menu
// buttons open the same menus natively.

const space = (steps: number) => `calc(var(--spacing) * ${steps})`
const areaStyles = css({
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'center',
  minHeight: space(32),
  padding: space(4),
  border: '1px dashed var(--border)',
  borderRadius: 'var(--radius-lg)',
  color: 'var(--muted-foreground)',
  fontSize: 'var(--text-sm)',
  lineHeight: 'var(--text-sm--line-height)',
  textAlign: 'center',
  '@media (forced-colors: active)': { borderColor: 'CanvasText' },
})
const width = (rem: number) => css({ width: `${rem}rem` })
const hint = 'Right-click here, press Shift+F10, or touch and hold'

// The reference's area: a dashed 16:9 box up to 20rem wide. It's focusable,
// so Shift+F10 and the Context Menu key open the menu from the keyboard too.
const referenceAreaStyles = css({
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'center',
  aspectRatio: '16 / 9',
  width: '20rem',
  maxWidth: '100%',
  border: '1px dashed var(--border)',
  borderRadius: 'var(--radius-xl)',
  fontSize: 'var(--text-sm)',
  lineHeight: 'var(--text-sm--line-height)',
  textAlign: 'center',
  '@media (forced-colors: active)': { borderColor: 'CanvasText' },
})
const sidesGridStyles = css({
  display: 'grid',
  gridTemplateColumns: 'repeat(2, minmax(0, 1fr))',
  gap: space(4),
  width: '24rem',
  maxWidth: '100%',
})
const rtlStyles = css({ display: 'flex', justifyContent: 'center', width: '100%' })
// A coarse pointer, such as a finger, reads "Long press"; every other device, the mouse's words.
const fineHintStyles = css({ '@media (pointer: coarse)': { display: 'none' } })
const coarseHintStyles = css({ display: 'none', '@media (pointer: coarse)': { display: 'inline' } })

/** What opens the menu, in the words for the device's pointer. */
function AreaHint(handle: Handle<{ fine?: string; coarse?: string }>) {
  return () => (
    <>
      <span mix={fineHintStyles}>{handle.props.fine ?? 'Right click here'}</span>
      <span mix={coarseHintStyles}>{handle.props.coarse ?? 'Long press here'}</span>
    </>
  )
}

/** The reference's More Tools submenu, with a destructive Delete at its end. */
function MoreTools(handle: Handle<{ narrow?: boolean }>) {
  return () => (
    <menu.Context>
      <button mix={menu.subTrigger()}>More Tools</button>
      <div mix={[menu.content(), handle.props.narrow === false ? undefined : width(11)]}>
        <div mix={menu.group()}>
          <button mix={menu.item()}>Save Page...</button>
          <button mix={menu.item()}>Create Shortcut...</button>
          <button mix={menu.item()}>Name Window...</button>
        </div>
        <hr mix={menu.separator()} />
        <div mix={menu.group()}>
          <button mix={menu.item()}>Developer Tools</button>
        </div>
        <hr mix={menu.separator()} />
        <div mix={menu.group()}>
          <button mix={menu.item({ variant: 'destructive' })}>Delete</button>
        </div>
      </div>
    </menu.Context>
  )
}

export function ShareIcon(handle: Handle<IconProps>) {
  return () => (
    <Icon {...handle.props}>
      <circle cx="18" cy="5" r="2.5" />
      <circle cx="6" cy="12" r="2.5" />
      <circle cx="18" cy="19" r="2.5" />
      <path d="m8.2 10.8 7.6-4.4M8.2 13.2l7.6 4.4" />
    </Icon>
  )
}

export function ArrowLeftIcon(handle: Handle<IconProps>) {
  return () => (
    <Icon {...handle.props}>
      <path d="M19 12H5m6-6-6 6 6 6" />
    </Icon>
  )
}

export function ArrowRightIcon(handle: Handle<IconProps>) {
  return () => (
    <Icon {...handle.props}>
      <path d="M5 12h14m-6-6 6 6-6 6" />
    </Icon>
  )
}

export function RotateIcon(handle: Handle<IconProps>) {
  return () => (
    <Icon {...handle.props}>
      <path d="M20 12a8 8 0 1 1-2.3-5.6L20 8.5M20 4v4.5h-4.5" />
    </Icon>
  )
}

export function PencilIcon(handle: Handle<IconProps>) {
  return () => (
    <Icon {...handle.props}>
      <path d="M15 5.5 18.5 9M4 20l1-4.5L16.5 4a1.4 1.4 0 0 1 2 0l1.5 1.5a1.4 1.4 0 0 1 0 2L8.5 19Z" />
    </Icon>
  )
}

export function ScissorsIcon(handle: Handle<IconProps>) {
  return () => (
    <Icon {...handle.props}>
      <circle cx="6" cy="6" r="2.5" />
      <circle cx="6" cy="18" r="2.5" />
      <path d="M8 7.5 20 17M8 16.5 20 7" />
    </Icon>
  )
}

export function ClipboardIcon(handle: Handle<IconProps>) {
  return () => (
    <Icon {...handle.props}>
      <rect x="5" y="4.5" width="14" height="16" rx="2" />
      <path d="M9 4.5V3h6v1.5" />
    </Icon>
  )
}

export function TrashIcon(handle: Handle<IconProps>) {
  return () => (
    <Icon {...handle.props}>
      <path d="M4 6.5h16M9.5 6.5V4h5v2.5M6 6.5l1 14h10l1-14M10 10.5v6M14 10.5v6" />
    </Icon>
  )
}

/**
 * The reference's demo: shortcuts, a disabled item, a submenu with a
 * destructive item, checkbox items and a labeled radio group.
 */
export const ContextMenuDemo = clientEntry(import.meta.url, function ContextMenuDemo() {
  return () => (
    <menu.Context>
      <div tabIndex={0} mix={[menu.contextTrigger(), referenceAreaStyles]}>
        <AreaHint />
      </div>
      <div mix={[menu.content(), width(12)]}>
        <div mix={menu.group()}>
          <button mix={menu.item()}>
            Back
            <span mix={menu.shortcut()}>⌘[</span>
          </button>
          <button disabled mix={menu.item()}>
            Forward
            <span mix={menu.shortcut()}>⌘]</span>
          </button>
          <button mix={menu.item()}>
            Reload
            <span mix={menu.shortcut()}>⌘R</span>
          </button>
          <MoreTools />
        </div>
        <hr mix={menu.separator()} />
        <div mix={menu.group()}>
          <button mix={menu.checkboxItem({ defaultChecked: true })}>Show Bookmarks</button>
          <button mix={menu.checkboxItem()}>Show Full URLs</button>
        </div>
        <hr mix={menu.separator()} />
        <div mix={menu.group()}>
          <menu.RadioContext defaultValue="pedro">
            <div mix={menu.radioGroup()}>
              <div mix={menu.label()}>People</div>
              <button mix={menu.radioItem({ value: 'pedro' })}>Pedro Duarte</button>
              <button mix={menu.radioItem({ value: 'colm' })}>Colm Tuite</button>
            </div>
          </menu.RadioContext>
        </div>
      </div>
    </menu.Context>
  )
})

/** A right click, Shift+F10 or a held touch inside the area opens the menu at that spot. */
export const ContextMenuBasic = clientEntry(import.meta.url, function ContextMenuBasic() {
  return () => (
    <menu.Context>
      <div tabIndex={0} mix={[menu.contextTrigger(), referenceAreaStyles]}>
        <AreaHint />
      </div>
      <div mix={menu.content()}>
        <div mix={menu.group()}>
          <button mix={menu.item()}>Back</button>
          <button disabled mix={menu.item()}>
            Forward
          </button>
          <button mix={menu.item()}>Reload</button>
        </div>
      </div>
    </menu.Context>
  )
})

/** A submenu opens beside its item, on hover, a click or Arrow Right. */
export const ContextMenuSubmenu = clientEntry(import.meta.url, function ContextMenuSubmenu() {
  return () => (
    <menu.Context>
      <div tabIndex={0} mix={[menu.contextTrigger(), referenceAreaStyles]}>
        <AreaHint />
      </div>
      <div mix={menu.content()}>
        <div mix={menu.group()}>
          <button mix={menu.item()}>
            Copy
            <span mix={menu.shortcut()}>⌘C</span>
          </button>
          <button mix={menu.item()}>
            Cut
            <span mix={menu.shortcut()}>⌘X</span>
          </button>
        </div>
        <MoreTools narrow={false} />
      </div>
    </menu.Context>
  )
})

/** Keyboard shortcuts at the end of each item. They only show the keys: the app binds them. */
export const ContextMenuShortcuts = clientEntry(import.meta.url, function ContextMenuShortcuts() {
  return () => (
    <menu.Context>
      <div tabIndex={0} mix={[menu.contextTrigger(), referenceAreaStyles]}>
        <AreaHint />
      </div>
      <div mix={menu.content()}>
        <div mix={menu.group()}>
          <button mix={menu.item()}>
            Back
            <span mix={menu.shortcut()}>⌘[</span>
          </button>
          <button disabled mix={menu.item()}>
            Forward
            <span mix={menu.shortcut()}>⌘]</span>
          </button>
          <button mix={menu.item()}>
            Reload
            <span mix={menu.shortcut()}>⌘R</span>
          </button>
        </div>
        <hr mix={menu.separator()} />
        <div mix={menu.group()}>
          <button mix={menu.item()}>
            Save
            <span mix={menu.shortcut()}>⌘S</span>
          </button>
          <button mix={menu.item()}>
            Save As...
            <span mix={menu.shortcut()}>⇧⌘S</span>
          </button>
        </div>
      </div>
    </menu.Context>
  )
})

/** Labeled groups between separators. */
export const ContextMenuGroups = clientEntry(import.meta.url, function ContextMenuGroups() {
  return () => (
    <menu.Context>
      <div tabIndex={0} mix={[menu.contextTrigger(), referenceAreaStyles]}>
        <AreaHint />
      </div>
      <div mix={menu.content()}>
        <div mix={menu.group()}>
          <div mix={menu.label()}>File</div>
          <button mix={menu.item()}>
            New File
            <span mix={menu.shortcut()}>⌘N</span>
          </button>
          <button mix={menu.item()}>
            Open File
            <span mix={menu.shortcut()}>⌘O</span>
          </button>
          <button mix={menu.item()}>
            Save
            <span mix={menu.shortcut()}>⌘S</span>
          </button>
        </div>
        <hr mix={menu.separator()} />
        <div mix={menu.group()}>
          <div mix={menu.label()}>Edit</div>
          <button mix={menu.item()}>
            Undo
            <span mix={menu.shortcut()}>⌘Z</span>
          </button>
          <button mix={menu.item()}>
            Redo
            <span mix={menu.shortcut()}>⇧⌘Z</span>
          </button>
        </div>
        <hr mix={menu.separator()} />
        <div mix={menu.group()}>
          <button mix={menu.item()}>
            Cut
            <span mix={menu.shortcut()}>⌘X</span>
          </button>
          <button mix={menu.item()}>
            Copy
            <span mix={menu.shortcut()}>⌘C</span>
          </button>
          <button mix={menu.item()}>
            Paste
            <span mix={menu.shortcut()}>⌘V</span>
          </button>
        </div>
        <hr mix={menu.separator()} />
        <div mix={menu.group()}>
          <button mix={menu.item({ variant: 'destructive' })}>
            Delete
            <span mix={menu.shortcut()}>⌫</span>
          </button>
        </div>
      </div>
    </menu.Context>
  )
})

/** An icon at the start of each item. */
export const ContextMenuIcons = clientEntry(import.meta.url, function ContextMenuIcons() {
  return () => (
    <menu.Context>
      <div tabIndex={0} mix={[menu.contextTrigger(), referenceAreaStyles]}>
        <AreaHint />
      </div>
      <div mix={menu.content()}>
        <div mix={menu.group()}>
          <button mix={menu.item()}>
            <CopyIcon />
            Copy
          </button>
          <button mix={menu.item()}>
            <ScissorsIcon />
            Cut
          </button>
          <button mix={menu.item()}>
            <ClipboardIcon />
            Paste
          </button>
        </div>
        <hr mix={menu.separator()} />
        <div mix={menu.group()}>
          <button mix={menu.item({ variant: 'destructive' })}>
            <TrashIcon />
            Delete
          </button>
        </div>
      </div>
    </menu.Context>
  )
})

/** Options that turn on and off and keep the menu open. */
export const ContextMenuCheckboxes = clientEntry(import.meta.url, function ContextMenuCheckboxes() {
  return () => (
    <menu.Context>
      <div tabIndex={0} mix={[menu.contextTrigger(), referenceAreaStyles]}>
        <AreaHint />
      </div>
      <div mix={menu.content()}>
        <div mix={menu.group()}>
          <button mix={menu.checkboxItem({ defaultChecked: true })}>Show Bookmarks Bar</button>
          <button mix={menu.checkboxItem()}>Show Full URLs</button>
          <button mix={menu.checkboxItem({ defaultChecked: true })}>Show Developer Tools</button>
        </div>
      </div>
    </menu.Context>
  )
})

/** Two labeled radio groups, each with one choice. */
export const ContextMenuRadio = clientEntry(import.meta.url, function ContextMenuRadio(handle: Handle) {
  let user = 'pedro'
  let theme = 'light'

  return () => (
    <menu.Context>
      <div tabIndex={0} mix={[menu.contextTrigger(), referenceAreaStyles]}>
        <AreaHint />
      </div>
      <div mix={menu.content()}>
        <div mix={menu.group()}>
          <div mix={menu.label()}>People</div>
          <menu.RadioContext value={user}>
            <div
              mix={[
                menu.radioGroup(),
                onMenuValueChange((event) => {
                  user = event.value
                  void handle.update()
                }),
              ]}
            >
              <button mix={menu.radioItem({ value: 'pedro' })}>Pedro Duarte</button>
              <button mix={menu.radioItem({ value: 'colm' })}>Colm Tuite</button>
            </div>
          </menu.RadioContext>
        </div>
        <hr mix={menu.separator()} />
        <div mix={menu.group()}>
          <div mix={menu.label()}>Theme</div>
          <menu.RadioContext value={theme}>
            <div
              mix={[
                menu.radioGroup(),
                onMenuValueChange((event) => {
                  theme = event.value
                  void handle.update()
                }),
              ]}
            >
              <button mix={menu.radioItem({ value: 'light' })}>Light</button>
              <button mix={menu.radioItem({ value: 'dark' })}>Dark</button>
              <button mix={menu.radioItem({ value: 'system' })}>System</button>
            </div>
          </menu.RadioContext>
        </div>
      </div>
    </menu.Context>
  )
})

/** A destructive item, for an action that deletes or can't be undone. */
export const ContextMenuDestructive = clientEntry(import.meta.url, function ContextMenuDestructive() {
  return () => (
    <menu.Context>
      <div tabIndex={0} mix={[menu.contextTrigger(), referenceAreaStyles]}>
        <AreaHint />
      </div>
      <div mix={menu.content()}>
        <div mix={menu.group()}>
          <button mix={menu.item()}>
            <PencilIcon />
            Edit
          </button>
          <button mix={menu.item()}>
            <ShareIcon />
            Share
          </button>
        </div>
        <hr mix={menu.separator()} />
        <div mix={menu.group()}>
          <button mix={menu.item({ variant: 'destructive' })}>
            <TrashIcon />
            Delete
          </button>
        </div>
      </div>
    </menu.Context>
  )
})

const sides = ['top', 'right', 'bottom', 'left'] as const

/** The side of the pointer the menu opens on, when it fits. */
export const ContextMenuSides = clientEntry(import.meta.url, function ContextMenuSides() {
  return () => (
    <div mix={sidesGridStyles}>
      {sides.map((side) => (
        <menu.Context key={side}>
          <div tabIndex={0} mix={[menu.contextTrigger(), referenceAreaStyles]}>
            <AreaHint fine={`Right click (${side})`} coarse={`Long press (${side})`} />
          </div>
          <div mix={menu.content({ side })}>
            <div mix={menu.group()}>
              <button mix={menu.item()}>Back</button>
              <button mix={menu.item()}>Forward</button>
              <button mix={menu.item()}>Reload</button>
            </div>
          </div>
        </menu.Context>
      ))}
    </div>
  )
})

/** Right-to-left text: the submenus open to the left, and their arrows and the marks sit on the mirrored side. */
export const ContextMenuRtl = clientEntry(
  import.meta.url,
  function ContextMenuRtl(handle: Handle<{ language?: 'ar' | 'he' | 'en' }>) {
    let translations = {
      ar: {
        rightClick: 'انقر بزر الماوس الأيمن هنا',
        longPress: 'اضغط مطولاً هنا',
        navigation: 'التنقل',
        back: 'رجوع',
        forward: 'تقدم',
        reload: 'إعادة تحميل',
        moreTools: 'المزيد من الأدوات',
        savePage: 'حفظ الصفحة...',
        createShortcut: 'إنشاء اختصار...',
        nameWindow: 'تسمية النافذة...',
        developerTools: 'أدوات المطور',
        delete: 'حذف',
        showBookmarks: 'إظهار الإشارات المرجعية',
        showFullUrls: 'إظهار عناوين URL الكاملة',
        people: 'الأشخاص',
      },
      he: {
        rightClick: 'לחץ לחיצה ימנית כאן',
        longPress: 'לחץ לחיצה ארוכה כאן',
        navigation: 'ניווט',
        back: 'חזור',
        forward: 'קדימה',
        reload: 'רענן',
        moreTools: 'כלים נוספים',
        savePage: 'שמור עמוד...',
        createShortcut: 'צור קיצור דרך...',
        nameWindow: 'שם חלון...',
        developerTools: 'כלי מפתח',
        delete: 'מחק',
        showBookmarks: 'הצג סימניות',
        showFullUrls: 'הצג כתובות URL מלאות',
        people: 'אנשים',
      },
      en: {
        rightClick: 'Right click here',
        longPress: 'Long press here',
        navigation: 'Navigation',
        back: 'Back',
        forward: 'Forward',
        reload: 'Reload',
        moreTools: 'More Tools',
        savePage: 'Save Page...',
        createShortcut: 'Create Shortcut...',
        nameWindow: 'Name Window...',
        developerTools: 'Developer Tools',
        delete: 'Delete',
        showBookmarks: 'Show Bookmarks',
        showFullUrls: 'Show Full URLs',
        people: 'People',
      },
    }

    return () => {
      let { language = 'ar' } = handle.props
      let text = translations[language]

      return (
        <div dir={language === 'en' ? 'ltr' : 'rtl'} lang={language} mix={rtlStyles}>
          <menu.Context>
            <div tabIndex={0} mix={[menu.contextTrigger(), referenceAreaStyles]}>
              <AreaHint fine={text.rightClick} coarse={text.longPress} />
            </div>
            <div mix={[menu.content(), width(12)]}>
              <div mix={menu.group()}>
                <menu.Context>
                  <button mix={menu.subTrigger()}>{text.navigation}</button>
                  <div mix={[menu.content(), width(11)]}>
                    <div mix={menu.group()}>
                      <button mix={menu.item()}>
                        <ArrowLeftIcon />
                        {text.back}
                        <span mix={menu.shortcut()}>⌘[</span>
                      </button>
                      <button disabled mix={menu.item()}>
                        <ArrowRightIcon />
                        {text.forward}
                        <span mix={menu.shortcut()}>⌘]</span>
                      </button>
                      <button mix={menu.item()}>
                        <RotateIcon />
                        {text.reload}
                        <span mix={menu.shortcut()}>⌘R</span>
                      </button>
                    </div>
                  </div>
                </menu.Context>
                <menu.Context>
                  <button mix={menu.subTrigger()}>{text.moreTools}</button>
                  <div mix={[menu.content(), width(11)]}>
                    <div mix={menu.group()}>
                      <button mix={menu.item()}>{text.savePage}</button>
                      <button mix={menu.item()}>{text.createShortcut}</button>
                      <button mix={menu.item()}>{text.nameWindow}</button>
                    </div>
                    <hr mix={menu.separator()} />
                    <div mix={menu.group()}>
                      <button mix={menu.item()}>{text.developerTools}</button>
                    </div>
                    <hr mix={menu.separator()} />
                    <div mix={menu.group()}>
                      <button mix={menu.item({ variant: 'destructive' })}>{text.delete}</button>
                    </div>
                  </div>
                </menu.Context>
              </div>
              <hr mix={menu.separator()} />
              <div mix={menu.group()}>
                <button mix={menu.checkboxItem({ defaultChecked: true })}>{text.showBookmarks}</button>
                <button mix={menu.checkboxItem()}>{text.showFullUrls}</button>
              </div>
              <hr mix={menu.separator()} />
              <div mix={menu.group()}>
                <menu.RadioContext defaultValue="pedro">
                  <div mix={menu.radioGroup()}>
                    <div mix={menu.label()}>{text.people}</div>
                    <button mix={menu.radioItem({ value: 'pedro' })}>Pedro Duarte</button>
                    <button mix={menu.radioItem({ value: 'colm' })}>Colm Tuite</button>
                  </div>
                </menu.RadioContext>
              </div>
            </div>
          </menu.Context>
        </div>
      )
    }
  },
)

/** Icons, shortcuts and a destructive item. */
export const ContextMenuWithIcons = clientEntry(import.meta.url, function ContextMenuWithIcons() {
  return () => (
    <menu.Context>
      <div tabIndex={0} mix={[menu.contextTrigger(), areaStyles]}>
        {hint}
      </div>
      <div mix={[menu.content(), width(12)]}>
        <button mix={menu.item()}>
          <ScissorsIcon />
          Cut
          <span mix={menu.shortcut()}>⌘X</span>
        </button>
        <button mix={menu.item()}>
          <CopyIcon />
          Copy
          <span mix={menu.shortcut()}>⌘C</span>
        </button>
        <button mix={menu.item()}>
          <ClipboardIcon />
          Paste
          <span mix={menu.shortcut()}>⌘V</span>
        </button>
        <hr mix={menu.separator()} />
        <button mix={menu.item({ variant: 'destructive' })}>
          <TrashIcon />
          Delete
          <span mix={menu.shortcut()}>⌫</span>
        </button>
      </div>
    </menu.Context>
  )
})

/** Groups with labels, a submenu, checkbox items and radio items. */
export const ContextMenuWithGroups = clientEntry(import.meta.url, function ContextMenuWithGroups(handle: Handle) {
  let sort = 'date'

  return () => (
    <menu.Context>
      <div tabIndex={0} mix={[menu.contextTrigger(), areaStyles]}>
        {hint}
      </div>
      <div mix={[menu.content(), width(13)]}>
        <div mix={menu.group()}>
          <div mix={menu.label()}>Invoice</div>
          <button mix={menu.item()}>
            <PencilIcon />
            Edit
          </button>
          <menu.Context>
            <button mix={menu.subTrigger({ inset: true })}>Move to</button>
            <div mix={menu.content()}>
              <button mix={menu.item()}>Drafts</button>
              <button mix={menu.item()}>Sent</button>
              <button mix={menu.item()}>Archive</button>
            </div>
          </menu.Context>
        </div>
        <hr mix={menu.separator()} />
        <div mix={menu.group()}>
          <div mix={menu.label({ inset: true })}>Show</div>
          <button mix={menu.checkboxItem({ inset: true, defaultChecked: true })}>Paid invoices</button>
          <button mix={menu.checkboxItem({ inset: true })}>Void invoices</button>
        </div>
        <hr mix={menu.separator()} />
        <div mix={menu.group()}>
          <div mix={menu.label({ inset: true })}>Sort by</div>
          <menu.RadioContext value={sort}>
            <div
              mix={[
                menu.radioGroup(),
                onMenuValueChange((event) => {
                  sort = event.value
                  void handle.update()
                }),
              ]}
            >
              <button mix={menu.radioItem({ inset: true, value: 'date' })}>Date</button>
              <button mix={menu.radioItem({ inset: true, value: 'amount' })}>Amount</button>
              <button mix={menu.radioItem({ inset: true, value: 'customer' })}>Customer</button>
            </div>
          </menu.RadioContext>
        </div>
      </div>
    </menu.Context>
  )
})

const tableStyles = css({
  width: '100%',
  borderCollapse: 'collapse',
  fontSize: 'var(--text-sm)',
  lineHeight: 'var(--text-sm--line-height)',
  '& th, & td': { paddingBlock: space(2), paddingInline: space(3), textAlign: 'start' },
  '& th': { color: 'var(--muted-foreground)', fontWeight: 500 },
  '& tbody tr': { borderBlockStart: '1px solid var(--border)' },
  '& tbody tr[data-popup-open]': { backgroundColor: 'var(--muted)' },
  '& tbody tr:focus-visible': { outlineOffset: '-2px' },
})

// Positioned, so the visually hidden column heading scrolls with the table rather than widening the page.
const scrollStyles = css({ position: 'relative', maxWidth: '100%', overflowX: 'auto' })
const visuallyHiddenStyles = css(visuallyHidden)

const invoices = [
  { number: 'INV-2041', customer: 'Lindqvist & Partner', amount: '€1,240.00' },
  { number: 'INV-2042', customer: 'Nordhafen Logistik', amount: '€380.50' },
]

/**
 * menu.contextTrigger() makes any element the area, such as each row of a
 * table, and a menu.trigger() button in the row opens the same menu.
 */
export const ContextMenuOnRows = clientEntry(import.meta.url, function ContextMenuOnRows(handle: Handle) {
  let last = 'nothing yet'

  return () => (
    <div>
      {/* A table needs its columns side by side, so on a narrow screen it scrolls in its own box. */}
      <div mix={scrollStyles}>
        <table mix={tableStyles}>
          <thead>
            <tr>
              <th scope="col">Invoice</th>
              <th scope="col">Customer</th>
              <th scope="col">Amount</th>
              <th scope="col">
                <span mix={visuallyHiddenStyles}>Actions</span>
              </th>
            </tr>
          </thead>
          <tbody>
            {invoices.map((invoice) => (
              <menu.Context key={invoice.number}>
                <tr tabIndex={0} mix={menu.contextTrigger()}>
                  <td>{invoice.number}</td>
                  <td>{invoice.customer}</td>
                  <td>{invoice.amount}</td>
                  <td>
                    {/* The same menu behind a visible button, for touch, assistive technology and no JavaScript. */}
                    <button
                      aria-label={`Actions for ${invoice.number}`}
                      mix={[button({ variant: 'ghost', size: 'icon-sm' }), menu.trigger()]}
                    >
                      <EllipsisIcon />
                    </button>
                    {/* A table row holds only cells, so the menu sits in one. */}
                    <div mix={menu.content()}>
                      {['Open', 'Send reminder', 'Mark as paid'].map((action) => (
                        <button
                          key={action}
                          mix={[
                            menu.item(),
                            on('click', () => {
                              last = `${action}: ${invoice.number}`
                              void handle.update()
                            }),
                          ]}
                        >
                          {action}
                        </button>
                      ))}
                    </div>
                  </td>
                </tr>
              </menu.Context>
            ))}
          </tbody>
        </table>
      </div>
      <p role="status">Last chosen: {last}</p>
    </div>
  )
})
