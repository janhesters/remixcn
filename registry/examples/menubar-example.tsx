// RemixCN Menubar examples: https://remixcn.com/
// Copyright (c) 2026 Jan Hesters. MIT License.
// Adapted from shadcn/ui (MIT, Copyright (c) 2023 shadcn).
// License texts: https://github.com/janhesters/remixcn/blob/main/THIRD_PARTY_NOTICES.md
import { clientEntry, css, on } from 'remix/component'
import type { Handle } from 'remix/component'

import { Icon } from '#remixcn/lib/icons.tsx'
import type { IconProps } from '#remixcn/lib/icons.tsx'

import { menu, menubar, onMenuCheckedChange, onMenuOpenChange, onMenuValueChange } from '#remixcn/ui/menubar.tsx'

// Each example is a client entry, so its menus run in the browser. Until
// then, and without JavaScript, a button opens its menu natively.

const space = (steps: number) => `calc(var(--spacing) * ${steps})`
const rowStyles = css({ display: 'flex', flexWrap: 'wrap', alignItems: 'center', gap: space(2) })
const width = (rem: number) => css({ width: `${rem}rem` })
const hintStyles = css({
  margin: 0,
  color: 'var(--muted-foreground)',
  fontSize: 'var(--text-sm)',
  lineHeight: 'var(--text-sm--line-height)',
})

// The reference's bar is 18rem wide.
const barWidth = css({ width: '18rem', maxWidth: '100%' })

function FileIcon(handle: Handle<IconProps>) {
  return () => (
    <Icon {...handle.props}>
      <path d="M14 2.5H6a2 2 0 0 0-2 2v15a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8.5Z" />
      <path d="M14 2.5v6h6" />
    </Icon>
  )
}

function FolderIcon(handle: Handle<IconProps>) {
  return () => (
    <Icon {...handle.props}>
      <path d="M3 6.5a2 2 0 0 1 2-2h4l2 2.5h8a2 2 0 0 1 2 2v9a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2Z" />
    </Icon>
  )
}

function SaveIcon(handle: Handle<IconProps>) {
  return () => (
    <Icon {...handle.props}>
      <path d="M5 3.5h11.5l4 4V19a1.5 1.5 0 0 1-1.5 1.5H5A1.5 1.5 0 0 1 3.5 19V5A1.5 1.5 0 0 1 5 3.5Z" />
      <path d="M7.5 3.5V8h8V3.5M7.5 20.5V14h9v6.5" />
    </Icon>
  )
}

function SettingsIcon(handle: Handle<IconProps>) {
  return () => (
    <Icon {...handle.props}>
      <circle cx="12" cy="12" r="3" />
      <path d="M12 2.5v3M12 18.5v3M2.5 12h3M18.5 12h3M5.3 5.3l2.1 2.1M16.6 16.6l2.1 2.1M5.3 18.7l2.1-2.1M16.6 7.4l2.1-2.1" />
    </Icon>
  )
}

function HelpCircleIcon(handle: Handle<IconProps>) {
  return () => (
    <Icon {...handle.props}>
      <circle cx="12" cy="12" r="9.5" />
      <path d="M9.3 9a2.8 2.8 0 0 1 5.4 1c0 2-2.7 2.5-2.7 4M12 17.5h.01" />
    </Icon>
  )
}

function TrashIcon(handle: Handle<IconProps>) {
  return () => (
    <Icon {...handle.props}>
      <path d="M4 6.5h16M9.5 6.5V4h5v2.5M6 6.5l1 14h10l1-14M10 10.5v6M14 10.5v6" />
    </Icon>
  )
}

