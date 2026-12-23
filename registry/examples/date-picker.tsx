// RemixCN Date Picker: https://remixcn.com/
// Copyright (c) 2026 Jan Hesters. MIT License.
// Adapted from shadcn/ui (MIT, Copyright (c) 2023 shadcn).
// License texts: https://github.com/janhesters/remixcn/blob/main/THIRD_PARTY_NOTICES.md
import { clientEntry, css, on, ref } from 'remix/component'
import type { Handle, RemixNode } from 'remix/component'

import {
  addDays,
  dateParts,
  formatCivilDate,
  formatCivilDateRange,
  formatWrittenDate,
  parseCivilDate,
  parseRelativeDate,
  parseWrittenDate,
  todayIn,
  toCivilDate,
} from '#remixcn/lib/civil-date.ts'
import type { CivilDate } from '#remixcn/lib/civil-date.ts'
import { CalendarIcon, ChevronDownIcon, XIcon } from '#remixcn/lib/icons.tsx'
import { button } from '#remixcn/ui/button.tsx'
import { Calendar, getCalendarFocusTarget, onCalendarChange, onCalendarMonthChange } from '#remixcn/ui/calendar.tsx'
import type { CalendarLabels, DateRange } from '#remixcn/ui/calendar.tsx'
import { describedBy, field, FieldError } from '#remixcn/ui/field.tsx'
import { input } from '#remixcn/ui/input.tsx'
import { inputGroup } from '#remixcn/ui/input-group.tsx'
import { onPopoverOpenChange, popover } from '#remixcn/ui/popover.tsx'

// A date picker is a Popover with a Calendar inside: there is no DatePicker
// part. Each picker here is a client entry. Pass `today` and `locale` from
// the server, so the server HTML and the browser agree on them.
//
// A trigger shows the picked day in words, in the user's locale, and the
// calendar's `name` puts its value, YYYY-MM-DD, into the form. A text field
// takes a typed day with its month in words, such as June 1, 2026, or as
// YYYY-MM-DD, and submits it as YYYY-MM-DD too. A date such as 03/04/2026
// means different days in different countries, so it is refused, not guessed.
//
// The calendar needs the script to pick a day. Without JavaScript, a native
// <input type="date"> shows in the trigger's place, with a label of its own,
// and submits the same value under the same name. The trigger's label stays
// on the trigger, which opens its popover natively until the script runs. Once
// the script runs, the calendar, or a text field's hidden input, takes the name
// over and the native field leaves, so a form always gets the value once.

export interface DatePickerProps {
  /** Today as YYYY-MM-DD. */
  today?: CivilDate
  /** The locale of the labels, such as 'de-CH' (defaults to 'en-US'). */
  locale?: string
  /** The form field name of the value, YYYY-MM-DD. */
  name?: string
}

const space = (steps: number) => `calc(var(--spacing) * ${steps})`
// A fixed width that narrows with its container: min(100%, …) would shrink to the text in a box sized by its content.
const fieldWidth = (rem: number) => css({ width: `${rem}rem`, maxWidth: '100%' })
// The placeholder stays muted under the pointer, where Button's hover would darken it.
const emptyStyles = {
  '&[data-empty], &[data-empty]:hover:not(:disabled)': { color: 'var(--muted-foreground)' },
}
const triggerStyles = css({
  justifyContent: 'flex-start',
  fontWeight: 400,
  ...emptyStyles,
})
const spreadTriggerStyles = css({
  justifyContent: 'space-between',
  fontWeight: 400,
  textAlign: 'start',
  ...emptyStyles,
})
const flushPopover = css({ width: 'auto', padding: 0, overflow: 'hidden' })
// Clearing and the calendar need the script; without it, the native field does both. The rule beats Button's display.
const scriptOnly = css({ '@media (scripting: none)': { display: 'none !important' } })
const withoutScriptOnly = css({ '@media (scripting: enabled)': { display: 'none !important' } })
// A row, where field.group() stacks: the day takes the room the time leaves, and both wrap on a narrow screen.
// It centers itself, since a field group's preview is wider than the row.
const rowStyles = css({
  flexDirection: 'row',
  flexWrap: 'wrap',
  alignItems: 'flex-start',
  gap: space(5),
  width: '20rem',
  maxWidth: '100%',
  marginInline: 'auto',
})
const dayFieldStyles = css({ flex: '1 1 8rem', width: 'auto' })
// Input writes 1rem text below 48rem and 0.875rem from there, so the time needs more room on a phone.
// It never grows past the row, so it wraps onto its own line with large text at 320px.
const timeFieldStyles = css({
  flex: '0 0 8rem',
  width: 'auto',
  maxWidth: '100%',
  '@media (min-width: 48rem)': { flexBasis: '7rem' },
})
const timeInputStyles = css({
  appearance: 'none',
  backgroundColor: 'var(--background)',
  '&::-webkit-calendar-picker-indicator': { display: 'none', appearance: 'none' },
})

