// RemixCN Button Group examples: https://remixcn.com/
// Copyright (c) 2026 Jan Hesters. MIT License.
// Adapted from shadcn/ui (MIT, Copyright (c) 2023 shadcn).
// Icon paths from Lucide 0.474.0 (ISC, Copyright (c) Lucide Contributors 2022).
// License texts: https://github.com/janhesters/remixcn/blob/main/THIRD_PARTY_NOTICES.md
import { clientEntry, css, on } from 'remix/component'
import type { Handle } from 'remix/component'

import {
  CheckIcon,
  ChevronDownIcon,
  ClockIcon,
  CopyIcon,
  EllipsisIcon,
  Icon,
  MinusIcon,
  SearchIcon,
  TriangleAlertIcon,
} from '#remixcn/lib/icons.tsx'
import type { IconProps } from '#remixcn/lib/icons.tsx'
import {
  buttonGroupItem,
  disabledState,
  invalidState,
  mergeStyles,
  mirrorInRtl,
  transition,
  visuallyHidden,
} from '#remixcn/lib/styles.ts'
import { button } from '#remixcn/ui/button.tsx'
import type { ButtonSize } from '#remixcn/ui/button.tsx'
import { buttonGroup } from '#remixcn/ui/button-group.tsx'
import { menu } from '#remixcn/ui/dropdown-menu.tsx'
import { field } from '#remixcn/ui/field.tsx'
import { input } from '#remixcn/ui/input.tsx'
import { inputGroup } from '#remixcn/ui/input-group.tsx'
import { popover } from '#remixcn/ui/popover.tsx'
import { select } from '#remixcn/ui/select.tsx'
import { textarea } from '#remixcn/ui/textarea.tsx'
import { tooltip } from '#remixcn/ui/tooltip.tsx'

const space = (steps: number) => `calc(var(--spacing) * ${steps})`
const stackStyles = css({
  display: 'grid',
  gridTemplateColumns: 'minmax(0, 1fr)',
  justifyItems: 'start',
  gap: space(4),
})
const rowStyles = css({ display: 'flex', flexWrap: 'wrap', alignItems: 'flex-start', gap: space(6) })
const labelStyles = css({ fontSize: 'var(--text-sm)', lineHeight: 'var(--text-sm--line-height)', fontWeight: 500 })

// A native input that joins the group: it merges buttonGroupItem into its own css().
const inputStyles = css(
  mergeStyles(
    {
      height: space(9),
      minWidth: 0,
      paddingInline: space(2.5),
      border: '1px solid var(--input)',
      borderRadius: 'var(--radius-md)',
      backgroundColor: 'transparent',
      boxShadow: 'var(--shadow-xs)',
      fontSize: 'var(--text-sm)',
      '&::placeholder': { color: 'var(--muted-foreground)', opacity: 1 },
    },
    transition('border-color'),
    invalidState,
    disabledState,
    buttonGroupItem,
  ),
)
const onwardStyles = css({ '& svg': mirrorInRtl })

function ArrowLeftIcon(handle: Handle<IconProps>) {
  return () => (
    <Icon {...handle.props}>
      <path d="m12 19-7-7 7-7" />
      <path d="M19 12H5" />
    </Icon>
  )
}

function ArrowRightIcon(handle: Handle<IconProps>) {
  return () => (
    <Icon {...handle.props}>
      <path d="M5 12h14" />
      <path d="m12 5 7 7-7 7" />
    </Icon>
  )
}

function PlusIcon(handle: Handle<IconProps>) {
  return () => (
    <Icon {...handle.props}>
      <path d="M5 12h14" />
      <path d="M12 5v14" />
    </Icon>
  )
}

function ShareIcon(handle: Handle<IconProps>) {
  return () => (
    <Icon {...handle.props}>
      <path d="M4 12v8a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-8" />
      <polyline points="16 6 12 2 8 6" />
      <line x1="12" x2="12" y1="2" y2="15" />
    </Icon>
  )
}