/** The reference's demo: File, Edit, View and Profiles menus, with shortcuts, submenus, checkbox and radio items. */
export const MenubarDemo = clientEntry(import.meta.url, function MenubarDemo() {
  return () => (
    <menubar.Context>
      <div mix={[menubar.root(), barWidth]}>
        <menu.Context>
          <button mix={menubar.trigger()}>File</button>
          <div mix={menu.content()}>
            <div mix={menu.group()}>
              <button mix={menu.item()}>
                New Tab <span mix={menu.shortcut()}>⌘T</span>
              </button>
              <button mix={menu.item()}>
                New Window <span mix={menu.shortcut()}>⌘N</span>
              </button>
              <button disabled mix={menu.item()}>
                New Incognito Window
              </button>
            </div>
            <hr mix={menu.separator()} />
            <div mix={menu.group()}>
              <menu.Context>
                <button mix={menu.subTrigger()}>Share</button>
                <div mix={menu.content()}>
                  <div mix={menu.group()}>
                    <button mix={menu.item()}>Email link</button>
                    <button mix={menu.item()}>Messages</button>
                    <button mix={menu.item()}>Notes</button>
                  </div>
                </div>
              </menu.Context>
            </div>
            <hr mix={menu.separator()} />
            <div mix={menu.group()}>
              <button mix={menu.item()}>
                Print... <span mix={menu.shortcut()}>⌘P</span>
              </button>
            </div>
          </div>
        </menu.Context>
        <menu.Context>
          <button mix={menubar.trigger()}>Edit</button>
          <div mix={menu.content()}>
            <div mix={menu.group()}>
              <button mix={menu.item()}>
                Undo <span mix={menu.shortcut()}>⌘Z</span>
              </button>
              <button mix={menu.item()}>
                Redo <span mix={menu.shortcut()}>⇧⌘Z</span>
              </button>
            </div>
            <hr mix={menu.separator()} />
            <div mix={menu.group()}>
              <menu.Context>
                <button mix={menu.subTrigger()}>Find</button>
                <div mix={menu.content()}>
                  <div mix={menu.group()}>
                    <button mix={menu.item()}>Search the web</button>
                  </div>
                  <hr mix={menu.separator()} />
                  <div mix={menu.group()}>
                    <button mix={menu.item()}>Find...</button>
                    <button mix={menu.item()}>Find Next</button>
                    <button mix={menu.item()}>Find Previous</button>
                  </div>
                </div>
              </menu.Context>
            </div>
            <hr mix={menu.separator()} />
            <div mix={menu.group()}>
              <button mix={menu.item()}>Cut</button>
              <button mix={menu.item()}>Copy</button>
              <button mix={menu.item()}>Paste</button>
            </div>
          </div>
        </menu.Context>
        <menu.Context>
          <button mix={menubar.trigger()}>View</button>
          <div mix={[menu.content(), width(11)]}>
            <div mix={menu.group()}>
              <button mix={menu.checkboxItem()}>Bookmarks Bar</button>
              <button mix={menu.checkboxItem({ defaultChecked: true })}>Full URLs</button>
            </div>
            <hr mix={menu.separator()} />
            <div mix={menu.group()}>
              <button mix={menu.item({ inset: true })}>
                Reload <span mix={menu.shortcut()}>⌘R</span>
              </button>
              <button disabled mix={menu.item({ inset: true })}>
                Force Reload <span mix={menu.shortcut()}>⇧⌘R</span>
              </button>
            </div>
            <hr mix={menu.separator()} />
            <div mix={menu.group()}>
              <button mix={menu.item({ inset: true })}>Toggle Fullscreen</button>
            </div>
            <hr mix={menu.separator()} />
            <div mix={menu.group()}>
              <button mix={menu.item({ inset: true })}>Hide Sidebar</button>
            </div>
          </div>
        </menu.Context>
        <menu.Context>
          <button mix={menubar.trigger()}>Profiles</button>
          <div mix={menu.content()}>
            <menu.RadioContext defaultValue="benoit">
              <div mix={menu.radioGroup()}>
                <button mix={menu.radioItem({ value: 'andy' })}>Andy</button>
                <button mix={menu.radioItem({ value: 'benoit' })}>Benoit</button>
                <button mix={menu.radioItem({ value: 'luis' })}>Luis</button>
              </div>
            </menu.RadioContext>
            <hr mix={menu.separator()} />
            <div mix={menu.group()}>
              <button mix={menu.item({ inset: true })}>Edit...</button>
            </div>
            <hr mix={menu.separator()} />
            <div mix={menu.group()}>
              <button mix={menu.item({ inset: true })}>Add Profile...</button>
            </div>
          </div>
        </menu.Context>
      </div>
    </menubar.Context>
  )
})

