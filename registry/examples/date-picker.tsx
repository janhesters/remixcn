// RemixCN Date Picker: https://janhesters.github.io/remixcn/
// Copyright (c) 2026 Jan Hesters. MIT License.
// Adapted from shadcn/ui (MIT, Copyright (c) 2023 shadcn).
// License texts: https://github.com/janhesters/remixcn/blob/main/THIRD_PARTY_NOTICES.md
import { clientEntry, css, on, ref } from 'remix/component'
import type { Handle } from 'remix/component'

import {
  addDays,
  addMonths,
  addYears,
  dateParts,
  dayOfWeek,
  daysInMonth,
  formatCivilDate,
  formatCivilDateRange,
  parseCivilDate,
  todayIn,
  toCivilDate,
} from '#remixcn/lib/civil-date.ts'
import type { CivilDate } from '#remixcn/lib/civil-date.ts'
import { CalendarIcon, ChevronDownIcon, XIcon } from '#remixcn/lib/icons.tsx'
import { buttonVariants } from '#remixcn/ui/button.tsx'
import { Calendar, getCalendarFocusTarget } from '#remixcn/ui/calendar.tsx'
import type { CalendarLabels, DateRange } from '#remixcn/ui/calendar.tsx'
import { describedBy, Field, FieldDescription, FieldError, FieldGroup, FieldLabel } from '#remixcn/ui/field.tsx'
import { Input } from '#remixcn/ui/input.tsx'
import { InputGroup, InputGroupAddon, InputGroupButton, InputGroupInput } from '#remixcn/ui/input-group.tsx'
import { Popover, PopoverContent, popoverOpenChangeType, PopoverTrigger, popoverTrigger } from '#remixcn/ui/popover.tsx'

// A date picker is a Popover with a Calendar inside: there is no DatePicker
// part. Each picker here is a client entry. Pass `today` and `locale` from
// the server, so the server HTML and the browser agree on them.
//
// A trigger shows the picked day in words, in the user's locale, and the
// calendar's `name` puts its value, YYYY-MM-DD, into the form. A text field
// takes typed days as YYYY-MM-DD only: a date such as 03/04/2026 means
// different days in different countries, so it is refused, not guessed. The
// text field submits and resets natively, also without JavaScript, when the
// popover can't open and its calendar can't pick.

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
const triggerStyles = css({
  justifyContent: 'flex-start',
  fontWeight: 400,
  '&[data-empty]': { color: 'var(--muted-foreground)' },
})
const spreadTriggerStyles = css({
  justifyContent: 'space-between',
  fontWeight: 400,
  textAlign: 'start',
  '&[data-empty]': { color: 'var(--muted-foreground)' },
})
const rangeTriggerStyles = css({ paddingInline: space(2.5) })
const flushPopover = css({ width: 'auto', padding: 0, overflow: 'hidden' })
// Clearing needs the script; without it, select the text and delete it. The rule beats Button's display.
const scriptOnly = css({ '@media (scripting: none)': { display: 'none !important' } })
// A row, where FieldGroup stacks: the day takes the room the time leaves, and both wrap on a narrow screen.
const rowStyles = css({
  flexDirection: 'row',
  flexWrap: 'wrap',
  alignItems: 'flex-start',
  gap: space(5),
  width: '20rem',
  maxWidth: '100%',
})
const dayFieldStyles = css({ flex: '1 1 8rem', width: 'auto' })
// Input writes 1rem text below 48rem and 0.875rem from there, so the time needs more room on a phone.
const timeFieldStyles = css({ flex: '0 0 8rem', width: 'auto', '@media (min-width: 48rem)': { flexBasis: '7rem' } })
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
    content: `${handle.id}-content`,
  }
}

/** A button that shows the picked day, and a calendar in a popover. */
export const DatePickerDemo = clientEntry(import.meta.url, function DatePickerDemo(handle: Handle<DatePickerProps>) {
  let date: CivilDate | null = null
  let id = ids(handle)

  return () => {
    let { today, locale = 'en-US', name } = handle.props
    return (
      <Popover>
        <PopoverTrigger
          id={id.trigger}
          data-empty={date ? undefined : ''}
          mix={[buttonVariants({ variant: 'outline' }), spreadTriggerStyles, fieldWidth(13.25)]}
        >
          {date ? longDate(date, locale) : <span>Pick a date</span>}
          <ChevronDownIcon data-icon="inline-end" />
        </PopoverTrigger>
        <PopoverContent
          id={id.content}
          align="start"
          aria-label="Choose a date"
          initialFocus={calendarIn(id.content)}
          mix={flushPopover}
        >
          <Calendar
            today={today}
            locale={locale}
            name={name}
            value={date}
            defaultMonth={date ?? undefined}
            onValueChange={(next) => {
              date = next
              void handle.update()
            }}
          />
        </PopoverContent>
      </Popover>
    )
  }
})