function TrashIcon(handle: Handle<IconProps>) {
  return () => (
    <Icon {...handle.props}>
      <path d="M3 6h18" />
      <path d="M19 6v14c0 1-1 2-2 2H7c-1 0-2-1-2-2V6" />
      <path d="M8 6V4c0-1 1-2 2-2h4c1 0 2 1 2 2v2" />
    </Icon>
  )
}

function HeartIcon(handle: Handle<IconProps>) {
  return () => (
    <Icon {...handle.props}>
      <path d="M19 14c1.49-1.46 3-3.21 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.76 0-3 .5-4.5 2-1.5-1.5-2.74-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4.05 3 5.5l7 7Z" />
    </Icon>
  )
}

function AudioLinesIcon(handle: Handle<IconProps>) {
  return () => (
    <Icon {...handle.props}>
      <path d="M2 10v3" />
      <path d="M6 6v11" />
      <path d="M10 3v18" />
      <path d="M14 8v7" />
      <path d="M18 5v13" />
      <path d="M22 10v3" />
    </Icon>
  )
}

function MailCheckIcon(handle: Handle<IconProps>) {
  return () => (
    <Icon {...handle.props}>
      <path d="M22 13V6a2 2 0 0 0-2-2H4a2 2 0 0 0-2 2v12c0 1.1.9 2 2 2h8" />
      <path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7" />
      <path d="m16 19 2 2 4-4" />
    </Icon>
  )
}

function ArchiveIcon(handle: Handle<IconProps>) {
  return () => (
    <Icon {...handle.props}>
      <rect width="20" height="5" x="2" y="3" rx="1" />
      <path d="M4 8v11a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8" />
      <path d="M10 12h4" />
    </Icon>
  )
}

function CalendarPlusIcon(handle: Handle<IconProps>) {
  return () => (
    <Icon {...handle.props}>
      <path d="M8 2v4" />
      <path d="M16 2v4" />
      <path d="M21 13V6a2 2 0 0 0-2-2H5a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h8" />
      <path d="M3 10h18" />
      <path d="M16 19h6" />
      <path d="M19 16v6" />
    </Icon>
  )
}

function ListFilterIcon(handle: Handle<IconProps>) {
  return () => (
    <Icon {...handle.props}>
      <path d="M3 6h18" />
      <path d="M7 12h10" />
      <path d="M10 18h4" />
    </Icon>
  )
}

function TagIcon(handle: Handle<IconProps>) {
  return () => (
    <Icon {...handle.props}>
      <path d="M12.586 2.586A2 2 0 0 0 11.172 2H4a2 2 0 0 0-2 2v7.172a2 2 0 0 0 .586 1.414l8.704 8.704a2.426 2.426 0 0 0 3.42 0l6.58-6.58a2.426 2.426 0 0 0 0-3.42z" />
      <circle cx="7.5" cy="7.5" r=".5" fill="currentColor" />
    </Icon>
  )
}

function Trash2Icon(handle: Handle<IconProps>) {
  return () => (
    <Icon {...handle.props}>
      <path d="M3 6h18" />
      <path d="M19 6v14c0 1-1 2-2 2H7c-1 0-2-1-2-2V6" />
      <path d="M8 6V4c0-1 1-2 2-2h4c1 0 2 1 2 2v2" />
      <line x1="10" x2="10" y1="11" y2="17" />
      <line x1="14" x2="14" y1="11" y2="17" />
    </Icon>
  )
}

function VolumeOffIcon(handle: Handle<IconProps>) {
  return () => (
    <Icon {...handle.props}>
      <path d="M16 9a5 5 0 0 1 .95 2.293" />
      <path d="M19.364 5.636a9 9 0 0 1 1.889 9.96" />
      <path d="m2 2 20 20" />
      <path d="m7 7-.587.587A1.4 1.4 0 0 1 5.416 8H3a1 1 0 0 0-1 1v6a1 1 0 0 0 1 1h2.416a1.4 1.4 0 0 1 .997.413l3.383 3.384A.705.705 0 0 0 11 19.298V11" />
      <path d="M9.828 4.172A.686.686 0 0 1 11 4.657v.686" />
    </Icon>
  )
}