/** Checkbox items, and inset items that line up with their text. */
export const MenubarCheckbox = clientEntry(import.meta.url, function MenubarCheckbox() {
  return () => (
    <menubar.Context>
      <div mix={[menubar.root(), barWidth]}>
        <menu.Context>
          <button mix={menubar.trigger()}>View</button>
          <div mix={[menu.content(), width(16)]}>
            <button mix={menu.checkboxItem()}>Always Show Bookmarks Bar</button>
            <button mix={menu.checkboxItem({ defaultChecked: true })}>Always Show Full URLs</button>
            <hr mix={menu.separator()} />
            <button mix={menu.item({ inset: true })}>
              Reload <span mix={menu.shortcut()}>⌘R</span>
            </button>
            <button disabled mix={menu.item({ inset: true })}>
              Force Reload <span mix={menu.shortcut()}>⇧⌘R</span>
            </button>
          </div>
        </menu.Context>
        <menu.Context>
          <button mix={menubar.trigger()}>Format</button>
          <div mix={menu.content()}>
            <button mix={menu.checkboxItem({ defaultChecked: true })}>Strikethrough</button>
            <button mix={menu.checkboxItem()}>Code</button>
            <button mix={menu.checkboxItem()}>Superscript</button>
          </div>
        </menu.Context>
      </div>
    </menubar.Context>
  )
})

/** Radio groups, one choice each. */
export const MenubarRadio = clientEntry(import.meta.url, function MenubarRadio(handle: Handle) {
  let user = 'benoit'
  let theme = 'system'

  return () => (
    <menubar.Context>
      <div mix={[menubar.root(), barWidth]}>
        <menu.Context>
          <button mix={menubar.trigger()}>Profiles</button>
          <div mix={menu.content()}>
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
                <button mix={menu.radioItem({ value: 'andy' })}>Andy</button>
                <button mix={menu.radioItem({ value: 'benoit' })}>Benoit</button>
                <button mix={menu.radioItem({ value: 'luis' })}>Luis</button>
              </div>
            </menu.RadioContext>
            <hr mix={menu.separator()} />
            <button mix={menu.item({ inset: true })}>Edit...</button>
            <button mix={menu.item({ inset: true })}>Add Profile...</button>
          </div>
        </menu.Context>
        <menu.Context>
          <button mix={menubar.trigger()}>Theme</button>
          <div mix={menu.content()}>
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
        </menu.Context>
      </div>
    </menubar.Context>
  )
})

/** Submenus open beside their item, on hover, a click or Arrow Right. */
export const MenubarSubmenu = clientEntry(import.meta.url, function MenubarSubmenu() {
  return () => (
    <menubar.Context>
      <div mix={[menubar.root(), barWidth]}>
        <menu.Context>
          <button mix={menubar.trigger()}>File</button>
          <div mix={menu.content()}>
            <menu.Context>
              <button mix={menu.subTrigger()}>Share</button>
              <div mix={menu.content()}>
                <button mix={menu.item()}>Email link</button>
                <button mix={menu.item()}>Messages</button>
                <button mix={menu.item()}>Notes</button>
              </div>
            </menu.Context>
            <hr mix={menu.separator()} />
            <button mix={menu.item()}>
              Print... <span mix={menu.shortcut()}>⌘P</span>
            </button>
          </div>
        </menu.Context>
        <menu.Context>
          <button mix={menubar.trigger()}>Edit</button>
          <div mix={menu.content()}>
            <button mix={menu.item()}>
              Undo <span mix={menu.shortcut()}>⌘Z</span>
            </button>
            <button mix={menu.item()}>
              Redo <span mix={menu.shortcut()}>⇧⌘Z</span>
            </button>
            <hr mix={menu.separator()} />
            <menu.Context>
              <button mix={menu.subTrigger()}>Find</button>
              <div mix={menu.content()}>
                <button mix={menu.item()}>Find...</button>
                <button mix={menu.item()}>Find Next</button>
                <button mix={menu.item()}>Find Previous</button>
              </div>
            </menu.Context>
            <hr mix={menu.separator()} />
            <button mix={menu.item()}>Cut</button>
            <button mix={menu.item()}>Copy</button>
            <button mix={menu.item()}>Paste</button>
          </div>
        </menu.Context>
      </div>
    </menubar.Context>
  )
})

