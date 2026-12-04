// RemixCN Button Group examples: https://remixcn.com/
// Copyright (c) 2026 Jan Hesters. MIT License.
// Adapted from shadcn/ui (MIT, Copyright (c) 2023 shadcn).
// Icon paths from Lucide 0.474.0 (ISC, Copyright (c) Lucide Contributors 2022).
// License texts: https://github.com/janhesters/remixcn/blob/main/THIRD_PARTY_NOTICES.md
import { clientEntry, css, on } from 'remix/component'
import type { Handle } from 'remix/component'

import { Icon } from '#remixcn/lib/icons.tsx'
import type { IconProps } from '#remixcn/lib/icons.tsx'
import {
  buttonGroupItem,
  disabledState,
  invalidState,
  keptRadius,
  mergeStyles,
  mirrorInRtl,
  transition,
  visuallyHidden,
} from '#remixcn/lib/styles.ts'
import { Button, buttonVariants } from '#remixcn/ui/button.tsx'
import type { ButtonSize } from '#remixcn/ui/button.tsx'
import {
  ButtonGroup,
  ButtonGroupSeparator,
  ButtonGroupText,
  buttonGroupTextVariants,
  buttonGroupVariants,
} from '#remixcn/ui/button-group.tsx'
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuGroup,
  DropdownMenuItem,
  DropdownMenuRadioGroup,
  DropdownMenuRadioItem,
  DropdownMenuSeparator,
  DropdownMenuSub,
  DropdownMenuSubContent,
  DropdownMenuSubTrigger,
  dropdownMenuTrigger,
} from '#remixcn/ui/dropdown-menu.tsx'
import { Field, FieldDescription, FieldLabel } from '#remixcn/ui/field.tsx'
import { Input } from '#remixcn/ui/input.tsx'
import { InputGroup, InputGroupAddon, InputGroupButton, InputGroupInput } from '#remixcn/ui/input-group.tsx'
import {
  Popover,
  PopoverContent,
  PopoverDescription,
  PopoverHeader,
  PopoverTitle,
  popoverTrigger,
} from '#remixcn/ui/popover.tsx'
import { Select, SelectContent, SelectGroup, SelectItem, SelectTrigger, SelectValue } from '#remixcn/ui/select.tsx'
import { Textarea } from '#remixcn/ui/textarea.tsx'
import { Tooltip, TooltipContent, tooltipTrigger } from '#remixcn/ui/tooltip.tsx'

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

function MinusIcon(handle: Handle<IconProps>) {
  return () => (
    <Icon {...handle.props}>
      <path d="M5 12h14" />
    </Icon>
  )
}