function UserRoundXIcon(handle: Handle<IconProps>) {
  return () => (
    <Icon {...handle.props}>
      <path d="M2 21a8 8 0 0 1 11.873-7" />
      <circle cx="10" cy="8" r="5" />
      <path d="m17 17 5 5" />
      <path d="m22 17-5 5" />
    </Icon>
  )
}

function BotIcon(handle: Handle<IconProps>) {
  return () => (
    <Icon {...handle.props}>
      <path d="M12 8V4H8" />
      <rect width="16" height="12" x="4" y="8" rx="2" />
      <path d="M2 14h2" />
      <path d="M20 14h2" />
      <path d="M15 13v2" />
      <path d="M9 13v2" />
    </Icon>
  )
}

const columnStyles = css({ display: 'flex', flexDirection: 'column', alignItems: 'flex-start', gap: space(8) })
const fitStyles = css({ height: 'fit-content' })
const hiddenOnPhoneStyles = css({ display: 'none', '@media (min-width: 40rem)': { display: 'flex' } })
const menuStyles = css({ width: space(40) })
const wideMenuStyles = css({ width: space(44) })
// The field gives way before the row wraps, down to 9rem.
const fieldGroupStyles = css({ flex: '1 1 0%', minWidth: 'min(100%, 9rem)' })
// Each radius token is set here, since --radius-lg and its neighbors are computed once on the root from --radius.
const roundStyles = css({
  '--radius': '9999rem',
  '--radius-sm': '9999rem',
  '--radius-md': '9999rem',
  '--radius-lg': '9999rem',
})
const monoStyles = css({ fontFamily: 'var(--font-mono)' })
const mutedTextStyles = css({ color: 'var(--muted-foreground)' })
const tightStartStyles = css({ paddingInlineStart: `${space(2)} !important` })
const popoverStyles = css({
  borderRadius: 'var(--radius-xl)',
  fontSize: 'var(--text-sm)',
  lineHeight: 'var(--text-sm--line-height)',
})
const noResizeStyles = css({ resize: 'none' })
const voiceStyles = css({
  '&[aria-pressed="true"]': {
    backgroundColor: 'light-dark(oklch(0.954 0.038 75.164), oklch(0.47 0.157 37.304))',
    color: 'light-dark(oklch(0.553 0.195 38.402), oklch(0.954 0.038 75.164))',
  },
})

interface MessageActionLabels {
  group: string
  back: string
  archive: string
  report: string
  snooze: string
  more: string
  markAsRead: string
  addToCalendar: string
  addToList: string
  labelAs: string
  label: string
  personal: string
  work: string
  other: string
  trash: string
}

const english: MessageActionLabels = {
  group: 'Message actions',
  back: 'Go Back',
  archive: 'Archive',
  report: 'Report',
  snooze: 'Snooze',
  more: 'More Options',
  markAsRead: 'Mark as Read',
  addToCalendar: 'Add to Calendar',
  addToList: 'Add to List',
  labelAs: 'Label As...',
  label: 'Label',
  personal: 'Personal',
  work: 'Work',
  other: 'Other',
  trash: 'Trash',
}

const arabic: MessageActionLabels = {
  group: 'إجراءات الرسالة',
  back: 'رجوع',
  archive: 'أرشفة',
  report: 'تقرير',
  snooze: 'تأجيل',
  more: 'خيارات أخرى',
  markAsRead: 'وضع علامة كمقروء',
  addToCalendar: 'إضافة إلى التقويم',
  addToList: 'إضافة إلى القائمة',
  labelAs: 'تصنيف كـ...',
  label: 'التصنيف',
  personal: 'شخصي',
  work: 'عمل',
  other: 'آخر',
  trash: 'سلة المهملات',
}