/** An icon at the start of each item, and a destructive item. */
export const MenubarWithIcons = clientEntry(import.meta.url, function MenubarWithIcons() {
  return () => (
    <menubar.Context>
      <div mix={[menubar.root(), barWidth]}>
        <menu.Context>
          <button mix={menubar.trigger()}>File</button>
          <div mix={menu.content()}>
            <button mix={menu.item()}>
              <FileIcon />
              New File <span mix={menu.shortcut()}>⌘N</span>
            </button>
            <button mix={menu.item()}>
              <FolderIcon />
              Open Folder
            </button>
            <hr mix={menu.separator()} />
            <button mix={menu.item()}>
              <SaveIcon />
              Save <span mix={menu.shortcut()}>⌘S</span>
            </button>
          </div>
        </menu.Context>
        <menu.Context>
          <button mix={menubar.trigger()}>More</button>
          <div mix={menu.content()}>
            <div mix={menu.group()}>
              <button mix={menu.item()}>
                <SettingsIcon />
                Settings
              </button>
              <button mix={menu.item()}>
                <HelpCircleIcon />
                Help
              </button>
              <hr mix={menu.separator()} />
              <button mix={menu.item({ variant: 'destructive' })}>
                <TrashIcon />
                Delete
              </button>
            </div>
          </div>
        </menu.Context>
      </div>
    </menubar.Context>
  )
})