/** Focus goes to the picked day, today or the first day when a popover with a calendar opens. */
function calendarIn(contentId: string) {
  return () => {
    let content = document.getElementById(contentId)
    return content && getCalendarFocusTarget(content)
  }
}

function longDate(date: CivilDate, locale: string) {
  return formatCivilDate(date, locale, { dateStyle: 'long' })
}

// A trigger names itself from its label and the day it shows, such as "Date
// October 30, 2026": aria-labelledby lists the label and the trigger itself.
function ids(handle: Handle<unknown>) {
  return {
    label: `${handle.id}-label`,
    trigger: `${handle.id}-trigger`,
    native: `${handle.id}-native`,
    nativeEnd: `${handle.id}-native-end`,
    content: `${handle.id}-content`,
  }
}

/** Whether the calendar can pick: not in the server HTML or while it hydrates, then from the first task on. */
function scriptRuns(handle: Handle<unknown>) {
  let running = false
  handle.queueTask(() => {
    running = true
    void handle.update()
  })
  return () => running
}

/**
 * The day the server gave a native date field, as its value or its limit, read while its entry hydrates and before
 * the browser patches the field, so both agree when the browser's clock or time zone reads another day.
 */
function serverDay(fieldId: string, attribute: 'max' | 'value') {
  if (typeof document === 'undefined') return undefined
  return parseCivilDate(document.getElementById(fieldId)?.getAttribute(attribute) ?? '')
}

/** A button that shows the picked day, and a calendar in a popover. */
export const DatePickerDemo = clientEntry(import.meta.url, function DatePickerDemo(handle: Handle<DatePickerProps>) {
  let date: CivilDate | null = null
  let id = ids(handle)
  let scripted = scriptRuns(handle)

  return () => {
    let { today, locale = 'en-US', name } = handle.props
    return (
      <popover.Context id={id.content}>
        {scripted() ? null : (
          <input
            type="date"
            name={name}
            aria-label="Choose a date"
            mix={[input(), fieldWidth(13.25), withoutScriptOnly]}
          />
        )}
        <button
          id={id.trigger}
          data-empty={date ? undefined : ''}
          mix={[button({ variant: 'outline' }), spreadTriggerStyles, fieldWidth(13.25), popover.trigger(), scriptOnly]}
        >
          {date ? longDate(date, locale) : <span>Pick a date</span>}
          <ChevronDownIcon data-icon="inline-end" />
        </button>
        <popover.Portal>
          <div
            aria-label="Choose a date"
            mix={[popover.content({ align: 'start', initialFocus: calendarIn(id.content) }), flushPopover]}
          >
            <Calendar
              today={today}
              locale={locale}
              name={scripted() ? name : undefined}
              value={date}
              defaultMonth={date ?? undefined}
              mix={onCalendarChange((event) => {
                date = event.value as CivilDate | null
                void handle.update()
              })}
            />
          </div>
        </popover.Portal>
      </popover.Context>
    )
  }
})