// The message toolbar of the lead and the right-to-left example: groups in a group, with more actions in a menu.
function MessageActions(handle: Handle<{ labels: MessageActionLabels }>) {
  return () => {
    let { labels: t } = handle.props

    return (
      <div aria-label={t.group} mix={buttonGroup()}>
        <div mix={[buttonGroup(), hiddenOnPhoneStyles]}>
          <button aria-label={t.back} mix={[button({ variant: 'outline', size: 'icon' }), onwardStyles]}>
            <ArrowLeftIcon />
          </button>
        </div>
        <div mix={buttonGroup()}>
          <button mix={button({ variant: 'outline' })}>{t.archive}</button>
          <button mix={button({ variant: 'outline' })}>{t.report}</button>
        </div>
        <div mix={buttonGroup()}>
          <button mix={button({ variant: 'outline' })}>{t.snooze}</button>
          <menu.Context>
            <button aria-label={t.more} mix={[button({ variant: 'outline', size: 'icon' }), menu.trigger()]}>
              <EllipsisIcon />
            </button>
            <div mix={[menu.content({ align: 'end' }), menuStyles]}>
              <div mix={menu.group()}>
                <button mix={menu.item()}>
                  <MailCheckIcon />
                  {t.markAsRead}
                </button>
                <button mix={menu.item()}>
                  <ArchiveIcon />
                  {t.archive}
                </button>
              </div>
              <hr mix={menu.separator()} />
              <div mix={menu.group()}>
                <button mix={menu.item()}>
                  <ClockIcon />
                  {t.snooze}
                </button>
                <button mix={menu.item()}>
                  <CalendarPlusIcon />
                  {t.addToCalendar}
                </button>
                <button mix={menu.item()}>
                  <ListFilterIcon />
                  {t.addToList}
                </button>
                <menu.Context>
                  <button mix={menu.subTrigger()}>
                    <TagIcon />
                    {t.labelAs}
                  </button>
                  <div mix={menu.content()}>
                    <menu.RadioContext defaultValue="personal">
                      <div aria-label={t.label} mix={menu.radioGroup()}>
                        <button mix={menu.radioItem({ value: 'personal' })}>{t.personal}</button>
                        <button mix={menu.radioItem({ value: 'work' })}>{t.work}</button>
                        <button mix={menu.radioItem({ value: 'other' })}>{t.other}</button>
                      </div>
                    </menu.RadioContext>
                  </div>
                </menu.Context>
              </div>
              <hr mix={menu.separator()} />
              <div mix={menu.group()}>
                <button mix={menu.item({ variant: 'destructive' })}>
                  <Trash2Icon />
                  {t.trash}
                </button>
              </div>
            </div>
          </menu.Context>
        </div>
      </div>
    )
  }
}

/** A message toolbar: groups in a group, with more actions in a menu. The back button shows from 40rem. */
export const ButtonGroupDemo = clientEntry(import.meta.url, function ButtonGroupDemo() {
  return () => <MessageActions labels={english} />
})

/** buttonGroup({ orientation: 'vertical' }) stacks the parts and joins them from top to bottom. */
export function ButtonGroupOrientation() {
  return () => (
    <div aria-label="Media controls" mix={[buttonGroup({ orientation: 'vertical' }), fitStyles]}>
      <button aria-label="Volume up" mix={button({ variant: 'outline', size: 'icon' })}>
        <PlusIcon />
      </button>
      <button aria-label="Volume down" mix={button({ variant: 'outline', size: 'icon' })}>
        <MinusIcon />
      </button>
    </div>
  )
}

/** The small, default and large sizes. Size each button: the group follows. */
export function ButtonGroupSize() {
  let sizes = [
    ['sm', 'icon-sm', 'Small'],
    ['default', 'icon', 'Default'],
    ['lg', 'icon-lg', 'Large'],
  ] as const

  return () => (
    <div mix={columnStyles}>
      {sizes.map(([size, iconSize, label]) => (
        <div key={size} mix={buttonGroup()}>
          <button mix={button({ variant: 'outline', size })}>{label}</button>
          <button mix={button({ variant: 'outline', size })}>Button</button>
          <button mix={button({ variant: 'outline', size })}>Group</button>
          <button aria-label="Add" mix={button({ variant: 'outline', size: iconSize })}>
            <PlusIcon />
          </button>
        </div>
      ))}
    </div>
  )
}

