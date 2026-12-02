// RemixCN Sidebar 15: https://janhesters.github.io/remixcn/
// Copyright (c) 2026 Jan Hesters. MIT License.
// Adapted from shadcn/ui (MIT, Copyright (c) 2023 shadcn).
// License texts: https://github.com/janhesters/remixcn/blob/main/THIRD_PARTY_NOTICES.md
import { css } from 'remix/component'
import type { Handle } from 'remix/component'

import { dateParts, todayIn, toCivilDate } from '#remixcn/lib/civil-date.ts'
import type { CivilDate } from '#remixcn/lib/civil-date.ts'
import { Calendar } from '#remixcn/ui/calendar.tsx'
import { SidebarGroup, SidebarGroupContent } from '#remixcn/ui/sidebar.tsx'

const styles = {
  group: css({ paddingInline: 0 }),
  calendar: css({ '--cell-size': '2.1rem', backgroundColor: 'transparent' }),
}

/**
 * A month to pick a day in, with dropdowns for the month and year. Pass
 * `today` from the server, so its HTML and the browser's agree.
 */
export function DatePicker(handle: Handle<{ today?: CivilDate }>) {
  let today = handle.props.today ?? todayIn()
  let { year, month } = dateParts(today)
  let picked: CivilDate = toCivilDate({ year, month, day: 12 })

  return () => (
    <SidebarGroup mix={styles.group}>
      <SidebarGroupContent>
        <Calendar mode="single" today={today} defaultValue={picked} captionLayout="dropdown" mix={styles.calendar} />
      </SidebarGroupContent>
    </SidebarGroup>
  )
}