/** A labelled field whose trigger opens a calendar that stays open while you pick. */
export const DatePickerBasic = clientEntry(import.meta.url, function DatePickerBasic(handle: Handle<DatePickerProps>) {
  let date: CivilDate | null = null
  let id = ids(handle)
  let scripted = scriptRuns(handle)

  return () => {
    let { today, locale = 'en-US', name } = handle.props
    return (
      <div mix={[field(), fieldWidth(11)]}>
        <label id={id.label} for={id.trigger} mix={[field.label(), scriptOnly]}>
          Date
        </label>
        {scripted() ? null : (
          <>
            <label for={id.native} mix={[field.label(), withoutScriptOnly]}>
              Date
            </label>
            <input type="date" id={id.native} name={name} mix={[input(), withoutScriptOnly]} />
          </>
        )}
        <popover.Context id={id.content}>
          <button
            id={id.trigger}
            aria-labelledby={`${id.label} ${id.trigger}`}
            mix={[button({ variant: 'outline' }), triggerStyles, popover.trigger(), scriptOnly]}
          >
            {date ? longDate(date, locale) : <span>Pick a date</span>}
          </button>
          <popover.Portal>
            <div
              aria-label="Choose a date"
              mix={[popover.content({ align: 'start', initialFocus: calendarIn(id.content) }), flushPopover]}
            >
              <Calendar
                today={today}
                locale={locale}
                name={scripted() ? name : undefined}
                value={date}
                mix={onCalendarChange((event) => {
                  date = event.value as CivilDate | null
                  void handle.update()
                })}
              />
            </div>
          </popover.Portal>
        </popover.Context>
      </div>
    )
  }
})

/** A range across two months, written the way the locale writes a range. */
export const DatePickerRange = clientEntry(import.meta.url, function DatePickerRange(handle: Handle<DatePickerProps>) {
  let today = handle.props.today ?? todayIn()
  let from = toCivilDate({ year: dateParts(today).year, month: 1, day: 20 })
  let to = addDays(from, 20)
  let range: DateRange | null = { from, to }
  let id = ids(handle)
  let scripted = scriptRuns(handle)

  return () => {
    let { locale = 'en-US', name } = handle.props
    let label = range
      ? formatCivilDateRange(range.from, range.to ?? range.from, locale, { dateStyle: 'medium' })
      : undefined
    return (
      <div mix={[field(), fieldWidth(15)]}>
        <label id={id.label} for={id.trigger} mix={[field.label(), scriptOnly]}>
          Date Picker Range
        </label>
        {scripted() ? null : (
          <fieldset mix={[field.set(), withoutScriptOnly]}>
            <legend mix={field.legend({ variant: 'label' })}>Date Picker Range</legend>
            <div mix={field()}>
              <label for={id.native} mix={field.label()}>
                From
              </label>
              <input type="date" id={id.native} name={name} defaultValue={from} mix={input()} />
            </div>
            <div mix={field()}>
              <label for={id.nativeEnd} mix={field.label()}>
                To
              </label>
              <input type="date" id={id.nativeEnd} name={name} defaultValue={to} mix={input()} />
            </div>
          </fieldset>
        )}
        <popover.Context id={id.content}>
          <button
            id={id.trigger}
            aria-labelledby={`${id.label} ${id.trigger}`}
            data-empty={range ? undefined : ''}
            mix={[button({ variant: 'outline' }), triggerStyles, popover.trigger(), scriptOnly]}
          >
            <CalendarIcon data-icon="inline-start" />
            {label ?? <span>Pick a date</span>}
          </button>
          <popover.Portal>
            <div
              aria-label="Choose dates"
              mix={[popover.content({ align: 'start', initialFocus: calendarIn(id.content) }), flushPopover]}
            >
              <Calendar
                today={handle.props.today ?? today}
                locale={locale}
                name={scripted() ? name : undefined}
                mode="range"
                defaultMonth={from}
                value={range}
                numberOfMonths={2}
                mix={onCalendarChange((event) => {
                  range = event.value as DateRange | null
                  void handle.update()
                })}
              />
            </div>
          </popover.Portal>
        </popover.Context>
      </div>
    )
  }
})

/**
 * A popover you control, which closes once a day is picked, so focus returns
 * to the trigger. Month and year dropdowns reach a birth date quickly.
 */