/** Groups inside a group sit apart: an add button beside a message field, whose icon names voice mode on hover. */
export const ButtonGroupNested = clientEntry(import.meta.url, function ButtonGroupNested() {
  return () => (
    <div mix={buttonGroup()}>
      <div mix={buttonGroup()}>
        <button aria-label="Add" mix={button({ variant: 'outline', size: 'icon' })}>
          <PlusIcon />
        </button>
      </div>
      <div mix={[buttonGroup(), fieldGroupStyles]}>
        <div mix={inputGroup()}>
          <input aria-label="Message" placeholder="Send a message..." mix={inputGroup.control()} />
          <tooltip.Context>
            <div mix={[inputGroup.addon({ align: 'inline-end' }), tooltip.trigger()]}>
              <AudioLinesIcon />
            </div>
            <tooltip.Portal>
              <div mix={tooltip.content()}>Voice Mode</div>
            </tooltip.Portal>
          </tooltip.Context>
        </div>
      </div>
    </div>
  )
})

/** A separator divides secondary buttons, which have no border of their own. */
export function ButtonGroupSeparated() {
  return () => (
    <div mix={buttonGroup()}>
      <button mix={button({ variant: 'secondary', size: 'sm' })}>Copy</button>
      <hr mix={buttonGroup.separator()} />
      <button mix={button({ variant: 'secondary', size: 'sm' })}>Paste</button>
    </div>
  )
}

/** A split button: secondary buttons have no border, so a separator divides the halves. */
export function ButtonGroupSplit() {
  return () => (
    <div mix={buttonGroup()}>
      <button mix={button({ variant: 'secondary' })}>Button</button>
      <hr mix={buttonGroup.separator()} />
      <button aria-label="Add" mix={button({ variant: 'secondary', size: 'icon' })}>
        <PlusIcon />
      </button>
    </div>
  )
}

/**
 * An input and a submit button in one search form. The group adds no form of
 * its own, so the input and the button submit the form around them.
 */
export function ButtonGroupWithInput(handle: Handle<{ action: string }>) {
  return () => (
    <form role="search" action={handle.props.action} method="get" mix={stackStyles}>
      <div mix={buttonGroup()}>
        <input type="search" name="q" aria-label="Search invoices" placeholder="Search..." mix={input()} />
        <button type="submit" aria-label="Search" mix={button({ variant: 'outline' })}>
          <SearchIcon />
        </button>
      </div>
    </form>
  )
}

/** An Input Group in a group, rounded all the way through --radius, with a voice toggle that changes the field. */
export const ButtonGroupInputGroup = clientEntry(import.meta.url, function ButtonGroupInputGroup(handle: Handle) {
  let voiceEnabled = false

  return () => (
    <div mix={[buttonGroup(), roundStyles]}>
      <div mix={buttonGroup()}>
        <button aria-label="Add" mix={button({ variant: 'outline', size: 'icon' })}>
          <PlusIcon />
        </button>
      </div>
      <div mix={[buttonGroup(), fieldGroupStyles]}>
        <div mix={inputGroup()}>
          <input
            aria-label="Message"
            placeholder={voiceEnabled ? 'Record and send audio...' : 'Send a message...'}
            disabled={voiceEnabled}
            mix={inputGroup.control()}
          />
          <div mix={inputGroup.addon({ align: 'inline-end' })}>
            <tooltip.Context>
              <button
                aria-label="Voice Mode"
                aria-pressed={voiceEnabled ? 'true' : 'false'}
                data-active={voiceEnabled ? 'true' : 'false'}
                mix={[
                  inputGroup.button({ size: 'icon-xs' }),
                  voiceStyles,
                  tooltip.trigger({ describe: false }),
                  on('click', () => {
                    voiceEnabled = !voiceEnabled
                    handle.update()
                  }),
                ]}
              >
                <AudioLinesIcon />
              </button>
              <tooltip.Portal>
                <div mix={tooltip.content()}>Voice Mode</div>
              </tooltip.Portal>
            </tooltip.Context>
          </div>
        </div>
      </div>
    </div>
  )
})