/** A labelled field whose trigger opens a calendar that stays open while you pick. */
export const DatePickerBasic = clientEntry(import.meta.url, function DatePickerBasic(handle: Handle<DatePickerProps>) {
  let date: CivilDate | null = null
  let id = ids(handle)

  return () => {
    let { today, locale = 'en-US', name } = handle.props
    return (
      <Field mix={fieldWidth(11)}>
        <FieldLabel id={id.label} for={id.trigger}>
          Date
        </FieldLabel>
        <Popover>
          <PopoverTrigger
            id={id.trigger}
            aria-labelledby={`${id.label} ${id.trigger}`}
            mix={[buttonVariants({ variant: 'outline' }), triggerStyles]}
          >
            {date ? longDate(date, locale) : <span>Pick a date</span>}
          </PopoverTrigger>
          <PopoverContent
            id={id.content}
            align="start"
            aria-label="Choose a date"
            initialFocus={calendarIn(id.content)}
            mix={flushPopover}
          >
            <Calendar
              today={today}
              locale={locale}
              name={name}
              value={date}
              onValueChange={(next) => {
                date = next
                void handle.update()
              }}
            />
          </PopoverContent>
        </Popover>
      </Field>
    )
  }
})

/** A range across two months, written the way the locale writes a range. */
export const DatePickerRange = clientEntry(import.meta.url, function DatePickerRange(handle: Handle<DatePickerProps>) {
  let today = handle.props.today ?? todayIn()
  let from = toCivilDate({ year: dateParts(today).year, month: 1, day: 20 })
  let range: DateRange | null = { from, to: addDays(from, 20) }
  let id = ids(handle)

  return () => {
    let { locale = 'en-US', name } = handle.props
    let label = range
      ? formatCivilDateRange(range.from, range.to ?? range.from, locale, { dateStyle: 'medium' })
      : undefined
    return (
      <Field mix={fieldWidth(15)}>
        <FieldLabel id={id.label} for={id.trigger}>
          Date Picker Range
        </FieldLabel>
        <Popover>
          <PopoverTrigger
            id={id.trigger}
            aria-labelledby={`${id.label} ${id.trigger}`}
            data-empty={range ? undefined : ''}
            mix={[buttonVariants({ variant: 'outline' }), triggerStyles, rangeTriggerStyles]}
          >
            <CalendarIcon data-icon="inline-start" />
            {label ?? <span>Pick a date</span>}
          </PopoverTrigger>
          <PopoverContent
            id={id.content}
            align="start"
            aria-label="Choose dates"
            initialFocus={calendarIn(id.content)}
            mix={flushPopover}
          >
            <Calendar
              today={handle.props.today ?? today}
              locale={locale}
              name={name}
              mode="range"
              defaultMonth={from}
              value={range}
              onValueChange={(next) => {
                range = next
                void handle.update()
              }}
              numberOfMonths={2}
            />
          </PopoverContent>
        </Popover>
      </Field>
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

    return () => {
      let { today, locale = 'en-US', name } = handle.props
      return (
        <Field mix={fieldWidth(11)}>
          <FieldLabel id={id.label} for={id.trigger}>
            Date of birth
          </FieldLabel>
          <Popover open={open}>
            <PopoverTrigger
              id={id.trigger}
              aria-labelledby={`${id.label} ${id.trigger}`}
              mix={[buttonVariants({ variant: 'outline' }), triggerStyles]}
            >
              {date ? formatCivilDate(date, locale, { dateStyle: 'medium' }) : 'Select date'}
            </PopoverTrigger>
            <PopoverContent
              id={id.content}
              align="start"
              aria-label="Choose a date"
              initialFocus={calendarIn(id.content)}
              mix={[
                flushPopover,
                on(popoverOpenChangeType, (event) => {
                  open = event.open
                  void handle.update()
                }),
              ]}
            >
              <Calendar
                today={today}
                locale={locale}
                name={name}
                value={date}
                defaultMonth={date ?? undefined}
                max={today}
                captionLayout="dropdown"
                onValueChange={(next) => {
                  date = next
                  open = false
                  void handle.update()
                }}
              />
            </PopoverContent>
          </Popover>
        </Field>
      )
    }
  },
)

export interface DatePickerInputProps extends DatePickerProps {
  /** The day the field starts with, and returns to on a form reset. */
  defaultValue?: CivilDate
  /** Whether the form needs a day before it submits. */
  required?: boolean
  /** The field's label (defaults to "Subscription Date"). */
  label?: string
}

const invalidMessage = 'Enter a day that exists, as YYYY-MM-DD, such as 2026-06-01.'

/**
 * A text field for a day as YYYY-MM-DD, with a button that opens a calendar.
 * Arrow Down in the field opens it too. The field is the form value, so it
 * submits, validates and resets natively, also without JavaScript; the
 * description repeats the day in words, and a day that doesn't exist is an
 * error, not a guess. Clear empties it.
 */
export const DatePickerInput = clientEntry(
  import.meta.url,
  function DatePickerInput(handle: Handle<DatePickerInputProps>) {
    let inputId = `${handle.id}-input`
    let hintId = `${handle.id}-hint`
    let errorId = `${handle.id}-error`
    let contentId = `${handle.id}-content`
    let input: HTMLInputElement | null = null
    let open = false
    let date = parseCivilDate(handle.props.defaultValue ?? '') ?? null
    let month: CivilDate | undefined = date ?? undefined
    let filled = date !== null
    let invalid = false

    // Reads what the field holds now: typed, autofilled, reset or written by the calendar.
    function read(showError: boolean) {
      if (!input) return
      let text = input.value
      let parsed = parseCivilDate(text)
      let wrong = text.trim() !== '' && !parsed
      input.setCustomValidity(wrong ? invalidMessage : '')
      date = parsed ?? null
      filled = text !== ''
      if (parsed) month = parsed
      if (showError || !wrong) invalid = wrong
      void handle.update()
    }

    function write(next: CivilDate | null) {
      if (!input) return
      input.value = next ?? ''
      read(true)
    }

    // A form reset puts the field back to its default once the reset finished.
    handle.queueTask(() => {
      document.addEventListener(
        'reset',
        (event) => {
          if (!input?.form || event.target !== input.form) return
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
      let { today, locale = 'en-US', name, required, label = 'Subscription Date', defaultValue } = handle.props
      let description =
        date && !invalid
          ? formatCivilDate(date, locale, { dateStyle: 'full' })
          : 'Year, month and day, such as 2026-06-01.'

      return (
        <Field invalid={invalid} mix={fieldWidth(12)}>
          <FieldLabel for={inputId}>{label}</FieldLabel>
          <InputGroup>
            <InputGroupInput
              id={inputId}
              name={name}
              required={required}
              defaultValue={defaultValue}
              placeholder="YYYY-MM-DD"
              pattern="\d{4}-\d{2}-\d{2}"
              autocomplete="off"
              spellcheck="false"
              aria-invalid={invalid ? 'true' : undefined}
              aria-describedby={describedBy(hintId, invalid && errorId)}
              mix={[
                ref((node) => (input = node)),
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
            <InputGroupAddon align="inline-end">
              {filled ? (
                <InputGroupButton
                  size="icon-xs"
                  variant="ghost"
                  aria-label="Clear date"
                  mix={[
                    scriptOnly,
                    on('click', () => {
                      write(null)
                      input?.focus()
                    }),
                  ]}
                >
                  <XIcon />
                </InputGroupButton>
              ) : null}
              <Popover open={open}>
                <InputGroupButton size="icon-xs" variant="ghost" aria-label="Choose a date" mix={popoverTrigger()}>
                  <CalendarIcon />
                </InputGroupButton>
                <PopoverContent
                  id={contentId}
                  align="end"
                  alignOffset={-8}
                  sideOffset={10}
                  aria-label="Choose a date"
                  initialFocus={calendarIn(contentId)}
                  finalFocus={() => input}
                  mix={[
                    flushPopover,
                    on(popoverOpenChangeType, (event) => {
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
                    onMonthChange={(next) => {
                      month = next
                      void handle.update()
                    }}
                    onValueChange={(next) => {
                      open = false
                      write(next)
                    }}
                  />
                </PopoverContent>
              </Popover>
            </InputGroupAddon>
          </InputGroup>
          <FieldDescription id={hintId}>{description}</FieldDescription>
          {invalid ? <FieldError id={errorId}>{invalidMessage}</FieldError> : null}
        </Field>
      )
    }
  },
)

/** A day from a popover that closes once it is picked, and a native time field beside it. */
export const DatePickerTime = clientEntry(import.meta.url, function DatePickerTime(handle: Handle<DatePickerProps>) {
  let date: CivilDate | null = null
  let open = false
  let id = ids(handle)
  let timeId = `${handle.id}-time`

  return () => {
    let { today, locale = 'en-US', name } = handle.props
    return (
      <FieldGroup mix={rowStyles}>
        <Field mix={dayFieldStyles}>
          <FieldLabel id={id.label} for={id.trigger}>
            Date
          </FieldLabel>
          <Popover open={open}>
            <PopoverTrigger
              id={id.trigger}
              aria-labelledby={`${id.label} ${id.trigger}`}
              mix={[buttonVariants({ variant: 'outline' }), spreadTriggerStyles]}
            >
              {date ? formatCivilDate(date, locale, { dateStyle: 'medium' }) : 'Select date'}
              <ChevronDownIcon data-icon="inline-end" />
            </PopoverTrigger>
            <PopoverContent
              id={id.content}
              align="start"
              aria-label="Choose a date"
              initialFocus={calendarIn(id.content)}
              mix={[
                flushPopover,
                on(popoverOpenChangeType, (event) => {
                  open = event.open
                  void handle.update()
                }),
              ]}
            >
              <Calendar
                today={today}
                locale={locale}
                name={name}
                value={date}
                defaultMonth={date ?? undefined}
                captionLayout="dropdown"
                endMonth={today && toCivilDate({ year: dateParts(today).year + 5, month: 12, day: 1 })}
                onValueChange={(next) => {
                  date = next
                  open = false
                  void handle.update()
                }}
              />
            </PopoverContent>
          </Popover>
        </Field>
        <Field mix={timeFieldStyles}>
          <FieldLabel for={timeId}>Time</FieldLabel>
          <Input
            type="time"
            id={timeId}
            name={name ? `${name}-time` : undefined}
            step={1}
            defaultValue="10:30:00"
            mix={timeInputStyles}
          />
        </Field>
      </FieldGroup>
    )
  }
})

const numberWords: Record<string, number> = {
  a: 1,
  an: 1,
  one: 1,
  two: 2,
  three: 3,
  four: 4,
  five: 5,
  six: 6,
  seven: 7,
  eight: 8,
  nine: 9,
  ten: 10,
  eleven: 11,
  twelve: 12,
}
const weekdayNames = ['sunday', 'monday', 'tuesday', 'wednesday', 'thursday', 'friday', 'saturday']
const monthNames = [
  'january',
  'february',
  'march',
  'april',
  'may',
  'june',
  'july',
  'august',
  'september',
  'october',
  'november',
  'december',
]

// A name or the first three letters or more of it, such as "dec" or "sept".
const nameIn = (names: string[], word: string | undefined) =>
  word && word.length >= 3 ? names.findIndex((name) => name.startsWith(word)) : -1
const amountOf = (word: string | undefined) =>
  word === undefined ? undefined : /^\d{1,4}$/.test(word) ? Number(word) : numberWords[word]
type Unit = 'day' | 'week' | 'month' | 'year'
const units: readonly string[] = ['day', 'week', 'month', 'year']
const unitOf = (word: string | undefined): Unit | undefined => {
  let unit = word?.replace(/s$/, '')
  return unit !== undefined && units.includes(unit) ? (unit as Unit) : undefined
}

function shift(date: CivilDate, amount: number, unit: Unit): CivilDate {
  if (unit === 'day') return addDays(date, amount)
  if (unit === 'week') return addDays(date, amount * 7)
  if (unit === 'month') return addMonths(date, amount)
  return addYears(date, amount)
}

// The weekday on or after `from`, or strictly after or before it.
function weekdayFrom(from: CivilDate, weekday: number, step: 'on-or-after' | 'after' | 'before') {
  let days = (weekday - dayOfWeek(from) + 7) % 7
  if (step === 'on-or-after') return addDays(from, days)
  if (step === 'after') return addDays(from, days || 7)
  return addDays(from, -((dayOfWeek(from) - weekday + 7) % 7 || 7))
}

function dayIn(year: number, month: number, dayText: string | undefined): CivilDate | undefined {
  let day = Number(dayText?.replace(/(st|nd|rd|th)$/, ''))
  if (!Number.isInteger(day) || day < 1 || year < 1 || year > 9999 || day > daysInMonth(year, month)) return undefined
  return toCivilDate({ year, month, day })
}

/**
 * Reads a day written in English words, counted from `today`: "today",
 * "tomorrow", "in 2 days", "3 weeks from now", "next month", "next friday",
 * "December 25", "25 Dec 2026", or YYYY-MM-DD. Anything else is `undefined`,
 * also numeric dates such as 03/04/2026, which mean different days in
 * different countries.
 */
export function parseNaturalDate(text: string, today: CivilDate): CivilDate | undefined {
  let iso = parseCivilDate(text)
  if (iso) return iso
  let words = text.toLowerCase().replace(/,/g, ' ').trim().split(/\s+/)
  let [first, second, third, fourth] = words
  let phrase = words.join(' ')

  if (phrase === 'today' || phrase === 'now') return today
  if (phrase === 'tomorrow') return addDays(today, 1)
  if (phrase === 'yesterday') return addDays(today, -1)
  if (phrase === 'the day after tomorrow' || phrase === 'day after tomorrow') return addDays(today, 2)

  if (words.length === 3 && first === 'in' && amountOf(second) !== undefined && unitOf(third)) {
    return shift(today, amountOf(second)!, unitOf(third)!)
  }
  let amount = amountOf(first)
  let unit = unitOf(second)
  if (amount !== undefined && unit) {
    if (words.length === 4 && third === 'from' && fourth === 'now') return shift(today, amount, unit)
    if (words.length === 3 && third === 'later') return shift(today, amount, unit)
    if (words.length === 3 && third === 'ago') return shift(today, -amount, unit)
  }
  if (words.length === 2 && (first === 'next' || first === 'last')) {
    let sign = first === 'next' ? 1 : -1
    if (unitOf(second)) return shift(today, sign, unitOf(second)!)
    let weekday = nameIn(weekdayNames, second)
    if (weekday >= 0) return weekdayFrom(today, weekday, first === 'next' ? 'after' : 'before')
  }
  let weekdayWord =
    words.length === 2 && (first === 'this' || first === 'on') ? second : words.length === 1 ? first : ''
  let weekday = nameIn(weekdayNames, weekdayWord)
  if (weekday >= 0) return weekdayFrom(today, weekday, 'on-or-after')

  if (words.length === 2 || words.length === 3) {
    let year = third === undefined ? dateParts(today).year : /^\d{4}$/.test(third) ? Number(third) : -1
    let month = nameIn(monthNames, first)
    if (month >= 0) return dayIn(year, month + 1, second)
    month = nameIn(monthNames, second)
    if (month >= 0) return dayIn(year, month + 1, first)
  }
  return undefined
}

/** How the field writes a picked day, so it reads it back. */
const wordDate = (date: CivilDate) => formatCivilDate(date, 'en-US', { month: 'long', day: '2-digit', year: 'numeric' })
const scheduleStyles = css({ paddingInline: space(1) })
const strongStyles = css({ fontWeight: 500 })

/**
 * A text field that reads a day in English words, such as "tomorrow" or
 * "next friday", with a button that opens a calendar. Arrow Down in the field
 * opens it too. Text it can't read keeps the last day, and the description
 * says which day that is. Picking a day writes it into the field in words.
 */
export const DatePickerNaturalLanguage = clientEntry(
  import.meta.url,
  function DatePickerNaturalLanguage(handle: Handle<DatePickerProps>) {
    let today = handle.props.today ?? todayIn()
    let inputId = `${handle.id}-input`
    let hintId = `${handle.id}-hint`
    let contentId = `${handle.id}-content`
    let input: HTMLInputElement | null = null
    let open = false
    let date: CivilDate | null = parseNaturalDate('In 2 days', today) ?? null
    let month: CivilDate | undefined = date ?? undefined

    function read() {
      let parsed = input && parseNaturalDate(input.value, handle.props.today ?? today)
      if (!parsed) return
      date = parsed
      month = parsed
      void handle.update()
    }

    // What someone typed before the script ran counts.
    handle.queueTask(read)

    return () => {
      let { locale = 'en-US', name } = handle.props
      return (
        <Field mix={fieldWidth(20)}>
          <FieldLabel for={inputId}>Schedule Date</FieldLabel>
          <InputGroup>
            <InputGroupInput
              id={inputId}
              defaultValue="In 2 days"
              placeholder="Tomorrow or next week"
              autocomplete="off"
              aria-describedby={hintId}
              mix={[
                ref((node) => (input = node)),
                on('input', read),
                on('keydown', (event) => {
                  if (event.key !== 'ArrowDown' || event.altKey || open) return
                  event.preventDefault()
                  open = true
                  void handle.update()
                }),
              ]}
            />
            <InputGroupAddon align="inline-end">
              <Popover open={open}>
                <InputGroupButton size="icon-xs" variant="ghost" aria-label="Select date" mix={popoverTrigger()}>
                  <CalendarIcon />
                </InputGroupButton>
                <PopoverContent
                  id={contentId}
                  align="end"
                  sideOffset={8}
                  aria-label="Choose a date"
                  initialFocus={calendarIn(contentId)}
                  finalFocus={() => input}
                  mix={[
                    flushPopover,
                    on(popoverOpenChangeType, (event) => {
                      open = event.open
                      void handle.update()
                    }),
                  ]}
                >
                  <Calendar
                    today={handle.props.today ?? today}
                    locale={locale}
                    name={name}
                    value={date}
                    month={month}
                    onMonthChange={(next) => {
                      month = next
                      void handle.update()
                    }}
                    captionLayout="dropdown"
                    endMonth={toCivilDate({ year: dateParts(today).year + 5, month: 12, day: 1 })}
                    onValueChange={(next) => {
                      date = next
                      if (next) month = next
                      if (input && next) input.value = wordDate(next)
                      open = false
                      void handle.update()
                    }}
                  />
                </PopoverContent>
              </Popover>
            </InputGroupAddon>
          </InputGroup>
          <FieldDescription id={hintId} mix={scheduleStyles}>
            Your post will be published on <span mix={strongStyles}>{date ? wordDate(date) : '…'}</span>.
          </FieldDescription>
        </Field>
      )
    }
  },
)

const rtl: Record<
  'ar' | 'he',
  { locale: string; placeholder: string; choose: string; labels: Partial<CalendarLabels> }
> = {
  ar: {
    locale: 'ar-SA',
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
}

/** Right to left, in Arabic or Hebrew: the trigger, the popover and the calendar mirror. */
export const DatePickerRtl = clientEntry(
  import.meta.url,
  function DatePickerRtl(handle: Handle<Omit<DatePickerProps, 'locale'> & { language?: 'ar' | 'he' }>) {
    let date: CivilDate | null = null
    let id = ids(handle)

    return () => {
      let { today, name, language = 'ar' } = handle.props
      let text = rtl[language]
      return (
        <Popover>
          <PopoverTrigger
            id={id.trigger}
            dir="rtl"
            lang={text.locale}
            data-empty={date ? undefined : ''}
            mix={[buttonVariants({ variant: 'outline' }), spreadTriggerStyles, fieldWidth(13.25)]}
          >
            {date ? longDate(date, text.locale) : <span>{text.placeholder}</span>}
            <ChevronDownIcon data-icon="inline-end" />
          </PopoverTrigger>
          <PopoverContent
            id={id.content}
            dir="rtl"
            align="start"
            aria-label={text.choose}
            initialFocus={calendarIn(id.content)}
            mix={flushPopover}
          >
            <Calendar
              today={today}
              locale={text.locale}
              labels={text.labels}
              dir="rtl"
              name={name}
              value={date}
              defaultMonth={date ?? undefined}
              onValueChange={(next) => {
                date = next
                void handle.update()
              }}
            />
          </PopoverContent>
        </Popover>
      )
    }
  },
)