function CopyIcon(handle: Handle<IconProps>) {
  return () => (
    <Icon {...handle.props}>
      <rect width="14" height="14" x="8" y="8" rx="2" ry="2" />
      <path d="M4 16c-1.1 0-2-.9-2-2V4c0-1.1.9-2 2-2h10c1.1 0 2 .9 2 2" />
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

function SearchIcon(handle: Handle<IconProps>) {
  return () => (
    <Icon {...handle.props}>
      <circle cx="11" cy="11" r="8" />
      <path d="m21 21-4.3-4.3" />
    </Icon>
  )
}

function ChevronDownIcon(handle: Handle<IconProps>) {
  return () => (
    <Icon {...handle.props}>
      <path d="m6 9 6 6 6-6" />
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

function EllipsisIcon(handle: Handle<IconProps>) {
  return () => (
    <Icon {...handle.props}>
      <circle cx="12" cy="12" r="1" />
      <circle cx="19" cy="12" r="1" />
      <circle cx="5" cy="12" r="1" />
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

function ClockIcon(handle: Handle<IconProps>) {
  return () => (
    <Icon {...handle.props}>
      <circle cx="12" cy="12" r="10" />
      <polyline points="12 6 12 12 16 14" />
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

function CheckIcon(handle: Handle<IconProps>) {
  return () => (
    <Icon {...handle.props}>
      <path d="M20 6 9 17l-5-5" />
    </Icon>
  )
}

function TriangleAlertIcon(handle: Handle<IconProps>) {
  return () => (
    <Icon {...handle.props}>
      <path d="m21.73 18-8-14a2 2 0 0 0-3.48 0l-8 14A2 2 0 0 0 4 21h16a2 2 0 0 0 1.73-3" />
      <path d="M12 9v4" />
      <path d="M12 17h.01" />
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
// Each radius token is set here, since --radius-lg and its neighbors are computed once on the root from --radius.
const roundStyles = css({
  '--radius': '9999rem',
  '--radius-sm': '9999rem',
  '--radius-md': '9999rem',
  '--radius-lg': '9999rem',
})
// A popup's content stays in the group after its trigger, and the group's join rule counts it as a neighbor, so the trigger that ends a group takes back its outer corners.
const groupEndStyles = css({
  borderStartEndRadius: keptRadius('md', 'var(--radius-lg)'),
  borderEndEndRadius: keptRadius('md', 'var(--radius-lg)'),
})
// An Input fills its row, and a Button Group row wraps: at its own width, it stays on the row beside the group's other parts.
const inlineInputStyles = css({ width: 'auto' })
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
      <ButtonGroup aria-label={t.group}>
        <ButtonGroup mix={hiddenOnPhoneStyles}>
          <Button variant="outline" size="icon" aria-label={t.back} mix={onwardStyles}>
            <ArrowLeftIcon />
          </Button>
        </ButtonGroup>
        <ButtonGroup>
          <Button variant="outline">{t.archive}</Button>
          <Button variant="outline">{t.report}</Button>
        </ButtonGroup>
        <ButtonGroup>
          <Button variant="outline">{t.snooze}</Button>
          <DropdownMenu>
            <Button variant="outline" size="icon" aria-label={t.more} mix={[groupEndStyles, dropdownMenuTrigger()]}>
              <EllipsisIcon />
            </Button>
            <DropdownMenuContent align="end" mix={menuStyles}>
              <DropdownMenuGroup>
                <DropdownMenuItem>
                  <MailCheckIcon />
                  {t.markAsRead}
                </DropdownMenuItem>
                <DropdownMenuItem>
                  <ArchiveIcon />
                  {t.archive}
                </DropdownMenuItem>
              </DropdownMenuGroup>
              <DropdownMenuSeparator />
              <DropdownMenuGroup>
                <DropdownMenuItem>
                  <ClockIcon />
                  {t.snooze}
                </DropdownMenuItem>
                <DropdownMenuItem>
                  <CalendarPlusIcon />
                  {t.addToCalendar}
                </DropdownMenuItem>
                <DropdownMenuItem>
                  <ListFilterIcon />
                  {t.addToList}
                </DropdownMenuItem>
                <DropdownMenuSub>
                  <DropdownMenuSubTrigger>
                    <TagIcon />
                    {t.labelAs}
                  </DropdownMenuSubTrigger>
                  <DropdownMenuSubContent>
                    <DropdownMenuRadioGroup defaultValue="personal" aria-label={t.label}>
                      <DropdownMenuRadioItem value="personal">{t.personal}</DropdownMenuRadioItem>
                      <DropdownMenuRadioItem value="work">{t.work}</DropdownMenuRadioItem>
                      <DropdownMenuRadioItem value="other">{t.other}</DropdownMenuRadioItem>
                    </DropdownMenuRadioGroup>
                  </DropdownMenuSubContent>
                </DropdownMenuSub>
              </DropdownMenuGroup>
              <DropdownMenuSeparator />
              <DropdownMenuGroup>
                <DropdownMenuItem variant="destructive">
                  <Trash2Icon />
                  {t.trash}
                </DropdownMenuItem>
              </DropdownMenuGroup>
            </DropdownMenuContent>
          </DropdownMenu>
        </ButtonGroup>
      </ButtonGroup>
    )
  }
}

/** A message toolbar: groups in a group, with more actions in a menu. The back button shows from 40rem. */
export const ButtonGroupDemo = clientEntry(import.meta.url, function ButtonGroupDemo() {
  return () => <MessageActions labels={english} />
})

/** orientation="vertical" stacks the parts and joins them from top to bottom. */
export function ButtonGroupOrientation() {
  return () => (
    <ButtonGroup orientation="vertical" aria-label="Media controls" mix={fitStyles}>
      <Button variant="outline" size="icon" aria-label="Volume up">
        <PlusIcon />
      </Button>
      <Button variant="outline" size="icon" aria-label="Volume down">
        <MinusIcon />
      </Button>
    </ButtonGroup>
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
        <ButtonGroup key={size}>
          <Button variant="outline" size={size}>
            {label}
          </Button>
          <Button variant="outline" size={size}>
            Button
          </Button>
          <Button variant="outline" size={size}>
            Group
          </Button>
          <Button variant="outline" size={iconSize} aria-label="Add">
            <PlusIcon />
          </Button>
        </ButtonGroup>
      ))}
    </div>
  )
}

/** Groups inside a group sit apart: an add button beside a message field, whose icon names voice mode on hover. */
export const ButtonGroupNested = clientEntry(import.meta.url, function ButtonGroupNested() {
  return () => (
    <ButtonGroup>
      <ButtonGroup>
        <Button variant="outline" size="icon" aria-label="Add">
          <PlusIcon />
        </Button>
      </ButtonGroup>
      <ButtonGroup>
        <InputGroup>
          <InputGroupInput aria-label="Message" placeholder="Send a message..." />
          <Tooltip>
            <InputGroupAddon align="inline-end" mix={tooltipTrigger()}>
              <AudioLinesIcon />
            </InputGroupAddon>
            <TooltipContent>Voice Mode</TooltipContent>
          </Tooltip>
        </InputGroup>
      </ButtonGroup>
    </ButtonGroup>
  )
})

/** A separator divides secondary buttons, which have no border of their own. */
export function ButtonGroupSeparated() {
  return () => (
    <ButtonGroup>
      <Button variant="secondary" size="sm">
        Copy
      </Button>
      <ButtonGroupSeparator />
      <Button variant="secondary" size="sm">
        Paste
      </Button>
    </ButtonGroup>
  )
}

/** A split button: secondary buttons have no border, so a separator divides the halves. */
export function ButtonGroupSplit() {
  return () => (
    <ButtonGroup>
      <Button variant="secondary">Button</Button>
      <ButtonGroupSeparator />
      <Button size="icon" variant="secondary" aria-label="Add">
        <PlusIcon />
      </Button>
    </ButtonGroup>
  )
}

/**
 * An input and a submit button in one search form. The group adds no form of
 * its own, so the input and the button submit the form around them.
 */
export function ButtonGroupWithInput(handle: Handle<{ action: string }>) {
  return () => (
    <form role="search" action={handle.props.action} method="get" mix={stackStyles}>
      <ButtonGroup>
        <Input type="search" name="q" aria-label="Search invoices" placeholder="Search..." mix={inlineInputStyles} />
        <Button type="submit" variant="outline" aria-label="Search">
          <SearchIcon />
        </Button>
      </ButtonGroup>
    </form>
  )
}

/** An Input Group in a group, rounded all the way through --radius, with a voice toggle that changes the field. */
export const ButtonGroupInputGroup = clientEntry(import.meta.url, function ButtonGroupInputGroup(handle: Handle) {
  let voiceEnabled = false

  return () => (
    <ButtonGroup mix={roundStyles}>
      <ButtonGroup>
        <Button variant="outline" size="icon" aria-label="Add">
          <PlusIcon />
        </Button>
      </ButtonGroup>
      <ButtonGroup>
        <InputGroup>
          <InputGroupInput
            aria-label="Message"
            placeholder={voiceEnabled ? 'Record and send audio...' : 'Send a message...'}
            disabled={voiceEnabled}
          />
          <InputGroupAddon align="inline-end">
            <Tooltip>
              <InputGroupButton
                size="icon-xs"
                aria-label="Voice Mode"
                aria-pressed={voiceEnabled ? 'true' : 'false'}
                data-active={voiceEnabled ? 'true' : 'false'}
                mix={[
                  voiceStyles,
                  tooltipTrigger({ describe: false }),
                  on('click', () => {
                    voiceEnabled = !voiceEnabled
                    handle.update()
                  }),
                ]}
              >
                <AudioLinesIcon />
              </InputGroupButton>
              <TooltipContent>Voice Mode</TooltipContent>
            </Tooltip>
          </InputGroupAddon>
        </InputGroup>
      </ButtonGroup>
    </ButtonGroup>
  )
})

/** A split button whose menu holds more actions. */
export const ButtonGroupDropdown = clientEntry(import.meta.url, function ButtonGroupDropdown() {
  return () => (
    <ButtonGroup>
      <Button variant="outline">Follow</Button>
      <DropdownMenu>
        <Button
          variant="outline"
          aria-label="More options"
          mix={[tightStartStyles, groupEndStyles, dropdownMenuTrigger()]}
        >
          <ChevronDownIcon />
        </Button>
        <DropdownMenuContent align="end" mix={wideMenuStyles}>
          <DropdownMenuGroup>
            <DropdownMenuItem>
              <VolumeOffIcon />
              Mute Conversation
            </DropdownMenuItem>
            <DropdownMenuItem>
              <CheckIcon />
              Mark as Read
            </DropdownMenuItem>
            <DropdownMenuItem>
              <TriangleAlertIcon />
              Report Conversation
            </DropdownMenuItem>
            <DropdownMenuItem>
              <UserRoundXIcon />
              Block User
            </DropdownMenuItem>
            <DropdownMenuItem>
              <ShareIcon />
              Share Conversation
            </DropdownMenuItem>
            <DropdownMenuItem>
              <CopyIcon />
              Copy Conversation
            </DropdownMenuItem>
          </DropdownMenuGroup>
          <DropdownMenuSeparator />
          <DropdownMenuGroup>
            <DropdownMenuItem variant="destructive">
              <TrashIcon />
              Delete Conversation
            </DropdownMenuItem>
          </DropdownMenuGroup>
        </DropdownMenuContent>
      </DropdownMenu>
    </ButtonGroup>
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
    <ButtonGroup>
      <ButtonGroup>
        <Select defaultValue="$" items={Object.fromEntries(currencies.map(({ value }) => [value, value]))}>
          <SelectTrigger aria-label="Currency" mix={monoStyles}>
            <SelectValue>{(value: string | null) => value}</SelectValue>
          </SelectTrigger>
          <SelectContent alignItemWithTrigger={false} align="start">
            <SelectGroup>
              {currencies.map((item) => (
                <SelectItem key={item.value} value={item.value} label={`${item.value} ${item.label}`}>
                  {item.value} <span mix={mutedTextStyles}>{item.label}</span>
                </SelectItem>
              ))}
            </SelectGroup>
          </SelectContent>
        </Select>
        <Input aria-label="Amount" placeholder="10.00" pattern="[0-9]*" mix={inlineInputStyles} />
      </ButtonGroup>
      <ButtonGroup>
        <Button aria-label="Send" size="icon" variant="outline" mix={onwardStyles}>
          <ArrowRightIcon />
        </Button>
      </ButtonGroup>
    </ButtonGroup>
  )
})

/** A button beside a popover with a form, which opens from the group's second button. */
export const ButtonGroupPopover = clientEntry(import.meta.url, function ButtonGroupPopover(handle: Handle) {
  return () => {
    let task = `${handle.id}-task`

    return (
      <ButtonGroup>
        <Button variant="outline">
          <BotIcon /> Copilot
        </Button>
        <Popover>
          <Button variant="outline" size="icon" aria-label="Open Popover" mix={[groupEndStyles, popoverTrigger()]}>
            <ChevronDownIcon />
          </Button>
          <PopoverContent align="end" mix={popoverStyles}>
            <PopoverHeader>
              <PopoverTitle>Start a new task with Copilot</PopoverTitle>
              <PopoverDescription>Describe your task in natural language.</PopoverDescription>
            </PopoverHeader>
            <Field>
              <FieldLabel for={task} mix={css(visuallyHidden)}>
                Task Description
              </FieldLabel>
              <Textarea id={task} placeholder="I need to..." mix={noResizeStyles} />
              <FieldDescription>Copilot will open a pull request for review.</FieldDescription>
            </Field>
          </PopoverContent>
        </Popover>
      </ButtonGroup>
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
    <ButtonGroup aria-label="Invoice actions">
      <Button variant="outline">Archive</Button>
      <Button variant="outline">Report</Button>
      <Button variant="outline">Snooze</Button>
    </ButtonGroup>
  )
}

/** Text as a part of the group, and a native label styled as group text, so it keeps naming its field. */
export function ButtonGroupWithText(handle: Handle) {
  return () => {
    let amount = `${handle.id}-amount`

    return (
      <div mix={stackStyles}>
        <ButtonGroup aria-label="Due date">
          <ButtonGroupText>Due in</ButtonGroupText>
          <Button variant="outline">14 days</Button>
          <Button variant="outline">30 days</Button>
        </ButtonGroup>
        <ButtonGroup>
          <label for={amount} mix={buttonGroupTextVariants()}>
            CHF
          </label>
          <input id={amount} data-slot="input" name="amount" inputMode="decimal" placeholder="0.00" mix={inputStyles} />
        </ButtonGroup>
      </div>
    )
  }
}

/** Icon-only parts, each named with aria-label. */
export function ButtonGroupWithIcons() {
  return () => (
    <ButtonGroup aria-label="Share invoice">
      <Button variant="outline" size="icon" aria-label="Copy link">
        <CopyIcon />
      </Button>
      <Button variant="outline" size="icon" aria-label="Share">
        <ShareIcon />
      </Button>
      <Button variant="outline" size="icon" aria-label="Delete">
        <TrashIcon />
      </Button>
    </ButtonGroup>
  )
}

/** A count shown as group text, so it reads as text and not as another button. */
export function ButtonGroupWithCount() {
  return () => (
    <ButtonGroup aria-label="Likes">
      <Button variant="outline">
        <HeartIcon data-icon="inline-start" />
        Like
      </Button>
      <ButtonGroupText>1.2K</ButtonGroupText>
    </ButtonGroup>
  )
}

/**
 * Page links joined into a group. buttonGroupVariants() turns the nav itself
 * into the group, and buttonVariants() keeps each link a native link.
 */
export function ButtonGroupPagination() {
  let pages = [1, 2, 3, 4, 5]

  return () => (
    <nav aria-label="Invoice pages" mix={buttonGroupVariants()}>
      <a href="#page-1" mix={[buttonVariants({ variant: 'outline', size: 'sm' }), onwardStyles]}>
        <ArrowLeftIcon data-icon="inline-start" />
        Previous
      </a>
      {pages.map((page) => (
        <a
          key={page}
          href={`#page-${page}`}
          aria-current={page === 2 ? 'page' : undefined}
          mix={buttonVariants({ variant: page === 2 ? 'secondary' : 'outline', size: 'sm' })}
        >
          {page}
        </a>
      ))}
      <a href="#page-3" mix={[buttonVariants({ variant: 'outline', size: 'sm' }), onwardStyles]}>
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
        <ButtonGroup aria-labelledby={label}>
          <Button variant="outline" size="sm">
            CSV
          </Button>
          <Button variant="outline" size="sm">
            PDF
          </Button>
          <Button variant="outline" size="sm">
            XLSX
          </Button>
        </ButtonGroup>
      </div>
    )
  }
}

/** Vertical groups join from top to bottom, also when nested. */
export function ButtonGroupVertical() {
  return () => (
    <div mix={rowStyles}>
      <ButtonGroup orientation="vertical" aria-label="Zoom">
        <Button variant="outline" size="icon" aria-label="Zoom in">
          <PlusIcon />
        </Button>
        <Button variant="outline" size="icon" aria-label="Zoom out">
          <MinusIcon />
        </Button>
      </ButtonGroup>
      <ButtonGroup orientation="vertical" aria-label="Invoice tools">
        <ButtonGroup orientation="vertical">
          <Button variant="outline" size="icon" aria-label="Search">
            <SearchIcon />
          </Button>
          <Button variant="outline" size="icon" aria-label="Copy">
            <CopyIcon />
          </Button>
        </ButtonGroup>
        <ButtonGroup orientation="vertical">
          <Button variant="outline" size="icon" aria-label="Share">
            <ShareIcon />
          </Button>
        </ButtonGroup>
      </ButtonGroup>
      <ButtonGroup orientation="vertical" aria-label="Reminder actions">
        <Button variant="secondary">Send now</Button>
        <ButtonGroupSeparator orientation="horizontal" />
        <Button variant="secondary">Send tomorrow</Button>
      </ButtonGroup>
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
        <ButtonGroup key={size} aria-label={`Size ${size}`}>
          <Button variant="outline" size={size}>
            Small print
          </Button>
          <Button variant="outline" size={size}>
            Reminder
          </Button>
          <Button variant="outline" size={iconSize} aria-label="Add">
            <PlusIcon />
          </Button>
        </ButtonGroup>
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
        <ButtonGroup aria-label={label}>
          <Button
            variant="outline"
            size="icon"
            aria-label={`Fewer ${label}`}
            disabled={count <= 1}
            focusableWhenDisabled
            mix={change(-1)}
          >
            <MinusIcon />
          </Button>
          <output mix={buttonGroupTextVariants()}>{count}</output>
          <Button
            variant="outline"
            size="icon"
            aria-label={`More ${label}`}
            disabled={count >= max}
            focusableWhenDisabled
            mix={change(1)}
          >
            <PlusIcon />
          </Button>
          <input type="hidden" name={name} value={String(count)} />
        </ButtonGroup>
      )
    }
  },
)