export const DatePickerDateOfBirth = clientEntry(
  import.meta.url,
  function DatePickerDateOfBirth(handle: Handle<DatePickerProps>) {
    let date: CivilDate | null = null
    let open = false
    let id = ids(handle)
    let scripted = scriptRuns(handle)
    let fallbackToday = serverDay(id.native, 'max') ?? todayIn()

    return () => {
      let { today = fallbackToday, locale = 'en-US', name } = handle.props
      return (
        <div mix={[field(), fieldWidth(11)]}>
          <label id={id.label} for={id.trigger} mix={[field.label(), scriptOnly]}>
            Date of birth
          </label>
          {scripted() ? null : (
            <>
              <label for={id.native} mix={[field.label(), withoutScriptOnly]}>
                Date of birth
              </label>
              <input type="date" id={id.native} name={name} max={today} mix={[input(), withoutScriptOnly]} />
            </>
          )}
          <popover.Context id={id.content} open={open}>
            <button
              id={id.trigger}
              aria-labelledby={`${id.label} ${id.trigger}`}
              mix={[button({ variant: 'outline' }), triggerStyles, popover.trigger(), scriptOnly]}
            >
              {date ? formatCivilDate(date, locale, { dateStyle: 'medium' }) : 'Select date'}
            </button>
            <popover.Portal>
              <div
                aria-label="Choose a date"
                mix={[
                  popover.content({ align: 'start', initialFocus: calendarIn(id.content) }),
                  flushPopover,
                  onPopoverOpenChange((event) => {
                    open = event.open
                    void handle.update()
                  }),
                ]}
              >
                <Calendar
                  today={today}
                  locale={locale}
                  name={scripted() ? name : undefined}
                  value={date}
                  defaultMonth={date ?? undefined}
                  max={today}
                  captionLayout="dropdown"
                  mix={onCalendarChange((event) => {
                    date = event.value as CivilDate | null
                    open = false
                    void handle.update()
                  })}
                />
              </div>
            </popover.Portal>
          </popover.Context>
        </div>
      )
    }
  },
)

// Clear shows once focus is in the field, so at rest the whole line up to the calendar button takes a press for the text.
const clearStyles = css({
  ':where([data-slot="input-group"]:not(:focus-within)) &': { position: 'absolute', opacity: 0, pointerEvents: 'none' },
})

const hintStyles = css({ paddingInline: space(1), lineHeight: 'var(--text-sm--line-height)' })
const strongStyles = css({ fontWeight: 500 })

interface TypedDayFieldProps {
  /** The client entry's id, which is the same on the server and in the browser. */
  id: string
  today?: CivilDate
  locale: string
  name?: string
  required?: boolean
  label: string
  placeholder: string
  /** The day the field starts with, and returns to on a form reset. */
  defaultDay?: CivilDate
  /** That day as the field shows it. */
  defaultText: string
  parse: (text: string) => CivilDate | undefined
  /** Says what to type when the text isn't a day. */
  invalidMessage: string
  /** The line below the field. */
  describe?: (date: CivilDate | null) => RemixNode
  /** Whether the field has a button that empties it. */
  clearable?: boolean
  captionLayout?: 'label' | 'dropdown'
  alignOffset?: number
  sideOffset: number
  /** The field's width in rem. */
  width: number
}

/**
 * The text field and calendar button that DatePickerInput and
 * DatePickerNaturalLanguage share. The text only shows the day: a hidden
 * input holds its value, YYYY-MM-DD, and stays empty while the text isn't a day.
 */