/** Right-to-left text: the buttons run from the right, the arrows swap, and menus line up with their button's right edge, its start. */
export const MenubarRtl = clientEntry(
  import.meta.url,
  function MenubarRtl(handle: Handle<{ language?: 'ar' | 'he' | 'en' }>) {
    let translations = {
      ar: {
        file: 'ملف',
        newTab: 'علامة تبويب جديدة',
        newWindow: 'نافذة جديدة',
        newIncognitoWindow: 'نافذة التصفح المتخفي الجديدة',
        share: 'مشاركة',
        emailLink: 'رابط البريد الإلكتروني',
        messages: 'الرسائل',
        notes: 'الملاحظات',
        print: 'طباعة...',
        edit: 'تعديل',
        undo: 'تراجع',
        redo: 'إعادة',
        find: 'بحث',
        searchTheWeb: 'البحث على الويب',
        findItem: 'بحث...',
        findNext: 'البحث التالي',
        findPrevious: 'البحث السابق',
        cut: 'قص',
        copy: 'نسخ',
        paste: 'لصق',
        view: 'عرض',
        bookmarksBar: 'شريط الإشارات المرجعية',
        fullUrls: 'عناوين URL الكاملة',
        reload: 'إعادة تحميل',
        forceReload: 'إعادة تحميل قسري',
        toggleFullscreen: 'تبديل وضع ملء الشاشة',
        hideSidebar: 'إخفاء الشريط الجانبي',
        profiles: 'الملفات الشخصية',
        editProfile: 'تعديل...',
        addProfile: 'إضافة ملف شخصي...',
      },
      he: {
        file: 'קובץ',
        newTab: 'כרטיסייה חדשה',
        newWindow: 'חלון חדש',
        newIncognitoWindow: 'חלון גלישה בסתר חדש',
        share: 'שתף',
        emailLink: 'קישור אימייל',
        messages: 'הודעות',
        notes: 'הערות',
        print: 'הדפס...',
        edit: 'ערוך',
        undo: 'בטל',
        redo: 'בצע שוב',
        find: 'מצא',
        searchTheWeb: 'חפש באינטרנט',
        findItem: 'מצא...',
        findNext: 'מצא הבא',
        findPrevious: 'מצא הקודם',
        cut: 'גזור',
        copy: 'העתק',
        paste: 'הדבק',
        view: 'תצוגה',
        bookmarksBar: 'סרגל סימניות',
        fullUrls: 'כתובות URL מלאות',
        reload: 'רענן',
        forceReload: 'רענן בכוח',
        toggleFullscreen: 'החלף מסך מלא',
        hideSidebar: 'הסתר סרגל צד',
        profiles: 'פרופילים',
        editProfile: 'ערוך...',
        addProfile: 'הוסף פרופיל...',
      },
      en: {
        file: 'File',
        newTab: 'New Tab',
        newWindow: 'New Window',
        newIncognitoWindow: 'New Incognito Window',
        share: 'Share',
        emailLink: 'Email link',
        messages: 'Messages',
        notes: 'Notes',
        print: 'Print...',
        edit: 'Edit',
        undo: 'Undo',
        redo: 'Redo',
        find: 'Find',
        searchTheWeb: 'Search the web',
        findItem: 'Find...',
        findNext: 'Find Next',
        findPrevious: 'Find Previous',
        cut: 'Cut',
        copy: 'Copy',
        paste: 'Paste',
        view: 'View',
        bookmarksBar: 'Bookmarks Bar',
        fullUrls: 'Full URLs',
        reload: 'Reload',
        forceReload: 'Force Reload',
        toggleFullscreen: 'Toggle Fullscreen',
        hideSidebar: 'Hide Sidebar',
        profiles: 'Profiles',
        editProfile: 'Edit...',
        addProfile: 'Add Profile...',
      },
    }

    return () => {
      let { language = 'ar' } = handle.props
      let text = translations[language]

      return (
        <div dir={language === 'en' ? 'ltr' : 'rtl'} lang={language}>
          <menubar.Context>
            <div mix={[menubar.root(), barWidth]}>
              <menu.Context>
                <button mix={menubar.trigger()}>{text.file}</button>
                <div mix={menu.content()}>
                  <div mix={menu.group()}>
                    <button mix={menu.item()}>
                      {text.newTab} <span mix={menu.shortcut()}>⌘T</span>
                    </button>
                    <button mix={menu.item()}>
                      {text.newWindow} <span mix={menu.shortcut()}>⌘N</span>
                    </button>
                    <button disabled mix={menu.item()}>
                      {text.newIncognitoWindow}
                    </button>
                  </div>
                  <hr mix={menu.separator()} />
                  <div mix={menu.group()}>
                    <menu.Context>
                      <button mix={menu.subTrigger()}>{text.share}</button>
                      <div mix={menu.content()}>
                        <div mix={menu.group()}>
                          <button mix={menu.item()}>{text.emailLink}</button>
                          <button mix={menu.item()}>{text.messages}</button>
                          <button mix={menu.item()}>{text.notes}</button>
                        </div>
                      </div>
                    </menu.Context>
                  </div>
                  <hr mix={menu.separator()} />
                  <div mix={menu.group()}>
                    <button mix={menu.item()}>
                      {text.print} <span mix={menu.shortcut()}>⌘P</span>
                    </button>
                  </div>
                </div>
              </menu.Context>
              <menu.Context>
                <button mix={menubar.trigger()}>{text.edit}</button>
                <div mix={menu.content()}>
                  <div mix={menu.group()}>
                    <button mix={menu.item()}>
                      {text.undo} <span mix={menu.shortcut()}>⌘Z</span>
                    </button>
                    <button mix={menu.item()}>
                      {text.redo} <span mix={menu.shortcut()}>⇧⌘Z</span>
                    </button>
                  </div>
                  <hr mix={menu.separator()} />
                  <div mix={menu.group()}>
                    <menu.Context>
                      <button mix={menu.subTrigger()}>{text.find}</button>
                      <div mix={menu.content()}>
                        <div mix={menu.group()}>
                          <button mix={menu.item()}>{text.searchTheWeb}</button>
                        </div>
                        <hr mix={menu.separator()} />
                        <div mix={menu.group()}>
                          <button mix={menu.item()}>{text.findItem}</button>
                          <button mix={menu.item()}>{text.findNext}</button>
                          <button mix={menu.item()}>{text.findPrevious}</button>
                        </div>
                      </div>
                    </menu.Context>
                  </div>
                  <hr mix={menu.separator()} />
                  <div mix={menu.group()}>
                    <button mix={menu.item()}>{text.cut}</button>
                    <button mix={menu.item()}>{text.copy}</button>
                    <button mix={menu.item()}>{text.paste}</button>
                  </div>
                </div>
              </menu.Context>
              <menu.Context>
                <button mix={menubar.trigger()}>{text.view}</button>
                <div mix={[menu.content(), width(11)]}>
                  <div mix={menu.group()}>
                    <button mix={menu.checkboxItem()}>{text.bookmarksBar}</button>
                    <button mix={menu.checkboxItem({ defaultChecked: true })}>{text.fullUrls}</button>
                  </div>
                  <hr mix={menu.separator()} />
                  <div mix={menu.group()}>
                    <button mix={menu.item({ inset: true })}>
                      {text.reload} <span mix={menu.shortcut()}>⌘R</span>
                    </button>
                    <button disabled mix={menu.item({ inset: true })}>
                      {text.forceReload} <span mix={menu.shortcut()}>⇧⌘R</span>
                    </button>
                  </div>
                  <hr mix={menu.separator()} />
                  <div mix={menu.group()}>
                    <button mix={menu.item({ inset: true })}>{text.toggleFullscreen}</button>
                  </div>
                  <hr mix={menu.separator()} />
                  <div mix={menu.group()}>
                    <button mix={menu.item({ inset: true })}>{text.hideSidebar}</button>
                  </div>
                </div>
              </menu.Context>
              <menu.Context>
                <button mix={menubar.trigger()}>{text.profiles}</button>
                <div mix={menu.content()}>
                  <menu.RadioContext defaultValue="benoit">
                    <div mix={menu.radioGroup()}>
                      <button mix={menu.radioItem({ value: 'andy' })}>Andy</button>
                      <button mix={menu.radioItem({ value: 'benoit' })}>Benoit</button>
                      <button mix={menu.radioItem({ value: 'luis' })}>Luis</button>
                    </div>
                  </menu.RadioContext>
                  <hr mix={menu.separator()} />
                  <div mix={menu.group()}>
                    <button mix={menu.item({ inset: true })}>{text.editProfile}</button>
                  </div>
                  <hr mix={menu.separator()} />
                  <div mix={menu.group()}>
                    <button mix={menu.item({ inset: true })}>{text.addProfile}</button>
                  </div>
                </div>
              </menu.Context>
            </div>
          </menubar.Context>
        </div>
      )
    }
  },
)