/** A split button whose menu holds more actions. */
export const ButtonGroupDropdown = clientEntry(import.meta.url, function ButtonGroupDropdown() {
  return () => (
    <div mix={buttonGroup()}>
      <button mix={button({ variant: 'outline' })}>Follow</button>
      <menu.Context>
        <button aria-label="More options" mix={[button({ variant: 'outline' }), tightStartStyles, menu.trigger()]}>
          <ChevronDownIcon />
        </button>
        <div mix={[menu.content({ align: 'end' }), wideMenuStyles]}>
          <div mix={menu.group()}>
            <button mix={menu.item()}>
              <VolumeOffIcon />
              Mute Conversation
            </button>
            <button mix={menu.item()}>
              <CheckIcon />
              Mark as Read
            </button>
            <button mix={menu.item()}>
              <TriangleAlertIcon />
              Report Conversation
            </button>
            <button mix={menu.item()}>
              <UserRoundXIcon />
              Block User
            </button>
            <button mix={menu.item()}>
              <ShareIcon />
              Share Conversation
            </button>
            <button mix={menu.item()}>
              <CopyIcon />
              Copy Conversation
            </button>
          </div>
          <hr mix={menu.separator()} />
          <div mix={menu.group()}>
            <button mix={menu.item({ variant: 'destructive' })}>
              <TrashIcon />
              Delete Conversation
            </button>
          </div>
        </div>
      </menu.Context>
    </div>
  )
})

const currencies = [
  { label: 'US Dollar', value: '$' },
  { label: 'Euro', value: '€' },
  { label: 'British Pound', value: '£' },
]

/** A Select and an Input joined into an amount field, beside a send button. */
export const ButtonGroupSelect = clientEntry(import.meta.url, function ButtonGroupSelect() {
  return () => (
    <div mix={buttonGroup()}>
      <div mix={[buttonGroup(), fieldGroupStyles]}>
        <select.Context defaultValue="$" items={Object.fromEntries(currencies.map(({ value }) => [value, value]))}>
          <button aria-label="Currency" mix={[select.trigger(), monoStyles]}>
            <span mix={select.value({ format: (value: string | null) => value ?? '' })} />
          </button>
          <select.Portal>
            <div mix={select.content({ alignItemWithTrigger: false, align: 'start' })}>
              <div mix={select.scrollButton({ direction: 'up' })} />
              <div mix={select.group()}>
                {currencies.map((item) => (
                  <div key={item.value} mix={select.item({ value: item.value, label: `${item.value} ${item.label}` })}>
                    {item.value} <span mix={mutedTextStyles}>{item.label}</span>
                  </div>
                ))}
              </div>
              <div mix={select.scrollButton({ direction: 'down' })} />
            </div>
          </select.Portal>
          <select mix={select.hiddenInput()}>
            <select.Options />
          </select>
        </select.Context>
        <input aria-label="Amount" placeholder="10.00" pattern="[0-9]*" mix={input()} />
      </div>
      <div mix={buttonGroup()}>
        <button aria-label="Send" mix={[button({ variant: 'outline', size: 'icon' }), onwardStyles]}>
          <ArrowRightIcon />
        </button>
      </div>
    </div>
  )
})

/** A button beside a popover with a form, which opens from the group's second button. */
export const ButtonGroupPopover = clientEntry(import.meta.url, function ButtonGroupPopover(handle: Handle) {
  return () => {
    let task = `${handle.id}-task`

    return (
      <div mix={buttonGroup()}>
        <button mix={button({ variant: 'outline' })}>
          <BotIcon /> Copilot
        </button>
        <popover.Context>
          <button aria-label="Open Popover" mix={[button({ variant: 'outline', size: 'icon' }), popover.trigger()]}>
            <ChevronDownIcon />
          </button>
          <popover.Portal>
            <div mix={[popover.content({ align: 'end' }), popoverStyles]}>
              <div mix={popover.header()}>
                <h2 mix={popover.title()}>Start a new task with Copilot</h2>
                <p mix={popover.description()}>Describe your task in natural language.</p>
              </div>
              <div mix={field()}>
                <label for={task} mix={[field.label(), css(visuallyHidden)]}>
                  Task Description
                </label>
                <textarea id={task} placeholder="I need to..." mix={[textarea(), noResizeStyles]} />
                <p mix={field.description()}>Copilot will open a pull request for review.</p>
              </div>
            </div>
          </popover.Portal>
        </popover.Context>
      </div>
    )
  }
})