function TypedDayField(handle: Handle<TypedDayFieldProps>) {
  let { id } = handle.props
  let inputId = `${id}-input`
  let nativeId = `${id}-native`
  let hintId = `${id}-hint`
  let errorId = `${id}-error`
  let contentId = `${id}-content`
  let control: HTMLInputElement | null = null
  let scripted = scriptRuns(handle)
  let open = false
  let date = handle.props.defaultDay ?? null
  let month: CivilDate | undefined = date ?? undefined
  let filled = handle.props.defaultText !== ''
  let invalid = false

  // Reads what the field holds now: typed, autofilled, reset or written by the calendar.
  function read(showError: boolean) {
    if (!control) return
    let text = control.value
    date = handle.props.parse(text) ?? null
    filled = text !== ''
    if (date) month = date
    // `required` alone takes spaces for a value.
    let blank = text.trim() === '' && (text === '' || !handle.props.required)
    let wrong = !date && !blank
    control.setCustomValidity(wrong ? handle.props.invalidMessage : '')
    if (showError || !wrong) invalid = wrong
    void handle.update()
  }

  function write(next: CivilDate | null) {
    if (!control) return
    control.value = next ? formatWrittenDate(next, handle.props.locale) : ''
    read(true)
  }

  // A form reset puts the field back to its default once the reset finished.
  handle.queueTask(() => {
    document.addEventListener(
      'reset',
      (event) => {
        if (!control?.form || event.target !== control.form) return
        setTimeout(() => {
          if (!handle.signal.aborted && !event.defaultPrevented) read(false)
        })
      },
      { capture: true, signal: handle.signal },
    )
    // What someone typed before the script ran counts.
    read(false)
  })

  return () => {
    let { today, locale, name, required, label, placeholder, defaultDay, defaultText } = handle.props
    let { describe, invalidMessage, clearable, captionLayout, alignOffset, sideOffset, width } = handle.props
    let running = scripted()
    // The year dropdown reaches from a century ago to five years on, and to the typed day.
    let years: { startMonth?: CivilDate; endMonth?: CivilDate } = {}
    if (today && captionLayout === 'dropdown') {
      let { year } = dateParts(today)
      let typedYear = month ? dateParts(month).year : year
      years.startMonth = toCivilDate({ year: Math.max(1, Math.min(year - 100, typedYear)), month: 1, day: 1 })
      years.endMonth = toCivilDate({ year: Math.min(9999, Math.max(year + 5, typedYear)), month: 12, day: 1 })
    }

    return (
      <div mix={[field({ invalid }), fieldWidth(width)]}>
        <label for={inputId} mix={[field.label(), scriptOnly]}>
          {label}
        </label>
        {running ? (
          <input type="hidden" name={name} value={date ?? ''} />
        ) : (
          <>
            <label for={nativeId} mix={[field.label(), withoutScriptOnly]}>
              {label}
            </label>
            <input
              type="date"
              id={nativeId}
              name={name}
              required={required}
              defaultValue={defaultDay}
              mix={[input(), withoutScriptOnly]}
            />
          </>
        )}
        <div mix={[inputGroup(), scriptOnly]}>
          {/* Until the script reads the text, the browser holds back a form whose text no longer says the native field's day. */}
          <input
            id={inputId}
            required={running ? required : defaultText !== ''}
            pattern={running ? undefined : defaultText.replace(/[\\^$.*+?()[\]{}|/]/g, '\\$&') || '(?!)'}
            defaultValue={defaultText}
            placeholder={placeholder}
            autocomplete="off"
            spellcheck="false"
            aria-invalid={invalid ? 'true' : undefined}
            aria-describedby={describedBy(describe && hintId, invalid && errorId)}
            mix={[
              inputGroup.control(),
              ref((node) => (control = node)),
              on('input', () => read(false)),
              on('change', () => read(true)),
              on('keydown', (event) => {
                if (event.key !== 'ArrowDown' || event.altKey || open) return
                event.preventDefault()
                open = true
                void handle.update()
              }),
            ]}
          />
          <div mix={inputGroup.addon({ align: 'inline-end' })}>
            {clearable && filled ? (
              <button
                aria-label="Clear date"
                mix={[
                  inputGroup.button({ size: 'icon-xs', variant: 'ghost' }),
                  clearStyles,
                  // The press keeps focus in the field, so the button stays until the click.
                  on('mousedown', (event) => event.preventDefault()),
                  on('click', () => {
                    write(null)
                    control?.focus()
                  }),
                ]}
              >
                <XIcon />
              </button>
            ) : null}
            <popover.Context id={contentId} open={open}>
              <button
                aria-label="Select date"
                mix={[inputGroup.button({ size: 'icon-xs', variant: 'ghost' }), popover.trigger()]}
              >
                <CalendarIcon />
              </button>
              <popover.Portal>
                <div
                  aria-label="Choose a date"
                  mix={[
                    popover.content({
                      align: 'end',
                      alignOffset,
                      sideOffset,
                      initialFocus: calendarIn(contentId),
                      finalFocus: () => control,
                    }),
                    flushPopover,
                    onPopoverOpenChange((event) => {
                      open = event.open
                      void handle.update()
                    }),
                  ]}
                >
                  <Calendar
                    today={today}
                    locale={locale}
                    value={date}
                    month={month}
                    captionLayout={captionLayout}
                    {...years}
                    mix={[
                      onCalendarChange((event) => {
                        open = false
                        write(event.value as CivilDate | null)
                      }),
                      onCalendarMonthChange((event) => {
                        month = event.month
                        void handle.update()
                      }),
                    ]}
                  />
                </div>
              </popover.Portal>
            </popover.Context>
          </div>
        </div>
        {describe ? (
          <p id={hintId} mix={[field.description(), hintStyles, scriptOnly]}>
            {describe(date)}
          </p>
        ) : null}
        {invalid ? <FieldError id={errorId}>{invalidMessage}</FieldError> : null}
      </div>
    )
  }
}