/** File, Edit and View menus, with shortcuts, a submenu, checkbox and radio items. */
export const MenubarBasic = clientEntry(import.meta.url, function MenubarBasic(handle: Handle) {
  let currency = 'eur'
  let last = 'nothing yet'
  let ran = (name: string) =>
    on<HTMLElement>('click', () => {
      last = name
      void handle.update()
    })

  return () => (
    <div>
      <menubar.Context>
        <div mix={menubar.root()}>
          <menu.Context>
            <button mix={menubar.trigger()}>File</button>
            <div mix={[menu.content(), width(14)]}>
              <button mix={[menu.item(), ran('New invoice')]}>
                New invoice <span mix={menu.shortcut()}>⌘N</span>
              </button>
              <button mix={[menu.item(), ran('New customer')]}>
                New customer <span mix={menu.shortcut()}>⇧⌘N</span>
              </button>
              <button disabled mix={menu.item()}>
                New credit note
              </button>
              <hr mix={menu.separator()} />
              <menu.Context>
                <button mix={menu.subTrigger()}>Export</button>
                <div mix={menu.content()}>
                  <button mix={[menu.item(), ran('Export as PDF')]}>PDF</button>
                  <button mix={[menu.item(), ran('Export as CSV')]}>CSV</button>
                </div>
              </menu.Context>
              <hr mix={menu.separator()} />
              <button mix={[menu.item(), ran('Print')]}>
                Print… <span mix={menu.shortcut()}>⌘P</span>
              </button>
            </div>
          </menu.Context>
          <menu.Context>
            <button mix={menubar.trigger()}>Edit</button>
            <div mix={menu.content()}>
              <button mix={[menu.item(), ran('Undo')]}>
                Undo <span mix={menu.shortcut()}>⌘Z</span>
              </button>
              <button mix={[menu.item(), ran('Redo')]}>
                Redo <span mix={menu.shortcut()}>⇧⌘Z</span>
              </button>
              <hr mix={menu.separator()} />
              <button mix={[menu.item(), ran('Cut')]}>Cut</button>
              <button mix={[menu.item(), ran('Copy')]}>Copy</button>
              <button mix={[menu.item(), ran('Paste')]}>Paste</button>
            </div>
          </menu.Context>
          <menu.Context>
            <button mix={menubar.trigger()}>View</button>
            <div mix={[menu.content(), width(13)]}>
              <div mix={menu.group()}>
                <div mix={menu.label()}>Columns</div>
                <button mix={menu.checkboxItem({ defaultChecked: true })}>Due date</button>
                <button mix={menu.checkboxItem()}>Tax</button>
              </div>
              <hr mix={menu.separator()} />
              <div mix={menu.group()}>
                <div mix={menu.label()}>Currency</div>
                <menu.RadioContext value={currency}>
                  <div
                    mix={[
                      menu.radioGroup(),
                      onMenuValueChange((event) => {
                        currency = event.value
                        void handle.update()
                      }),
                    ]}
                  >
                    <button mix={menu.radioItem({ value: 'eur' })}>Euro</button>
                    <button mix={menu.radioItem({ value: 'chf' })}>Swiss franc</button>
                    <button mix={menu.radioItem({ value: 'usd' })}>US dollar</button>
                  </div>
                </menu.RadioContext>
              </div>
            </div>
          </menu.Context>
          <menu.Context disabled>
            <button mix={menubar.trigger()}>Share</button>
            <div mix={menu.content()}>
              <button mix={menu.item()}>Email</button>
            </div>
          </menu.Context>
        </div>
      </menubar.Context>
      <p mix={hintStyles} role="status">
        Last chosen: {last}. Currency: {currency.toUpperCase()}.
      </p>
    </div>
  )
})