/** The message toolbar in right-to-left text, with Arabic labels. The menu lines up with its button's end edge, on the left. */
export const ButtonGroupRtl = clientEntry(import.meta.url, function ButtonGroupRtl() {
  return () => (
    <div dir="rtl" lang="ar">
      <MessageActions labels={arabic} />
    </div>
  )
})

/** Outline buttons joined into one control. Name the group with aria-label. */
export function ButtonGroupBasic() {
  return () => (
    <div aria-label="Invoice actions" mix={buttonGroup()}>
      <button mix={button({ variant: 'outline' })}>Archive</button>
      <button mix={button({ variant: 'outline' })}>Report</button>
      <button mix={button({ variant: 'outline' })}>Snooze</button>
    </div>
  )
}

/** Text as a part of the group, and a native label styled as group text, so it keeps naming its field. */
export function ButtonGroupWithText(handle: Handle) {
  return () => {
    let amount = `${handle.id}-amount`

    return (
      <div mix={stackStyles}>
        <div aria-label="Due date" mix={buttonGroup()}>
          <div mix={buttonGroup.text()}>Due in</div>
          <button mix={button({ variant: 'outline' })}>14 days</button>
          <button mix={button({ variant: 'outline' })}>30 days</button>
        </div>
        <div mix={buttonGroup()}>
          <label for={amount} mix={buttonGroup.text()}>
            CHF
          </label>
          <input id={amount} data-slot="input" name="amount" inputMode="decimal" placeholder="0.00" mix={inputStyles} />
        </div>
      </div>
    )
  }
}

/** Icon-only parts, each named with aria-label. */
export function ButtonGroupWithIcons() {
  return () => (
    <div aria-label="Share invoice" mix={buttonGroup()}>
      <button aria-label="Copy link" mix={button({ variant: 'outline', size: 'icon' })}>
        <CopyIcon />
      </button>
      <button aria-label="Share" mix={button({ variant: 'outline', size: 'icon' })}>
        <ShareIcon />
      </button>
      <button aria-label="Delete" mix={button({ variant: 'outline', size: 'icon' })}>
        <TrashIcon />
      </button>
    </div>
  )
}

/** A count shown as group text, so it reads as text and not as another button. */
export function ButtonGroupWithCount() {
  return () => (
    <div aria-label="Likes" mix={buttonGroup()}>
      <button mix={button({ variant: 'outline' })}>
        <HeartIcon data-icon="inline-start" />
        Like
      </button>
      <div mix={buttonGroup.text()}>1.2K</div>
    </div>
  )
}

/**
 * Page links joined into a group. buttonGroup() turns the nav itself
 * into the group, and button() keeps each link a native link.
 */
export function ButtonGroupPagination() {
  let pages = [1, 2, 3, 4, 5]

  return () => (
    <nav aria-label="Invoice pages" mix={buttonGroup()}>
      <a href="#page-1" mix={[button({ variant: 'outline', size: 'sm' }), onwardStyles]}>
        <ArrowLeftIcon data-icon="inline-start" />
        Previous
      </a>
      {pages.map((page) => (
        <a
          key={page}
          href={`#page-${page}`}
          aria-current={page === 2 ? 'page' : undefined}
          mix={button({ variant: page === 2 ? 'secondary' : 'outline', size: 'sm' })}
        >
          {page}
        </a>
      ))}
      <a href="#page-3" mix={[button({ variant: 'outline', size: 'sm' }), onwardStyles]}>
        Next
        <ArrowRightIcon data-icon="inline-end" />
      </a>
    </nav>
  )
}