export interface DatePickerInputProps extends DatePickerProps {
  /** The day the field starts with, and returns to on a form reset. */
  defaultValue?: CivilDate
  /** Whether the form needs a day before it submits. */
  required?: boolean
  /** The field's label (defaults to "Subscription Date"). */
  label?: string
}

/**
 * A text field for a day with its month in words, such as June 1, 2026, in
 * the user's locale or in English, or as YYYY-MM-DD, with a button that opens
 * a calendar. Arrow Down in the field opens it too. A numeric date such as
 * 03/04/2026 and a day that doesn't exist are errors, not guesses. The form
 * gets YYYY-MM-DD. Clear shows while focus is in the field, and empties it.
 */
export const DatePickerInput = clientEntry(
  import.meta.url,
  function DatePickerInput(handle: Handle<DatePickerInputProps>) {
    return () => {
      let { today, locale = 'en-US', name, required, label = 'Subscription Date', defaultValue } = handle.props
      let defaultDay = parseCivilDate(defaultValue ?? '')
      let example = formatWrittenDate('2025-06-01', locale)
      return (
        <TypedDayField
          id={handle.id}
          width={12}
          today={today}
          locale={locale}
          name={name}
          required={required}
          label={label}
          placeholder={example}
          defaultDay={defaultDay}
          defaultText={defaultDay ? formatWrittenDate(defaultDay, locale) : ''}
          parse={(text) => parseWrittenDate(text, locale)}
          invalidMessage={`Enter a day that exists, such as ${example} or 2025-06-01.`}
          clearable
          alignOffset={-8}
          sideOffset={10}
        />
      )
    }
  },
)

/** A day from a popover that closes once it is picked, and a native time field beside it. */
export const DatePickerTime = clientEntry(import.meta.url, function DatePickerTime(handle: Handle<DatePickerProps>) {
  let date: CivilDate | null = null
  let open = false
  let id = ids(handle)
  let scripted = scriptRuns(handle)
  let timeId = `${handle.id}-time`

  return () => {
    let { today, locale = 'en-US', name } = handle.props
    return (
      <div mix={[field.group(), rowStyles]}>
        <div mix={[field(), dayFieldStyles]}>
          <label id={id.label} for={id.trigger} mix={[field.label(), scriptOnly]}>
            Date
          </label>
          {scripted() ? null : (
            <>
              <label for={id.native} mix={[field.label(), withoutScriptOnly]}>
                Date
              </label>
              <input type="date" id={id.native} name={name} mix={[input(), withoutScriptOnly]} />
            </>
          )}
          <popover.Context id={id.content} open={open}>
            <button
              id={id.trigger}
              aria-labelledby={`${id.label} ${id.trigger}`}
              mix={[button({ variant: 'outline' }), spreadTriggerStyles, popover.trigger(), scriptOnly]}
            >
              {date ? formatCivilDate(date, locale, { dateStyle: 'medium' }) : 'Select date'}
              <ChevronDownIcon data-icon="inline-end" />
            </button>
            <popover.Portal>
              <div
                aria-label="Choose a date"
                mix={[
                  popover.content({ align: 'start', initialFocus: calendarIn(id.content) }),
                  flushPopover,
                  onPopoverOpenChange((event) => {
                    open = event.open
                    void handle.update()
                  }),
                ]}
              >
                <Calendar
                  today={today}
                  locale={locale}
                  name={scripted() ? name : undefined}
                  value={date}
                  defaultMonth={date ?? undefined}
                  captionLayout="dropdown"
                  endMonth={today && toCivilDate({ year: dateParts(today).year + 5, month: 12, day: 1 })}
                  mix={onCalendarChange((event) => {
                    date = event.value as CivilDate | null
                    open = false
                    void handle.update()
                  })}
                />
              </div>
            </popover.Portal>
          </popover.Context>
        </div>
        <div mix={[field(), timeFieldStyles]}>
          <label for={timeId} mix={field.label()}>
            Time
          </label>
          <input
            type="time"
            id={timeId}
            name={name ? `${name}-time` : undefined}
            step={1}
            defaultValue="10:30:00"
            mix={[input(), timeInputStyles]}
          />
        </div>
      </div>
    )
  }
})