const sides = ['inline-start', 'left', 'top', 'bottom', 'right', 'inline-end'] as const

/** Every side of the button a menu can open on. */
export const MenubarSides = clientEntry(import.meta.url, function MenubarSides() {
  return () => (
    <div mix={rowStyles}>
      {sides.map((side) => (
        <menubar.Context key={side}>
          <div mix={menubar.root()}>
            <menu.Context>
              <button mix={menubar.trigger()}>{side.replace('-', ' ')}</button>
              <div mix={menu.content({ side })}>
                <button mix={menu.item()}>New invoice</button>
                <button mix={menu.item()}>New customer</button>
              </div>
            </menu.Context>
          </div>
        </menubar.Context>
      ))}
    </div>
  )
})

/** A vertical menubar opens its menus beside it, with Arrow Right, or Arrow Left in right-to-left text. */
export const MenubarVertical = clientEntry(import.meta.url, function MenubarVertical() {
  return () => (
    <menubar.Context orientation="vertical">
      <div aria-label="Workspace" mix={menubar.root()}>
        <menu.Context>
          <button mix={menubar.trigger()}>Invoices</button>
          <div mix={menu.content()}>
            <button mix={menu.item()}>Drafts</button>
            <button mix={menu.item()}>Sent</button>
          </div>
        </menu.Context>
        <menu.Context>
          <button mix={menubar.trigger()}>Customers</button>
          <div mix={menu.content()}>
            <button mix={menu.item()}>All customers</button>
            <button mix={menu.item()}>New customer</button>
          </div>
        </menu.Context>
      </div>
    </menubar.Context>
  )
})

/**
 * Menus whose open state the app holds, one boolean each, updated from
 * `onMenuOpenChange()`. A pinned Invoices menu cancels its close for another
 * menu, so Invoices stays the only open menu, and Reports hears
 * `'sibling-close-refused'` and resets its state.
 */
export const MenubarControlled = clientEntry(import.meta.url, function MenubarControlled(handle: Handle) {
  let invoicesOpen = false
  let reportsOpen = false
  let pinned = false
  let note = ''
  let set = (change: () => void) => {
    change()
    void handle.update()
  }

  return () => (
    <div>
      <menubar.Context>
        <div mix={menubar.root()}>
          <menu.Context open={invoicesOpen}>
            <button mix={menubar.trigger()}>Invoices</button>
            <div
              mix={[
                menu.content(),
                onMenuOpenChange((event) => {
                  if (!event.open && pinned && event.reason === 'sibling-open') return event.preventDefault()
                  set(() => (invoicesOpen = event.open))
                }),
              ]}
            >
              <button mix={menu.item()}>Drafts</button>
              <button mix={menu.item()}>Sent</button>
              <hr mix={menu.separator()} />
              <button
                mix={[
                  menu.checkboxItem({ checked: pinned }),
                  onMenuCheckedChange((event) => set(() => (pinned = event.checked))),
                ]}
              >
                Keep open
              </button>
            </div>
          </menu.Context>
          <menu.Context open={reportsOpen}>
            <button mix={menubar.trigger()}>Reports</button>
            <div
              mix={[
                menu.content(),
                onMenuOpenChange((event) =>
                  set(() => {
                    reportsOpen = event.open
                    note =
                      event.reason === 'sibling-close-refused' ? ' Reports stayed closed: Invoices is kept open.' : ''
                  }),
                ),
              ]}
            >
              <button mix={menu.item()}>Revenue</button>
              <button mix={menu.item()}>Tax</button>
            </div>
          </menu.Context>
        </div>
      </menubar.Context>
      <p mix={hintStyles} role="status">
        Open menu: {invoicesOpen ? 'Invoices' : reportsOpen ? 'Reports' : 'none'}.{note}
      </p>
    </div>
  )
})