/** A field label names the group through aria-labelledby. */
export function ButtonGroupLabelled(handle: Handle) {
  return () => {
    let label = `${handle.id}-label`

    return (
      <div mix={stackStyles}>
        <span id={label} mix={labelStyles}>
          Export as
        </span>
        <div aria-labelledby={label} mix={buttonGroup()}>
          <button mix={button({ variant: 'outline', size: 'sm' })}>CSV</button>
          <button mix={button({ variant: 'outline', size: 'sm' })}>PDF</button>
          <button mix={button({ variant: 'outline', size: 'sm' })}>XLSX</button>
        </div>
      </div>
    )
  }
}

/** Vertical groups join from top to bottom, also when nested. */
export function ButtonGroupVertical() {
  return () => (
    <div mix={rowStyles}>
      <div aria-label="Zoom" mix={buttonGroup({ orientation: 'vertical' })}>
        <button aria-label="Zoom in" mix={button({ variant: 'outline', size: 'icon' })}>
          <PlusIcon />
        </button>
        <button aria-label="Zoom out" mix={button({ variant: 'outline', size: 'icon' })}>
          <MinusIcon />
        </button>
      </div>
      <div aria-label="Invoice tools" mix={buttonGroup({ orientation: 'vertical' })}>
        <div mix={buttonGroup({ orientation: 'vertical' })}>
          <button aria-label="Search" mix={button({ variant: 'outline', size: 'icon' })}>
            <SearchIcon />
          </button>
          <button aria-label="Copy" mix={button({ variant: 'outline', size: 'icon' })}>
            <CopyIcon />
          </button>
        </div>
        <div mix={buttonGroup({ orientation: 'vertical' })}>
          <button aria-label="Share" mix={button({ variant: 'outline', size: 'icon' })}>
            <ShareIcon />
          </button>
        </div>
      </div>
      <div aria-label="Reminder actions" mix={buttonGroup({ orientation: 'vertical' })}>
        <button mix={button({ variant: 'secondary' })}>Send now</button>
        <hr mix={buttonGroup.separator({ orientation: 'horizontal' })} />
        <button mix={button({ variant: 'secondary' })}>Send tomorrow</button>
      </div>
    </div>
  )
}

/** Size each button; the group follows. */
export function ButtonGroupSizes() {
  let sizes: Array<[ButtonSize, ButtonSize]> = [
    ['xs', 'icon-xs'],
    ['sm', 'icon-sm'],
    ['default', 'icon'],
    ['lg', 'icon-lg'],
  ]

  return () => (
    <div mix={stackStyles}>
      {sizes.map(([size, iconSize]) => (
        <div key={size} aria-label={`Size ${size}`} mix={buttonGroup()}>
          <button mix={button({ variant: 'outline', size })}>Small print</button>
          <button mix={button({ variant: 'outline', size })}>Reminder</button>
          <button aria-label="Add" mix={button({ variant: 'outline', size: iconSize })}>
            <PlusIcon />
          </button>
        </div>
      ))}
    </div>
  )
}

/**
 * A quantity stepper with its own state. A button that reaches the limit
 * keeps focus with focusableWhenDisabled, the output announces the new value,
 * and a hidden input, which has no data-slot, submits it without joining.
 */
export const ButtonGroupStepper = clientEntry(
  import.meta.url,
  function ButtonGroupStepper(handle: Handle<{ label: string; name: string; initial?: number; max?: number }>) {
    let count = handle.props.initial ?? 1

    return () => {
      let { label, name, max = 9 } = handle.props
      let change = (by: number) =>
        on<HTMLButtonElement, 'click'>('click', () => {
          count = Math.min(max, Math.max(1, count + by))
          void handle.update()
        })

      return (
        <div aria-label={label} mix={buttonGroup()}>
          <button
            aria-label={`Fewer ${label}`}
            disabled={count <= 1}
            mix={[button({ variant: 'outline', size: 'icon', focusableWhenDisabled: true }), change(-1)]}
          >
            <MinusIcon />
          </button>
          <output mix={buttonGroup.text()}>{count}</output>
          <button
            aria-label={`More ${label}`}
            disabled={count >= max}
            mix={[button({ variant: 'outline', size: 'icon', focusableWhenDisabled: true }), change(1)]}
          >
            <PlusIcon />
          </button>
          <input type="hidden" name={name} value={String(count)} />
        </div>
      )
    }
  },
)