/**
 * A text field that also reads a day in relative words, such as "tomorrow",
 * "in 2 days" or "next week", in English or the user's locale. It counts from
 * `today`, so pass the user's: without it, it counts from the day the server
 * rendered the page. The line below says which day that is. Text it
 * can't read is an error once you leave the field, and submits no day.
 */
export const DatePickerNaturalLanguage = clientEntry(
  import.meta.url,
  function DatePickerNaturalLanguage(handle: Handle<DatePickerProps>) {
    // The server's native field starts two days after its today.
    let served = serverDay(`${handle.id}-native`, 'value')
    let fallbackToday = served ? addDays(served, -2) : todayIn()

    return () => {
      let { today = fallbackToday, locale = 'en-US', name } = handle.props
      return (
        <TypedDayField
          id={handle.id}
          width={20}
          today={today}
          locale={locale}
          name={name}
          label="Schedule Date"
          placeholder="Tomorrow or next week"
          defaultDay={addDays(today, 2)}
          defaultText="In 2 days"
          parse={(text) => parseRelativeDate(text, today, locale) ?? parseWrittenDate(text, locale)}
          invalidMessage={`Enter a day, such as tomorrow, in 2 days or ${formatWrittenDate(today, locale)}.`}
          describe={(date) =>
            date ? (
              <>
                Your post will be published on <span mix={strongStyles}>{formatWrittenDate(date, locale)}</span>.
              </>
            ) : (
              'Type a day, such as tomorrow or next week.'
            )
          }
          captionLayout="dropdown"
          sideOffset={8}
        />
      )
    }
  },
)

const rtl: Record<
  'ar' | 'he' | 'en',
  { locale: string; placeholder: string; choose: string; labels: Partial<CalendarLabels> }
> = {
  ar: {
    locale: 'ar-SA-u-nu-latn',
    placeholder: 'اختر تاريخًا',
    choose: 'اختر تاريخًا',
    labels: { previousMonth: 'الشهر السابق', nextMonth: 'الشهر التالي', month: 'الشهر', year: 'السنة' },
  },
  he: {
    locale: 'he-IL',
    placeholder: 'בחר תאריך',
    choose: 'בחר תאריך',
    labels: { previousMonth: 'החודש הקודם', nextMonth: 'החודש הבא', month: 'חודש', year: 'שנה' },
  },
  en: { locale: 'en-US', placeholder: 'Pick a date', choose: 'Pick a date', labels: {} },
}

/** Right to left, in Arabic or Hebrew: the trigger, the popover and the calendar mirror. In English, they read left to right. */
export const DatePickerRtl = clientEntry(
  import.meta.url,
  function DatePickerRtl(handle: Handle<Omit<DatePickerProps, 'locale'> & { language?: 'ar' | 'he' | 'en' }>) {
    let date: CivilDate | null = null
    let id = ids(handle)
    let scripted = scriptRuns(handle)

    return () => {
      let { today, name, language = 'ar' } = handle.props
      let text = rtl[language]
      let dir = language === 'en' ? ('ltr' as const) : ('rtl' as const)
      return (
        <popover.Context id={id.content}>
          {scripted() ? null : (
            <input
              type="date"
              name={name}
              dir={dir}
              lang={text.locale}
              aria-label={text.choose}
              mix={[input(), fieldWidth(13.25), withoutScriptOnly]}
            />
          )}
          <button
            id={id.trigger}
            dir={dir}
            lang={text.locale}
            data-empty={date ? undefined : ''}
            mix={[
              button({ variant: 'outline' }),
              spreadTriggerStyles,
              fieldWidth(13.25),
              popover.trigger(),
              scriptOnly,
            ]}
          >
            {date ? longDate(date, text.locale) : <span>{text.placeholder}</span>}
            <ChevronDownIcon data-icon="inline-end" />
          </button>
          <popover.Portal>
            <div
              dir={dir}
              aria-label={text.choose}
              mix={[popover.content({ align: 'start', initialFocus: calendarIn(id.content) }), flushPopover]}
            >
              <Calendar
                today={today}
                locale={text.locale}
                labels={text.labels}
                dir={dir}
                name={scripted() ? name : undefined}
                value={date}
                defaultMonth={date ?? undefined}
                mix={onCalendarChange((event) => {
                  date = event.value as CivilDate | null
                  void handle.update()
                })}
              />
            </div>
          </popover.Portal>
        </popover.Context>
      )
    }
  },
)
