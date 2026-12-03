# Measured differences

Run: 2026-12-03T00:16:44.364Z to 2026-12-03T00:28:37.228Z, chromium 156.0.8078.4, RemixCN at http://localhost:4917/. Desktop 1280×800. Each row compares the first element of its kind (data-slot, else tag) on both sites; colors in sRGB.

## calendar: demo (lead) (light)

45 properties equal. Differences:

| Element and property | shadcn | RemixCN |
| --- | --- | --- |
| calendar radius | 10px | 6px |
| calendar fontSize | 15px | 14px |
| calendar lineHeight | 26.25px | 20px |
| calendar color | rgb(0 0 0) | rgb(10 10 10) |
| calendar size | 214×264.4 | 214×260.3 |
| button | present | absent |
| svg color | rgb(0 0 0) | rgb(10 10 10) |
| span | present | absent |
| select | present | absent |
| table | present | absent |
| thead fontSize | 15px | 14px |
| thead lineHeight | 26.25px | 20px |
| thead color | rgb(0 0 0) | rgb(10 10 10) |
| tr | present | absent |
| th | present | absent |
| tbody fontSize | 15px | 14px |
| tbody lineHeight | 26.25px | 20px |
| tbody color | rgb(0 0 0) | rgb(10 10 10) |
| td | present | absent |
| calendar-months | absent | present |
| calendar-nav | absent | present |
| calendar-previous | absent | present |
| calendar-next | absent | present |
| calendar-month | absent | present |
| calendar-caption | absent | present |
| calendar-dropdowns | absent | present |
| calendar-dropdown-root | absent | present |
| calendar-dropdown | absent | present |
| calendar-caption-label | absent | present |
| calendar-grid | absent | present |
| calendar-weekdays | absent | present |
| calendar-weekday | absent | present |
| calendar-week | absent | present |
| calendar-day | absent | present |
| calendar-day-button | absent | present |

Structure (count of each tag, role and data-slot):

| Element | shadcn | RemixCN |
| --- | --- | --- |
| `button` | 2 | 0 |
| `button[data-slot=button]` | 33 | 0 |
| `button[data-slot=calendar-day-button]` | 0 | 33 |
| `button[data-slot=calendar-next]` | 0 | 1 |
| `button[data-slot=calendar-previous]` | 0 | 1 |
| `div[data-slot=calendar-caption]` | 0 | 1 |
| `div[data-slot=calendar-dropdowns]` | 0 | 1 |
| `div[data-slot=calendar-month]` | 0 | 1 |
| `div[data-slot=calendar-months]` | 0 | 1 |
| `div[data-slot=calendar-nav]` | 0 | 1 |
| `div[data-slot=calendar]` | 1 | 1 |
| `select` | 2 | 0 |
| `select[data-slot=calendar-dropdown]` | 0 | 2 |
| `span[data-slot=calendar-caption-label]` | 0 | 2 |
| `span[data-slot=calendar-dropdown-root]` | 0 | 2 |
| `span[role=status]` | 1 | 0 |
| `svg` | 4 | 4 |
| `table[role=grid]` | 1 | 0 |
| `table[role=grid][data-slot=calendar-grid]` | 0 | 1 |
| `tbody` | 1 | 0 |
| `tbody[role=rowgroup]` | 0 | 1 |
| `td[role=gridcell]` | 35 | 0 |
| `td[role=gridcell][data-slot=calendar-day]` | 0 | 35 |
| `th` | 7 | 0 |
| `th[data-slot=calendar-weekday]` | 0 | 7 |
| `thead` | 1 | 1 |
| `tr` | 6 | 0 |
| `tr[data-slot=calendar-weekdays]` | 0 | 1 |
| `tr[role=row][data-slot=calendar-week]` | 0 | 5 |

ARIA, roles and state only on shadcn: `nav aria-label=…`, `span aria-live=polite`, `span role=status`, `table aria-multiselectable=false`, `th aria-label=…`. Only on RemixCN: `button aria-current=date`, `svg aria-hidden=true`, `tbody role=rowgroup`, `tr role=row`.

Tab order. shadcn: `button Go to the Previous Month` → `select Choose the Month` → `select Choose the Year` → `button Today, Thursday, December 3rd, 2026, sel`. RemixCN: `button Previous month` → `button Next month` → `select Month` → `select Year` → `button Thursday, December 3, 2026`.

## calendar: demo (lead) (dark)

49 properties equal. Differences:

| Element and property | shadcn | RemixCN |
| --- | --- | --- |
| calendar radius | 10px | 6px |
| calendar fontSize | 15px | 14px |
| calendar lineHeight | 26.25px | 20px |
| calendar size | 214×264.4 | 214×260.3 |
| button | present | absent |
| span | present | absent |
| select | present | absent |
| table | present | absent |
| thead fontSize | 15px | 14px |
| thead lineHeight | 26.25px | 20px |
| tr | present | absent |
| th | present | absent |
| tbody fontSize | 15px | 14px |
| tbody lineHeight | 26.25px | 20px |
| td | present | absent |
| calendar-months | absent | present |
| calendar-nav | absent | present |
| calendar-previous | absent | present |
| calendar-next | absent | present |
| calendar-month | absent | present |
| calendar-caption | absent | present |
| calendar-dropdowns | absent | present |
| calendar-dropdown-root | absent | present |
| calendar-dropdown | absent | present |
| calendar-caption-label | absent | present |
| calendar-grid | absent | present |
| calendar-weekdays | absent | present |
| calendar-weekday | absent | present |
| calendar-week | absent | present |
| calendar-day | absent | present |
| calendar-day-button | absent | present |

## calendar: persian hijri (light)

No pair to measure: shadcn measured; RemixCN has no counterpart.

## calendar: persian hijri (dark)

No pair to measure: shadcn measured; RemixCN has no counterpart.

## calendar: basic (light)

45 properties equal. Differences:

| Element and property | shadcn | RemixCN |
| --- | --- | --- |
| calendar radius | 10px | 6px |
| calendar fontSize | 15px | 14px |
| calendar lineHeight | 26.25px | 20px |
| calendar color | rgb(0 0 0) | rgb(10 10 10) |
| calendar size | 214×264.4 | 214×260.3 |
| button | present | absent |
| svg color | rgb(0 0 0) | rgb(10 10 10) |
| span | present | absent |
| table | present | absent |
| thead fontSize | 15px | 14px |
| thead lineHeight | 26.25px | 20px |
| thead color | rgb(0 0 0) | rgb(10 10 10) |
| tr | present | absent |
| th | present | absent |
| tbody fontSize | 15px | 14px |
| tbody lineHeight | 26.25px | 20px |
| tbody color | rgb(0 0 0) | rgb(10 10 10) |
| td | present | absent |
| calendar-months | absent | present |
| calendar-nav | absent | present |
| calendar-previous | absent | present |
| calendar-next | absent | present |
| calendar-month | absent | present |
| calendar-caption | absent | present |
| calendar-caption-label | absent | present |
| calendar-grid | absent | present |
| calendar-weekdays | absent | present |
| calendar-weekday | absent | present |
| calendar-week | absent | present |
| calendar-day | absent | present |
| calendar-day-button | absent | present |

Structure (count of each tag, role and data-slot):

| Element | shadcn | RemixCN |
| --- | --- | --- |
| `button` | 2 | 0 |
| `button[data-slot=button]` | 35 | 0 |
| `button[data-slot=calendar-day-button]` | 0 | 35 |
| `button[data-slot=calendar-next]` | 0 | 1 |
| `button[data-slot=calendar-previous]` | 0 | 1 |
| `div[data-slot=calendar-caption]` | 0 | 1 |
| `div[data-slot=calendar-month]` | 0 | 1 |
| `div[data-slot=calendar-months]` | 0 | 1 |
| `div[data-slot=calendar-nav]` | 0 | 1 |
| `div[data-slot=calendar]` | 1 | 1 |
| `span[data-slot=calendar-caption-label]` | 0 | 1 |
| `span[role=status]` | 1 | 0 |
| `svg` | 2 | 2 |
| `table[role=grid]` | 1 | 0 |
| `table[role=grid][data-slot=calendar-grid]` | 0 | 1 |
| `tbody` | 1 | 0 |
| `tbody[role=rowgroup]` | 0 | 1 |
| `td[role=gridcell]` | 35 | 0 |
| `td[role=gridcell][data-slot=calendar-day]` | 0 | 35 |
| `th` | 7 | 0 |
| `th[data-slot=calendar-weekday]` | 0 | 7 |
| `thead` | 1 | 1 |
| `tr` | 6 | 0 |
| `tr[data-slot=calendar-weekdays]` | 0 | 1 |
| `tr[role=row][data-slot=calendar-week]` | 0 | 5 |

ARIA, roles and state only on shadcn: `nav aria-label=…`, `span role=status`, `table aria-multiselectable=false`, `th aria-label=…`. Only on RemixCN: `button aria-current=date`, `svg aria-hidden=true`, `tbody role=rowgroup`, `tr role=row`.

Tab order. shadcn: `button Go to the Previous Month` → `button Go to the Next Month` → `button Today, Thursday, December 3rd, 2026`. RemixCN: `button Previous month` → `button Next month` → `button Thursday, December 3, 2026`.

## calendar: basic (dark)

49 properties equal. Differences:

| Element and property | shadcn | RemixCN |
| --- | --- | --- |
| calendar radius | 10px | 6px |
| calendar fontSize | 15px | 14px |
| calendar lineHeight | 26.25px | 20px |
| calendar size | 214×264.4 | 214×260.3 |
| button | present | absent |
| span | present | absent |
| table | present | absent |
| thead fontSize | 15px | 14px |
| thead lineHeight | 26.25px | 20px |
| tr | present | absent |
| th | present | absent |
| tbody fontSize | 15px | 14px |
| tbody lineHeight | 26.25px | 20px |
| td | present | absent |
| calendar-months | absent | present |
| calendar-nav | absent | present |
| calendar-previous | absent | present |
| calendar-next | absent | present |
| calendar-month | absent | present |
| calendar-caption | absent | present |
| calendar-caption-label | absent | present |
| calendar-grid | absent | present |
| calendar-weekdays | absent | present |
| calendar-weekday | absent | present |
| calendar-week | absent | present |
| calendar-day | absent | present |
| calendar-day-button | absent | present |

## calendar: range (light)

45 properties equal. Differences:

| Element and property | shadcn | RemixCN |
| --- | --- | --- |
| calendar radius | 10px | 6px |
| calendar fontSize | 15px | 14px |
| calendar lineHeight | 26.25px | 20px |
| calendar color | rgb(0 0 0) | rgb(10 10 10) |
| calendar size | 426×264.4 | 426×260.3 |
| button | present | absent |
| svg color | rgb(0 0 0) | rgb(10 10 10) |
| span | present | absent |
| table | present | absent |
| thead fontSize | 15px | 14px |
| thead lineHeight | 26.25px | 20px |
| thead color | rgb(0 0 0) | rgb(10 10 10) |
| tr | present | absent |
| th | present | absent |
| tbody fontSize | 15px | 14px |
| tbody lineHeight | 26.25px | 20px |
| tbody color | rgb(0 0 0) | rgb(10 10 10) |
| td | present | absent |
| calendar-months | absent | present |
| calendar-nav | absent | present |
| calendar-previous | absent | present |
| calendar-next | absent | present |
| calendar-month | absent | present |
| calendar-caption | absent | present |
| calendar-caption-label | absent | present |
| calendar-grid | absent | present |
| calendar-weekdays | absent | present |
| calendar-weekday | absent | present |
| calendar-week | absent | present |
| calendar-day | absent | present |
| calendar-day-button | absent | present |

Structure (count of each tag, role and data-slot):

| Element | shadcn | RemixCN |
| --- | --- | --- |
| `button` | 2 | 0 |
| `button[data-slot=button]` | 63 | 0 |
| `button[data-slot=calendar-day-button]` | 0 | 63 |
| `button[data-slot=calendar-next]` | 0 | 1 |
| `button[data-slot=calendar-previous]` | 0 | 1 |
| `div[data-slot=calendar-caption]` | 0 | 2 |
| `div[data-slot=calendar-month]` | 0 | 2 |
| `div[data-slot=calendar-months]` | 0 | 1 |
| `div[data-slot=calendar-nav]` | 0 | 1 |
| `div[data-slot=calendar]` | 1 | 1 |
| `span[data-slot=calendar-caption-label]` | 0 | 2 |
| `span[role=status]` | 2 | 0 |
| `svg` | 2 | 2 |
| `table[role=grid]` | 2 | 0 |
| `table[role=grid][data-slot=calendar-grid]` | 0 | 2 |
| `tbody` | 2 | 0 |
| `tbody[role=rowgroup]` | 0 | 2 |
| `td[role=gridcell]` | 63 | 0 |
| `td[role=gridcell][data-slot=calendar-day]` | 0 | 63 |
| `th` | 14 | 0 |
| `th[data-slot=calendar-weekday]` | 0 | 14 |
| `thead` | 2 | 2 |
| `tr` | 11 | 0 |
| `tr[data-slot=calendar-weekdays]` | 0 | 2 |
| `tr[role=row][data-slot=calendar-week]` | 0 | 9 |

ARIA, roles and state only on shadcn: `nav aria-label=…`, `span role=status`, `th aria-label=…`. Only on RemixCN: `svg aria-hidden=true`, `tbody role=rowgroup`, `tr role=row`.

Tab order. shadcn: `button Go to the Previous Month` → `button Go to the Next Month` → `button Monday, January 12th, 2026, selected`. RemixCN: `button Previous month` → `button Next month` → `button Monday, January 12, 2026`.

## calendar: range (dark)

49 properties equal. Differences:

| Element and property | shadcn | RemixCN |
| --- | --- | --- |
| calendar radius | 10px | 6px |
| calendar fontSize | 15px | 14px |
| calendar lineHeight | 26.25px | 20px |
| calendar size | 426×264.4 | 426×260.3 |
| button | present | absent |
| span | present | absent |
| table | present | absent |
| thead fontSize | 15px | 14px |
| thead lineHeight | 26.25px | 20px |
| tr | present | absent |
| th | present | absent |
| tbody fontSize | 15px | 14px |
| tbody lineHeight | 26.25px | 20px |
| td | present | absent |
| calendar-months | absent | present |
| calendar-nav | absent | present |
| calendar-previous | absent | present |
| calendar-next | absent | present |
| calendar-month | absent | present |
| calendar-caption | absent | present |
| calendar-caption-label | absent | present |
| calendar-grid | absent | present |
| calendar-weekdays | absent | present |
| calendar-weekday | absent | present |
| calendar-week | absent | present |
| calendar-day | absent | present |
| calendar-day-button | absent | present |

## calendar: month and year selector (light)

45 properties equal. Differences:

| Element and property | shadcn | RemixCN |
| --- | --- | --- |
| calendar radius | 10px | 6px |
| calendar fontSize | 15px | 14px |
| calendar lineHeight | 26.25px | 20px |
| calendar color | rgb(0 0 0) | rgb(10 10 10) |
| calendar size | 214×264.4 | 214×260.3 |
| button | present | absent |
| svg color | rgb(0 0 0) | rgb(10 10 10) |
| span | present | absent |
| select | present | absent |
| table | present | absent |
| thead fontSize | 15px | 14px |
| thead lineHeight | 26.25px | 20px |
| thead color | rgb(0 0 0) | rgb(10 10 10) |
| tr | present | absent |
| th | present | absent |
| tbody fontSize | 15px | 14px |
| tbody lineHeight | 26.25px | 20px |
| tbody color | rgb(0 0 0) | rgb(10 10 10) |
| td | present | absent |
| calendar-months | absent | present |
| calendar-nav | absent | present |
| calendar-previous | absent | present |
| calendar-next | absent | present |
| calendar-month | absent | present |
| calendar-caption | absent | present |
| calendar-dropdowns | absent | present |
| calendar-dropdown-root | absent | present |
| calendar-dropdown | absent | present |
| calendar-caption-label | absent | present |
| calendar-grid | absent | present |
| calendar-weekdays | absent | present |
| calendar-weekday | absent | present |
| calendar-week | absent | present |
| calendar-day | absent | present |
| calendar-day-button | absent | present |

Structure (count of each tag, role and data-slot):

| Element | shadcn | RemixCN |
| --- | --- | --- |
| `button` | 2 | 0 |
| `button[data-slot=button]` | 33 | 0 |
| `button[data-slot=calendar-day-button]` | 0 | 33 |
| `button[data-slot=calendar-next]` | 0 | 1 |
| `button[data-slot=calendar-previous]` | 0 | 1 |
| `div[data-slot=calendar-caption]` | 0 | 1 |
| `div[data-slot=calendar-dropdowns]` | 0 | 1 |
| `div[data-slot=calendar-month]` | 0 | 1 |
| `div[data-slot=calendar-months]` | 0 | 1 |
| `div[data-slot=calendar-nav]` | 0 | 1 |
| `div[data-slot=calendar]` | 1 | 1 |
| `select` | 2 | 0 |
| `select[data-slot=calendar-dropdown]` | 0 | 2 |
| `span[data-slot=calendar-caption-label]` | 0 | 2 |
| `span[data-slot=calendar-dropdown-root]` | 0 | 2 |
| `span[role=status]` | 1 | 0 |
| `svg` | 4 | 4 |
| `table[role=grid]` | 1 | 0 |
| `table[role=grid][data-slot=calendar-grid]` | 0 | 1 |
| `tbody` | 1 | 0 |
| `tbody[role=rowgroup]` | 0 | 1 |
| `td[role=gridcell]` | 35 | 0 |
| `td[role=gridcell][data-slot=calendar-day]` | 0 | 35 |
| `th` | 7 | 0 |
| `th[data-slot=calendar-weekday]` | 0 | 7 |
| `thead` | 1 | 1 |
| `tr` | 6 | 0 |
| `tr[data-slot=calendar-weekdays]` | 0 | 1 |
| `tr[role=row][data-slot=calendar-week]` | 0 | 5 |

ARIA, roles and state only on shadcn: `nav aria-label=…`, `span aria-live=polite`, `span role=status`, `table aria-multiselectable=false`, `th aria-label=…`. Only on RemixCN: `button aria-current=date`, `svg aria-hidden=true`, `tbody role=rowgroup`, `tr role=row`.

Tab order. shadcn: `button Go to the Previous Month` → `select Choose the Month` → `select Choose the Year` → `button Today, Thursday, December 3rd, 2026`. RemixCN: `button Previous month` → `button Next month` → `select Month` → `select Year` → `button Thursday, December 3, 2026`.

## calendar: month and year selector (dark)

49 properties equal. Differences:

| Element and property | shadcn | RemixCN |
| --- | --- | --- |
| calendar radius | 10px | 6px |
| calendar fontSize | 15px | 14px |
| calendar lineHeight | 26.25px | 20px |
| calendar size | 214×264.4 | 214×260.3 |
| button | present | absent |
| span | present | absent |
| select | present | absent |
| table | present | absent |
| thead fontSize | 15px | 14px |
| thead lineHeight | 26.25px | 20px |
| tr | present | absent |
| th | present | absent |
| tbody fontSize | 15px | 14px |
| tbody lineHeight | 26.25px | 20px |
| td | present | absent |
| calendar-months | absent | present |
| calendar-nav | absent | present |
| calendar-previous | absent | present |
| calendar-next | absent | present |
| calendar-month | absent | present |
| calendar-caption | absent | present |
| calendar-dropdowns | absent | present |
| calendar-dropdown-root | absent | present |
| calendar-dropdown | absent | present |
| calendar-caption-label | absent | present |
| calendar-grid | absent | present |
| calendar-weekdays | absent | present |
| calendar-weekday | absent | present |
| calendar-week | absent | present |
| calendar-day | absent | present |
| calendar-day-button | absent | present |

## calendar: presets (light)

88 properties equal. Differences:

| Element and property | shadcn | RemixCN |
| --- | --- | --- |
| card radius | 14px | 10px |
| card padding | 12px 0px 0px | 16px 0px |
| card margin | 0px 129px | 0px |
| card color | rgb(0 0 0) | rgb(10 10 10) |
| card border | none | top 1px solid rgb(10 10 10 / 0.10), right 1px solid rgb(10 10 10 / 0.10), bottom 1px solid rgb(10 10 10 / 0.10), left 1px solid rgb(10 10 10 / 0.10) |
| card shadow | rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, oklab(0 0 0 / 0.1) 0px 0px 0px 1px, rgba(0, 0, 0, 0) 0px 0px 0px 0px | rgba(0, 0, 0, 0.05) 0px 1px 2px 0px |
| card gap | 12px | 16px |
| card size | 300×461.3 | 300×487.3 |
| card-content padding | 0px 12px | 0px 16px |
| card-content color | rgb(0 0 0) | rgb(10 10 10) |
| calendar color | rgb(0 0 0) | rgb(10 10 10) |
| button radius | 10px | 4px |
| button padding | 0px | 4px 10px |
| button color | rgb(0 0 0) | rgb(10 10 10) |
| button background | transparent | rgb(255 255 255) |
| button border | top 1px solid transparent, right 1px solid transparent, bottom 1px solid transparent, left 1px solid transparent | top 1px solid rgb(229 229 229), right 1px solid rgb(229 229 229), bottom 1px solid rgb(229 229 229), left 1px solid rgb(229 229 229) |
| button shadow | none | rgba(0, 0, 0, 0.05) 0px 1px 2px 0px |
| button gap | 6px | 4px |
| button size | 38×38 | 68.8×32 |
| svg color | rgb(0 0 0) | rgb(10 10 10) |
| span | present | absent |
| table | present | absent |
| thead color | rgb(0 0 0) | rgb(10 10 10) |
| tr | present | absent |
| th | present | absent |
| tbody color | rgb(0 0 0) | rgb(10 10 10) |
| td | present | absent |
| card-footer radius | 0px 0px 14px 14px | 0px |
| card-footer padding | 12px | 16px 16px 0px |
| card-footer color | rgb(0 0 0) | rgb(10 10 10) |
| card-footer background | rgb(245 245 245 / 0.50) | transparent |
| calendar-months | absent | present |
| calendar-nav | absent | present |
| calendar-previous | absent | present |
| calendar-next | absent | present |
| calendar-month | absent | present |
| calendar-caption | absent | present |
| calendar-caption-label | absent | present |
| calendar-grid | absent | present |
| calendar-weekdays | absent | present |
| calendar-weekday | absent | present |
| calendar-week | absent | present |
| calendar-day | absent | present |
| calendar-day-button | absent | present |

Structure (count of each tag, role and data-slot):

| Element | shadcn | RemixCN |
| --- | --- | --- |
| `button` | 2 | 0 |
| `button[data-slot=button]` | 47 | 5 |
| `button[data-slot=calendar-day-button]` | 0 | 42 |
| `button[data-slot=calendar-next]` | 0 | 1 |
| `button[data-slot=calendar-previous]` | 0 | 1 |
| `div[data-slot=calendar-caption]` | 0 | 1 |
| `div[data-slot=calendar-month]` | 0 | 1 |
| `div[data-slot=calendar-months]` | 0 | 1 |
| `div[data-slot=calendar-nav]` | 0 | 1 |
| `div[data-slot=calendar]` | 1 | 1 |
| `div[data-slot=card-content]` | 1 | 1 |
| `div[data-slot=card-footer]` | 1 | 1 |
| `div[data-slot=card]` | 1 | 1 |
| `span[data-slot=calendar-caption-label]` | 0 | 1 |
| `span[role=status]` | 1 | 0 |
| `svg` | 2 | 2 |
| `table[role=grid]` | 1 | 0 |
| `table[role=grid][data-slot=calendar-grid]` | 0 | 1 |
| `tbody` | 1 | 0 |
| `tbody[role=rowgroup]` | 0 | 1 |
| `td[role=gridcell]` | 42 | 0 |
| `td[role=gridcell][data-slot=calendar-day]` | 0 | 42 |
| `th` | 7 | 0 |
| `th[data-slot=calendar-weekday]` | 0 | 7 |
| `thead` | 1 | 1 |
| `tr` | 7 | 0 |
| `tr[data-slot=calendar-weekdays]` | 0 | 1 |
| `tr[role=row][data-slot=calendar-week]` | 0 | 6 |

ARIA, roles and state only on shadcn: `nav aria-label=…`, `span role=status`, `table aria-multiselectable=false`, `th aria-label=…`. Only on RemixCN: `button aria-current=date`, `svg aria-hidden=true`, `tbody role=rowgroup`, `tr role=row`.

Tab order. shadcn: `button Go to the Previous Month` → `button Go to the Next Month` → `button Today, Thursday, December 3rd, 2026` → `button Today` → `button Tomorrow` → `button In 3 days` → `button In a week` → `button In 2 weeks`. RemixCN: `button Previous month` → `button Next month` → `button Thursday, December 3, 2026` → `button Today` → `button Tomorrow` → `button In 3 days` → `button In a week` → `button In 2 weeks`.

## calendar: presets (dark)

96 properties equal. Differences:

| Element and property | shadcn | RemixCN |
| --- | --- | --- |
| card radius | 14px | 10px |
| card padding | 12px 0px 0px | 16px 0px |
| card margin | 0px 129px | 0px |
| card border | none | top 1px solid rgb(245 245 245 / 0.10), right 1px solid rgb(245 245 245 / 0.10), bottom 1px solid rgb(245 245 245 / 0.10), left 1px solid rgb(245 245 245 / 0.10) |
| card shadow | rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, oklab(0.984998 -0.00000956654 0.0000230074 / 0.1) 0px 0px 0px 1px, rgba(0, 0, 0, 0) 0px 0px 0px 0px | rgba(0, 0, 0, 0.05) 0px 1px 2px 0px |
| card gap | 12px | 16px |
| card size | 300×461.3 | 300×487.3 |
| card-content padding | 0px 12px | 0px 16px |
| button radius | 10px | 4px |
| button padding | 0px | 4px 10px |
| button background | transparent | rgb(116 116 116 / 0.30) |
| button border | top 1px solid transparent, right 1px solid transparent, bottom 1px solid transparent, left 1px solid transparent | top 1px solid rgb(115 115 115), right 1px solid rgb(115 115 115), bottom 1px solid rgb(115 115 115), left 1px solid rgb(115 115 115) |
| button shadow | none | rgba(0, 0, 0, 0.05) 0px 1px 2px 0px |
| button gap | 6px | 4px |
| button size | 38×38 | 68.8×32 |
| span | present | absent |
| table | present | absent |
| tr | present | absent |
| th | present | absent |
| td | present | absent |
| card-footer radius | 0px 0px 14px 14px | 0px |
| card-footer padding | 12px | 16px 16px 0px |
| card-footer background | rgb(38 38 38 / 0.50) | transparent |
| calendar-months | absent | present |
| calendar-nav | absent | present |
| calendar-previous | absent | present |
| calendar-next | absent | present |
| calendar-month | absent | present |
| calendar-caption | absent | present |
| calendar-caption-label | absent | present |
| calendar-grid | absent | present |
| calendar-weekdays | absent | present |
| calendar-weekday | absent | present |
| calendar-week | absent | present |
| calendar-day | absent | present |
| calendar-day-button | absent | present |

## calendar: date and time (light)

152 properties equal. Differences:

| Element and property | shadcn | RemixCN |
| --- | --- | --- |
| card radius | 14px | 10px |
| card padding | 12px 0px 0px | 16px 0px |
| card margin | 0px 169px | 0px 141px |
| card color | rgb(0 0 0) | rgb(10 10 10) |
| card border | none | top 1px solid rgb(10 10 10 / 0.10), right 1px solid rgb(10 10 10 / 0.10), bottom 1px solid rgb(10 10 10 / 0.10), left 1px solid rgb(10 10 10 / 0.10) |
| card shadow | rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, oklab(0 0 0 / 0.1) 0px 0px 0px 1px, rgba(0, 0, 0, 0) 0px 0px 0px 0px | rgba(0, 0, 0, 0.05) 0px 1px 2px 0px |
| card gap | 12px | 16px |
| card size | 220×429.8 | 230×471.8 |
| card-content padding | 0px 12px | 0px 16px |
| card-content color | rgb(0 0 0) | rgb(10 10 10) |
| calendar color | rgb(0 0 0) | rgb(10 10 10) |
| button | present | absent |
| svg color | rgb(0 0 0) | rgb(10 10 10) |
| span | present | absent |
| table | present | absent |
| thead color | rgb(0 0 0) | rgb(10 10 10) |
| tr | present | absent |
| th | present | absent |
| tbody color | rgb(0 0 0) | rgb(10 10 10) |
| td | present | absent |
| card-footer radius | 0px 0px 14px 14px | 0px |
| card-footer padding | 12px | 16px 16px 0px |
| card-footer color | rgb(0 0 0) | rgb(10 10 10) |
| card-footer gap | normal | 8px |
| field-group color | rgb(0 0 0) | rgb(10 10 10) |
| field-group gap | 20px | 28px |
| field color | rgb(0 0 0) | rgb(10 10 10) |
| field gap | 8px | 12px |
| field size | 196×59.3 | 196×67.3 |
| field-label color | rgb(0 0 0) | rgb(10 10 10) |
| input-group radius | 10px | 4px |
| input-group color | rgb(0 0 0) | rgb(10 10 10) |
| input-group border | top 1px solid rgb(229 229 229), right 1px solid rgb(229 229 229), bottom 1px solid rgb(229 229 229), left 1px solid rgb(229 229 229) | top 1px solid rgb(134 134 134), right 1px solid rgb(134 134 134), bottom 1px solid rgb(134 134 134), left 1px solid rgb(134 134 134) |
| input-group shadow | none | rgba(0, 0, 0, 0.05) 0px 1px 2px 0px |
| input-group size | 196×32 | 196×36 |
| input-group-control color | rgb(0 0 0) | rgb(10 10 10) |
| input-group-control shadow | rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, lab(0 0 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px | none |
| input-group-addon padding | 6px 0px 6px 8px | 0px 0px 0px 8px |
| input-group-addon color | rgb(115 115 115) | rgb(110 111 111) |
| calendar-months | absent | present |
| calendar-nav | absent | present |
| calendar-previous | absent | present |
| calendar-next | absent | present |
| calendar-month | absent | present |
| calendar-caption | absent | present |
| calendar-caption-label | absent | present |
| calendar-grid | absent | present |
| calendar-weekdays | absent | present |
| calendar-weekday | absent | present |
| calendar-week | absent | present |
| calendar-day | absent | present |
| calendar-day-button | absent | present |

Structure (count of each tag, role and data-slot):

| Element | shadcn | RemixCN |
| --- | --- | --- |
| `button` | 2 | 0 |
| `button[data-slot=button]` | 35 | 0 |
| `button[data-slot=calendar-day-button]` | 0 | 35 |
| `button[data-slot=calendar-next]` | 0 | 1 |
| `button[data-slot=calendar-previous]` | 0 | 1 |
| `div[data-slot=calendar-caption]` | 0 | 1 |
| `div[data-slot=calendar-month]` | 0 | 1 |
| `div[data-slot=calendar-months]` | 0 | 1 |
| `div[data-slot=calendar-nav]` | 0 | 1 |
| `div[data-slot=calendar]` | 1 | 1 |
| `div[data-slot=card-content]` | 1 | 1 |
| `div[data-slot=card-footer]` | 1 | 1 |
| `div[data-slot=card]` | 1 | 1 |
| `div[data-slot=field-group]` | 1 | 1 |
| `div[role=group][data-slot=field]` | 2 | 2 |
| `div[role=group][data-slot=input-group-addon]` | 2 | 2 |
| `div[role=group][data-slot=input-group]` | 2 | 2 |
| `input[data-slot=input-group-control]` | 2 | 2 |
| `label[data-slot=field-label]` | 2 | 2 |
| `span[data-slot=calendar-caption-label]` | 0 | 1 |
| `span[role=status]` | 1 | 0 |
| `svg` | 4 | 4 |
| `table[role=grid]` | 1 | 0 |
| `table[role=grid][data-slot=calendar-grid]` | 0 | 1 |
| `tbody` | 1 | 0 |
| `tbody[role=rowgroup]` | 0 | 1 |
| `td[role=gridcell]` | 35 | 0 |
| `td[role=gridcell][data-slot=calendar-day]` | 0 | 35 |
| `th` | 7 | 0 |
| `th[data-slot=calendar-weekday]` | 0 | 7 |
| `thead` | 1 | 1 |
| `tr` | 6 | 0 |
| `tr[data-slot=calendar-weekdays]` | 0 | 1 |
| `tr[role=row][data-slot=calendar-week]` | 0 | 5 |

ARIA, roles and state only on shadcn: `nav aria-label=…`, `span role=status`, `table aria-multiselectable=false`, `th aria-label=…`. Only on RemixCN: `button aria-current=date`, `svg aria-hidden=true`, `tbody role=rowgroup`, `tr role=row`.

Tab order. shadcn: `button Go to the Previous Month` → `button Go to the Next Month` → `button Saturday, December 12th, 2026, selected` → `input` → `input` → `input` → `input` → `input` → `input` → `input` → `input`. RemixCN: `button Previous month` → `button Next month` → `button Saturday, December 12, 2026` → `input` → `input` → `input` → `input` → `input` → `input` → `input` → `input`.

## calendar: date and time (dark)

164 properties equal. Differences:

| Element and property | shadcn | RemixCN |
| --- | --- | --- |
| card radius | 14px | 10px |
| card padding | 12px 0px 0px | 16px 0px |
| card margin | 0px 169px | 0px 141px |
| card border | none | top 1px solid rgb(245 245 245 / 0.10), right 1px solid rgb(245 245 245 / 0.10), bottom 1px solid rgb(245 245 245 / 0.10), left 1px solid rgb(245 245 245 / 0.10) |
| card shadow | rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, oklab(0.984998 -0.00000956654 0.0000230074 / 0.1) 0px 0px 0px 1px, rgba(0, 0, 0, 0) 0px 0px 0px 0px | rgba(0, 0, 0, 0.05) 0px 1px 2px 0px |
| card gap | 12px | 16px |
| card size | 220×429.8 | 230×471.8 |
| card-content padding | 0px 12px | 0px 16px |
| button | present | absent |
| span | present | absent |
| table | present | absent |
| tr | present | absent |
| th | present | absent |
| td | present | absent |
| card-footer radius | 0px 0px 14px 14px | 0px |
| card-footer padding | 12px | 16px 16px 0px |
| card-footer gap | normal | 8px |
| field-group gap | 20px | 28px |
| field gap | 8px | 12px |
| field size | 196×59.3 | 196×67.3 |
| input-group radius | 10px | 4px |
| input-group background | rgb(255 255 255 / 0.04) | rgb(116 116 116 / 0.30) |
| input-group border | top 1px solid rgb(255 255 255 / 0.15), right 1px solid rgb(255 255 255 / 0.15), bottom 1px solid rgb(255 255 255 / 0.15), left 1px solid rgb(255 255 255 / 0.15) | top 1px solid rgb(115 115 115), right 1px solid rgb(115 115 115), bottom 1px solid rgb(115 115 115), left 1px solid rgb(115 115 115) |
| input-group shadow | none | rgba(0, 0, 0, 0.05) 0px 1px 2px 0px |
| input-group size | 196×32 | 196×36 |
| input-group-control shadow | rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, lab(98.26 0 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px | none |
| input-group-addon padding | 6px 0px 6px 8px | 0px 0px 0px 8px |
| calendar-months | absent | present |
| calendar-nav | absent | present |
| calendar-previous | absent | present |
| calendar-next | absent | present |
| calendar-month | absent | present |
| calendar-caption | absent | present |
| calendar-caption-label | absent | present |
| calendar-grid | absent | present |
| calendar-weekdays | absent | present |
| calendar-weekday | absent | present |
| calendar-week | absent | present |
| calendar-day | absent | present |
| calendar-day-button | absent | present |

## calendar: booked dates (light)

73 properties equal. Differences:

| Element and property | shadcn | RemixCN |
| --- | --- | --- |
| card radius | 14px | 10px |
| card margin | 0px 173px | 0px |
| card color | rgb(0 0 0) | rgb(10 10 10) |
| card border | none | top 1px solid rgb(10 10 10 / 0.10), right 1px solid rgb(10 10 10 / 0.10), bottom 1px solid rgb(10 10 10 / 0.10), left 1px solid rgb(10 10 10 / 0.10) |
| card shadow | rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, oklab(0 0 0 / 0.1) 0px 0px 0px 1px, rgba(0, 0, 0, 0) 0px 0px 0px 0px | rgba(0, 0, 0, 0.05) 0px 1px 2px 0px |
| card gap | 16px | 24px |
| card size | 212×258.3 | 214×260.3 |
| card-content color | rgb(0 0 0) | rgb(10 10 10) |
| calendar color | rgb(0 0 0) | rgb(10 10 10) |
| button | present | absent |
| svg color | rgb(0 0 0) | rgb(10 10 10) |
| span | present | absent |
| table | present | absent |
| thead color | rgb(0 0 0) | rgb(10 10 10) |
| tr | present | absent |
| th | present | absent |
| tbody color | rgb(0 0 0) | rgb(10 10 10) |
| td | present | absent |
| calendar-months | absent | present |
| calendar-nav | absent | present |
| calendar-previous | absent | present |
| calendar-next | absent | present |
| calendar-month | absent | present |
| calendar-caption | absent | present |
| calendar-caption-label | absent | present |
| calendar-grid | absent | present |
| calendar-weekdays | absent | present |
| calendar-weekday | absent | present |
| calendar-week | absent | present |
| calendar-day | absent | present |
| calendar-day-button | absent | present |

Structure (count of each tag, role and data-slot):

| Element | shadcn | RemixCN |
| --- | --- | --- |
| `button` | 2 | 0 |
| `button[data-slot=button]` | 35 | 0 |
| `button[data-slot=calendar-day-button]` | 0 | 35 |
| `button[data-slot=calendar-next]` | 0 | 1 |
| `button[data-slot=calendar-previous]` | 0 | 1 |
| `div[data-slot=calendar-caption]` | 0 | 1 |
| `div[data-slot=calendar-month]` | 0 | 1 |
| `div[data-slot=calendar-months]` | 0 | 1 |
| `div[data-slot=calendar-nav]` | 0 | 1 |
| `div[data-slot=calendar]` | 1 | 1 |
| `div[data-slot=card-content]` | 1 | 1 |
| `div[data-slot=card]` | 1 | 1 |
| `span[data-slot=calendar-caption-label]` | 0 | 1 |
| `span[role=status]` | 1 | 0 |
| `svg` | 2 | 2 |
| `table[role=grid]` | 1 | 0 |
| `table[role=grid][data-slot=calendar-grid]` | 0 | 1 |
| `tbody` | 1 | 0 |
| `tbody[role=rowgroup]` | 0 | 1 |
| `td[role=gridcell]` | 35 | 0 |
| `td[role=gridcell][data-slot=calendar-day]` | 0 | 35 |
| `th` | 7 | 0 |
| `th[data-slot=calendar-weekday]` | 0 | 7 |
| `thead` | 1 | 1 |
| `tr` | 6 | 0 |
| `tr[data-slot=calendar-weekdays]` | 0 | 1 |
| `tr[role=row][data-slot=calendar-week]` | 0 | 5 |

ARIA, roles and state only on shadcn: `nav aria-label=…`, `span role=status`, `table aria-multiselectable=false`, `th aria-label=…`. Only on RemixCN: `svg aria-hidden=true`, `tbody role=rowgroup`, `tr role=row`.

Tab order. shadcn: `button Go to the Previous Month` → `button Go to the Next Month` → `button Tuesday, January 6th, 2026, selected`. RemixCN: `button Previous month` → `button Next month` → `button Tuesday, January 6, 2026`.

## calendar: booked dates (dark)

79 properties equal. Differences:

| Element and property | shadcn | RemixCN |
| --- | --- | --- |
| card radius | 14px | 10px |
| card margin | 0px 173px | 0px |
| card border | none | top 1px solid rgb(245 245 245 / 0.10), right 1px solid rgb(245 245 245 / 0.10), bottom 1px solid rgb(245 245 245 / 0.10), left 1px solid rgb(245 245 245 / 0.10) |
| card shadow | rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, oklab(0.984998 -0.00000956654 0.0000230074 / 0.1) 0px 0px 0px 1px, rgba(0, 0, 0, 0) 0px 0px 0px 0px | rgba(0, 0, 0, 0.05) 0px 1px 2px 0px |
| card gap | 16px | 24px |
| card size | 212×258.3 | 214×260.3 |
| button | present | absent |
| span | present | absent |
| table | present | absent |
| tr | present | absent |
| th | present | absent |
| td | present | absent |
| calendar-months | absent | present |
| calendar-nav | absent | present |
| calendar-previous | absent | present |
| calendar-next | absent | present |
| calendar-month | absent | present |
| calendar-caption | absent | present |
| calendar-caption-label | absent | present |
| calendar-grid | absent | present |
| calendar-weekdays | absent | present |
| calendar-weekday | absent | present |
| calendar-week | absent | present |
| calendar-day | absent | present |
| calendar-day-button | absent | present |

## calendar: custom cell size (light)

81 properties equal. Differences:

| Element and property | shadcn | RemixCN |
| --- | --- | --- |
| card radius | 14px | 10px |
| card margin | 0px 103px | 0px |
| card color | rgb(0 0 0) | rgb(10 10 10) |
| card border | none | top 1px solid rgb(10 10 10 / 0.10), right 1px solid rgb(10 10 10 / 0.10), bottom 1px solid rgb(10 10 10 / 0.10), left 1px solid rgb(10 10 10 / 0.10) |
| card shadow | rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, oklab(0 0 0 / 0.1) 0px 0px 0px 1px, rgba(0, 0, 0, 0) 0px 0px 0px 0px | rgba(0, 0, 0, 0.05) 0px 1px 2px 0px |
| card gap | 16px | 24px |
| card size | 352×378.3 | 354×380.3 |
| card-content color | rgb(0 0 0) | rgb(10 10 10) |
| calendar color | rgb(0 0 0) | rgb(10 10 10) |
| button | present | absent |
| svg color | rgb(0 0 0) | rgb(10 10 10) |
| span radius | 8px | 0px |
| span fontSize | 14px | 12px |
| span fontWeight | 500 | 400 |
| span lineHeight | 20px | 17.1429px |
| span color | rgb(0 0 0) | rgb(10 10 10) |
| span textAlign | start | center |
| select | present | absent |
| table | present | absent |
| thead color | rgb(0 0 0) | rgb(10 10 10) |
| tr | present | absent |
| th | present | absent |
| tbody color | rgb(0 0 0) | rgb(10 10 10) |
| td | present | absent |
| calendar-months | absent | present |
| calendar-nav | absent | present |
| calendar-previous | absent | present |
| calendar-next | absent | present |
| calendar-month | absent | present |
| calendar-caption | absent | present |
| calendar-dropdowns | absent | present |
| calendar-dropdown-root | absent | present |
| calendar-dropdown | absent | present |
| calendar-caption-label | absent | present |
| calendar-grid | absent | present |
| calendar-weekdays | absent | present |
| calendar-weekday | absent | present |
| calendar-week | absent | present |
| calendar-day | absent | present |
| calendar-day-button | absent | present |

Structure (count of each tag, role and data-slot):

| Element | shadcn | RemixCN |
| --- | --- | --- |
| `button` | 2 | 0 |
| `button[data-slot=button]` | 33 | 0 |
| `button[data-slot=calendar-day-button]` | 0 | 35 |
| `button[data-slot=calendar-next]` | 0 | 1 |
| `button[data-slot=calendar-previous]` | 0 | 1 |
| `div[data-slot=calendar-caption]` | 0 | 1 |
| `div[data-slot=calendar-dropdowns]` | 0 | 1 |
| `div[data-slot=calendar-month]` | 0 | 1 |
| `div[data-slot=calendar-months]` | 0 | 1 |
| `div[data-slot=calendar-nav]` | 0 | 1 |
| `div[data-slot=calendar]` | 1 | 1 |
| `div[data-slot=card-content]` | 1 | 1 |
| `div[data-slot=card]` | 1 | 1 |
| `select` | 2 | 0 |
| `select[data-slot=calendar-dropdown]` | 0 | 2 |
| `span[data-slot=calendar-caption-label]` | 0 | 2 |
| `span[data-slot=calendar-dropdown-root]` | 0 | 2 |
| `span[role=status]` | 1 | 0 |
| `svg` | 4 | 4 |
| `table[role=grid]` | 1 | 0 |
| `table[role=grid][data-slot=calendar-grid]` | 0 | 1 |
| `tbody` | 1 | 0 |
| `tbody[role=rowgroup]` | 0 | 1 |
| `td[role=gridcell]` | 35 | 0 |
| `td[role=gridcell][data-slot=calendar-day]` | 0 | 35 |
| `th` | 7 | 0 |
| `th[data-slot=calendar-weekday]` | 0 | 7 |
| `thead` | 1 | 1 |
| `tr` | 6 | 0 |
| `tr[data-slot=calendar-weekdays]` | 0 | 1 |
| `tr[role=row][data-slot=calendar-week]` | 0 | 5 |

ARIA, roles and state only on shadcn: `button aria-disabled=true`, `nav aria-label=…`, `span aria-live=polite`, `span role=status`, `th aria-label=…`. Only on RemixCN: `button aria-current=date`, `svg aria-hidden=true`, `tbody role=rowgroup`, `tr role=row`.

Tab order. shadcn: `button Go to the Previous Month` → `select Choose the Month` → `select Choose the Year` → `button Tuesday, December 8th, 2026, selected`. RemixCN: `button Previous month` → `button Next month` → `select Month` → `select Year` → `button 8 $100, Tuesday, December 8, 2026`.

## calendar: custom cell size (dark)

88 properties equal. Differences:

| Element and property | shadcn | RemixCN |
| --- | --- | --- |
| card radius | 14px | 10px |
| card margin | 0px 103px | 0px |
| card border | none | top 1px solid rgb(245 245 245 / 0.10), right 1px solid rgb(245 245 245 / 0.10), bottom 1px solid rgb(245 245 245 / 0.10), left 1px solid rgb(245 245 245 / 0.10) |
| card shadow | rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, oklab(0.984998 -0.00000956654 0.0000230074 / 0.1) 0px 0px 0px 1px, rgba(0, 0, 0, 0) 0px 0px 0px 0px | rgba(0, 0, 0, 0.05) 0px 1px 2px 0px |
| card gap | 16px | 24px |
| card size | 352×378.3 | 354×380.3 |
| button | present | absent |
| span radius | 8px | 0px |
| span fontSize | 14px | 12px |
| span fontWeight | 500 | 400 |
| span lineHeight | 20px | 17.1429px |
| span textAlign | start | center |
| select | present | absent |
| table | present | absent |
| tr | present | absent |
| th | present | absent |
| td | present | absent |
| calendar-months | absent | present |
| calendar-nav | absent | present |
| calendar-previous | absent | present |
| calendar-next | absent | present |
| calendar-month | absent | present |
| calendar-caption | absent | present |
| calendar-dropdowns | absent | present |
| calendar-dropdown-root | absent | present |
| calendar-dropdown | absent | present |
| calendar-caption-label | absent | present |
| calendar-grid | absent | present |
| calendar-weekdays | absent | present |
| calendar-weekday | absent | present |
| calendar-week | absent | present |
| calendar-day | absent | present |
| calendar-day-button | absent | present |

## calendar: week numbers (light)

82 properties equal. Differences:

| Element and property | shadcn | RemixCN |
| --- | --- | --- |
| card radius | 14px | 10px |
| card margin | 0px 159px | 0px |
| card color | rgb(0 0 0) | rgb(10 10 10) |
| card border | none | top 1px solid rgb(10 10 10 / 0.10), right 1px solid rgb(10 10 10 / 0.10), bottom 1px solid rgb(10 10 10 / 0.10), left 1px solid rgb(10 10 10 / 0.10) |
| card shadow | rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, oklab(0 0 0 / 0.1) 0px 0px 0px 1px, rgba(0, 0, 0, 0) 0px 0px 0px 0px | rgba(0, 0, 0, 0.05) 0px 1px 2px 0px |
| card gap | 16px | 24px |
| card size | 240×258.3 | 242×260.3 |
| card-content color | rgb(0 0 0) | rgb(10 10 10) |
| calendar color | rgb(0 0 0) | rgb(10 10 10) |
| button | present | absent |
| svg color | rgb(0 0 0) | rgb(10 10 10) |
| span fontSize | 14px | 12.8px |
| span fontWeight | 500 | 400 |
| span lineHeight | 20px | 18.2857px |
| span color | rgb(0 0 0) | rgb(110 111 111) |
| span textAlign | start | center |
| table | present | absent |
| thead color | rgb(0 0 0) | rgb(10 10 10) |
| tr | present | absent |
| th | present | absent |
| tbody color | rgb(0 0 0) | rgb(10 10 10) |
| td | present | absent |
| calendar-months | absent | present |
| calendar-nav | absent | present |
| calendar-previous | absent | present |
| calendar-next | absent | present |
| calendar-month | absent | present |
| calendar-caption | absent | present |
| calendar-caption-label | absent | present |
| calendar-grid | absent | present |
| calendar-weekdays | absent | present |
| calendar-week-number-header | absent | present |
| calendar-weekday | absent | present |
| calendar-week | absent | present |
| calendar-week-number | absent | present |
| calendar-day | absent | present |
| calendar-day-button | absent | present |

Structure (count of each tag, role and data-slot):

| Element | shadcn | RemixCN |
| --- | --- | --- |
| `button` | 2 | 0 |
| `button[data-slot=button]` | 35 | 0 |
| `button[data-slot=calendar-day-button]` | 0 | 35 |
| `button[data-slot=calendar-next]` | 0 | 1 |
| `button[data-slot=calendar-previous]` | 0 | 1 |
| `div[data-slot=calendar-caption]` | 0 | 1 |
| `div[data-slot=calendar-month]` | 0 | 1 |
| `div[data-slot=calendar-months]` | 0 | 1 |
| `div[data-slot=calendar-nav]` | 0 | 1 |
| `div[data-slot=calendar]` | 1 | 1 |
| `div[data-slot=card-content]` | 1 | 1 |
| `div[data-slot=card]` | 1 | 1 |
| `span[data-slot=calendar-caption-label]` | 0 | 1 |
| `span[role=status]` | 1 | 0 |
| `svg` | 2 | 2 |
| `table[role=grid]` | 1 | 0 |
| `table[role=grid][data-slot=calendar-grid]` | 0 | 1 |
| `tbody` | 1 | 0 |
| `tbody[role=rowgroup]` | 0 | 1 |
| `td[role=gridcell]` | 35 | 0 |
| `td[role=gridcell][data-slot=calendar-day]` | 0 | 35 |
| `td[role=rowheader]` | 5 | 0 |
| `th` | 8 | 0 |
| `th[data-slot=calendar-week-number-header]` | 0 | 1 |
| `th[data-slot=calendar-weekday]` | 0 | 7 |
| `th[role=rowheader][data-slot=calendar-week-number]` | 0 | 5 |
| `thead` | 1 | 1 |
| `tr` | 6 | 0 |
| `tr[data-slot=calendar-weekdays]` | 0 | 1 |
| `tr[role=row][data-slot=calendar-week]` | 0 | 5 |

ARIA, roles and state only on shadcn: `nav aria-label=…`, `span role=status`, `table aria-multiselectable=false`, `td aria-label=…`, `td role=rowheader`, `td scope=row`. Only on RemixCN: `svg aria-hidden=true`, `tbody role=rowgroup`, `th role=rowheader`, `th scope=row`, `tr role=row`.

Tab order. shadcn: `button Go to the Previous Month` → `button Go to the Next Month` → `button Monday, January 12th, 2026, selected`. RemixCN: `button Previous month` → `button Next month` → `button Monday, January 12, 2026`.

## calendar: week numbers (dark)

88 properties equal. Differences:

| Element and property | shadcn | RemixCN |
| --- | --- | --- |
| card radius | 14px | 10px |
| card margin | 0px 159px | 0px |
| card border | none | top 1px solid rgb(245 245 245 / 0.10), right 1px solid rgb(245 245 245 / 0.10), bottom 1px solid rgb(245 245 245 / 0.10), left 1px solid rgb(245 245 245 / 0.10) |
| card shadow | rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, oklab(0.984998 -0.00000956654 0.0000230074 / 0.1) 0px 0px 0px 1px, rgba(0, 0, 0, 0) 0px 0px 0px 0px | rgba(0, 0, 0, 0.05) 0px 1px 2px 0px |
| card gap | 16px | 24px |
| card size | 240×258.3 | 242×260.3 |
| button | present | absent |
| span fontSize | 14px | 12.8px |
| span fontWeight | 500 | 400 |
| span lineHeight | 20px | 18.2857px |
| span color | rgb(250 250 250) | rgb(161 161 161) |
| span textAlign | start | center |
| table | present | absent |
| tr | present | absent |
| th | present | absent |
| td | present | absent |
| calendar-months | absent | present |
| calendar-nav | absent | present |
| calendar-previous | absent | present |
| calendar-next | absent | present |
| calendar-month | absent | present |
| calendar-caption | absent | present |
| calendar-caption-label | absent | present |
| calendar-grid | absent | present |
| calendar-weekdays | absent | present |
| calendar-week-number-header | absent | present |
| calendar-weekday | absent | present |
| calendar-week | absent | present |
| calendar-week-number | absent | present |
| calendar-day | absent | present |
| calendar-day-button | absent | present |

## calendar: rtl (light)

45 properties equal. Differences:

| Element and property | shadcn | RemixCN |
| --- | --- | --- |
| calendar radius | 10px | 6px |
| calendar fontSize | 15px | 14px |
| calendar lineHeight | 26.25px | 20px |
| calendar color | rgb(0 0 0) | rgb(10 10 10) |
| calendar size | 270×312.4 | 270×308.3 |
| button | present | absent |
| svg color | rgb(0 0 0) | rgb(10 10 10) |
| span | present | absent |
| select | present | absent |
| table | present | absent |
| thead fontSize | 15px | 14px |
| thead lineHeight | 26.25px | 20px |
| thead color | rgb(0 0 0) | rgb(10 10 10) |
| tr | present | absent |
| th | present | absent |
| tbody fontSize | 15px | 14px |
| tbody lineHeight | 26.25px | 20px |
| tbody color | rgb(0 0 0) | rgb(10 10 10) |
| td | present | absent |
| calendar-months | absent | present |
| calendar-nav | absent | present |
| calendar-previous | absent | present |
| calendar-next | absent | present |
| calendar-month | absent | present |
| calendar-caption | absent | present |
| calendar-dropdowns | absent | present |
| calendar-dropdown-root | absent | present |
| calendar-dropdown | absent | present |
| calendar-caption-label | absent | present |
| calendar-grid | absent | present |
| calendar-weekdays | absent | present |
| calendar-weekday | absent | present |
| calendar-week | absent | present |
| calendar-day | absent | present |
| calendar-day-button | absent | present |

Structure (count of each tag, role and data-slot):

| Element | shadcn | RemixCN |
| --- | --- | --- |
| `button` | 2 | 0 |
| `button[data-slot=button]` | 33 | 0 |
| `button[data-slot=calendar-day-button]` | 0 | 33 |
| `button[data-slot=calendar-next]` | 0 | 1 |
| `button[data-slot=calendar-previous]` | 0 | 1 |
| `div[data-slot=calendar-caption]` | 0 | 1 |
| `div[data-slot=calendar-dropdowns]` | 0 | 1 |
| `div[data-slot=calendar-month]` | 0 | 1 |
| `div[data-slot=calendar-months]` | 0 | 1 |
| `div[data-slot=calendar-nav]` | 0 | 1 |
| `div[data-slot=calendar]` | 1 | 1 |
| `select` | 2 | 0 |
| `select[data-slot=calendar-dropdown]` | 0 | 2 |
| `span[data-slot=calendar-caption-label]` | 0 | 2 |
| `span[data-slot=calendar-dropdown-root]` | 0 | 2 |
| `span[role=status]` | 1 | 0 |
| `svg` | 4 | 4 |
| `table[role=grid]` | 1 | 0 |
| `table[role=grid][data-slot=calendar-grid]` | 0 | 1 |
| `tbody` | 1 | 0 |
| `tbody[role=rowgroup]` | 0 | 1 |
| `td[role=gridcell]` | 35 | 0 |
| `td[role=gridcell][data-slot=calendar-day]` | 0 | 35 |
| `th` | 7 | 0 |
| `th[data-slot=calendar-weekday]` | 0 | 7 |
| `thead` | 1 | 1 |
| `tr` | 6 | 0 |
| `tr[data-slot=calendar-weekdays]` | 0 | 1 |
| `tr[role=row][data-slot=calendar-week]` | 0 | 5 |

ARIA, roles and state only on shadcn: `nav aria-label=…`, `span aria-live=polite`, `span role=status`, `table aria-multiselectable=false`, `th aria-label=…`. Only on RemixCN: `button aria-current=date`, `svg aria-hidden=true`, `tbody role=rowgroup`, `tr role=row`.

Tab order. shadcn: `button Go to the Previous Month` → `select Choose the Month` → `select Choose the Year` → `button Today, الخميس, ديسمبر 3, 2026, selected`. RemixCN: `button الشهر السابق` → `button الشهر التالي` → `select الشهر` → `select السنة` → `button الخميس، 3 ديسمبر 2026`.

## calendar: rtl (dark)

49 properties equal. Differences:

| Element and property | shadcn | RemixCN |
| --- | --- | --- |
| calendar radius | 10px | 6px |
| calendar fontSize | 15px | 14px |
| calendar lineHeight | 26.25px | 20px |
| calendar size | 270×312.4 | 270×308.3 |
| button | present | absent |
| span | present | absent |
| select | present | absent |
| table | present | absent |
| thead fontSize | 15px | 14px |
| thead lineHeight | 26.25px | 20px |
| tr | present | absent |
| th | present | absent |
| tbody fontSize | 15px | 14px |
| tbody lineHeight | 26.25px | 20px |
| td | present | absent |
| calendar-months | absent | present |
| calendar-nav | absent | present |
| calendar-previous | absent | present |
| calendar-next | absent | present |
| calendar-month | absent | present |
| calendar-caption | absent | present |
| calendar-dropdowns | absent | present |
| calendar-dropdown-root | absent | present |
| calendar-dropdown | absent | present |
| calendar-caption-label | absent | present |
| calendar-grid | absent | present |
| calendar-weekdays | absent | present |
| calendar-weekday | absent | present |
| calendar-week | absent | present |
| calendar-day | absent | present |
| calendar-day-button | absent | present |

## calendar: single (RemixCN extra) (light)

No pair to measure: shadcn has no counterpart; RemixCN measured.

## calendar: single (RemixCN extra) (dark)

No pair to measure: shadcn has no counterpart; RemixCN measured.

## calendar: multiple (RemixCN extra) (light)

No pair to measure: shadcn has no counterpart; RemixCN measured.

## calendar: multiple (RemixCN extra) (dark)

No pair to measure: shadcn has no counterpart; RemixCN measured.

## calendar: range multiple months (RemixCN extra) (light)

No pair to measure: shadcn has no counterpart; RemixCN measured.

## calendar: range multiple months (RemixCN extra) (dark)

No pair to measure: shadcn has no counterpart; RemixCN measured.

## calendar: in card (RemixCN extra) (light)

No pair to measure: shadcn has no counterpart; RemixCN measured.

## calendar: in card (RemixCN extra) (dark)

No pair to measure: shadcn has no counterpart; RemixCN measured.

## calendar: in popover (RemixCN extra) (light)

No pair to measure: shadcn has no counterpart; RemixCN measured.

## calendar: in popover (RemixCN extra) (dark)

No pair to measure: shadcn has no counterpart; RemixCN measured.

## date-picker: demo (lead) (light)

33 properties equal. Differences:

| Element and property | shadcn | RemixCN |
| --- | --- | --- |
| popover-trigger radius | 10px | 4px |
| popover-trigger padding | 0px 8px 0px 10px | 4px 8px 4px 10px |
| popover-trigger color | rgb(115 115 115) | rgb(110 111 111) |
| popover-trigger shadow | none | rgba(0, 0, 0, 0.05) 0px 1px 2px 0px |
| popover-trigger textAlign | left | start |
| popover-trigger size | 212×32 | 212×36 |
| span color | rgb(115 115 115) | rgb(110 111 111) |
| span textAlign | left | start |
| svg color | rgb(115 115 115) | rgb(110 111 111) |
| svg textAlign | left | start |
| calendar | absent | present |
| calendar-months | absent | present |
| calendar-nav | absent | present |
| calendar-previous | absent | present |
| calendar-next | absent | present |
| calendar-month | absent | present |
| calendar-caption | absent | present |
| calendar-caption-label | absent | present |
| calendar-grid | absent | present |
| thead | absent | present |
| calendar-weekdays | absent | present |
| calendar-weekday | absent | present |
| tbody | absent | present |
| calendar-week | absent | present |
| calendar-day | absent | present |
| calendar-day-button | absent | present |

Structure (count of each tag, role and data-slot):

| Element | shadcn | RemixCN |
| --- | --- | --- |
| `button[data-slot=calendar-day-button]` | 0 | 35 |
| `button[data-slot=calendar-next]` | 0 | 1 |
| `button[data-slot=calendar-previous]` | 0 | 1 |
| `button[data-slot=popover-trigger]` | 1 | 1 |
| `div[data-slot=calendar-caption]` | 0 | 1 |
| `div[data-slot=calendar-month]` | 0 | 1 |
| `div[data-slot=calendar-months]` | 0 | 1 |
| `div[data-slot=calendar-nav]` | 0 | 1 |
| `div[data-slot=calendar]` | 0 | 1 |
| `span[data-slot=calendar-caption-label]` | 0 | 1 |
| `svg` | 1 | 3 |
| `table[role=grid][data-slot=calendar-grid]` | 0 | 1 |
| `tbody[role=rowgroup]` | 0 | 1 |
| `td[role=gridcell][data-slot=calendar-day]` | 0 | 35 |
| `th[data-slot=calendar-weekday]` | 0 | 7 |
| `thead` | 0 | 1 |
| `tr[data-slot=calendar-weekdays]` | 0 | 1 |
| `tr[role=row][data-slot=calendar-week]` | 0 | 5 |

ARIA, roles and state only on shadcn: none. Only on RemixCN: `button aria-controls=h60ded488-content`, `button aria-current=date`, `button aria-label=…`, `span aria-live=polite`, `svg aria-hidden=true`, `table aria-label=…`, `table role=grid`, `tbody role=rowgroup`, `td role=gridcell`, `th scope=col`, `thead aria-hidden=true`, `tr role=row`.

Tab order. shadcn: `button Pick a date`. RemixCN: `button Pick a date`.

## date-picker: demo (lead) (dark)

34 properties equal. Differences:

| Element and property | shadcn | RemixCN |
| --- | --- | --- |
| popover-trigger radius | 10px | 4px |
| popover-trigger padding | 0px 8px 0px 10px | 4px 8px 4px 10px |
| popover-trigger background | rgb(255 255 255 / 0.04) | rgb(116 116 116 / 0.30) |
| popover-trigger border | top 1px solid rgb(255 255 255 / 0.15), right 1px solid rgb(255 255 255 / 0.15), bottom 1px solid rgb(255 255 255 / 0.15), left 1px solid rgb(255 255 255 / 0.15) | top 1px solid rgb(115 115 115), right 1px solid rgb(115 115 115), bottom 1px solid rgb(115 115 115), left 1px solid rgb(115 115 115) |
| popover-trigger shadow | none | rgba(0, 0, 0, 0.05) 0px 1px 2px 0px |
| popover-trigger textAlign | left | start |
| popover-trigger size | 212×32 | 212×36 |
| span textAlign | left | start |
| svg textAlign | left | start |
| calendar | absent | present |
| calendar-months | absent | present |
| calendar-nav | absent | present |
| calendar-previous | absent | present |
| calendar-next | absent | present |
| calendar-month | absent | present |
| calendar-caption | absent | present |
| calendar-caption-label | absent | present |
| calendar-grid | absent | present |
| thead | absent | present |
| calendar-weekdays | absent | present |
| calendar-weekday | absent | present |
| tbody | absent | present |
| calendar-week | absent | present |
| calendar-day | absent | present |
| calendar-day-button | absent | present |

## date-picker: basic (light)

45 properties equal. Differences:

| Element and property | shadcn | RemixCN |
| --- | --- | --- |
| field margin | 0px 191px | 0px |
| field fontSize | 15px | 16px |
| field lineHeight | 26.25px | 24px |
| field color | rgb(0 0 0) | rgb(10 10 10) |
| field gap | 8px | 12px |
| field size | 176×59.3 | 176×67.3 |
| field-label color | rgb(0 0 0) | rgb(10 10 10) |
| popover-trigger radius | 10px | 4px |
| popover-trigger padding | 0px 10px | 4px 10px |
| popover-trigger color | rgb(0 0 0) | rgb(10 10 10) |
| popover-trigger shadow | none | rgba(0, 0, 0, 0.05) 0px 1px 2px 0px |
| popover-trigger size | 176×32 | 176×36 |
| span color | rgb(0 0 0) | rgb(10 10 10) |
| calendar | absent | present |
| calendar-months | absent | present |
| calendar-nav | absent | present |
| calendar-previous | absent | present |
| svg | absent | present |
| calendar-next | absent | present |
| calendar-month | absent | present |
| calendar-caption | absent | present |
| calendar-caption-label | absent | present |
| calendar-grid | absent | present |
| thead | absent | present |
| calendar-weekdays | absent | present |
| calendar-weekday | absent | present |
| tbody | absent | present |
| calendar-week | absent | present |
| calendar-day | absent | present |
| calendar-day-button | absent | present |

Structure (count of each tag, role and data-slot):

| Element | shadcn | RemixCN |
| --- | --- | --- |
| `button[data-slot=calendar-day-button]` | 0 | 35 |
| `button[data-slot=calendar-next]` | 0 | 1 |
| `button[data-slot=calendar-previous]` | 0 | 1 |
| `button[data-slot=popover-trigger]` | 1 | 1 |
| `div[data-slot=calendar-caption]` | 0 | 1 |
| `div[data-slot=calendar-month]` | 0 | 1 |
| `div[data-slot=calendar-months]` | 0 | 1 |
| `div[data-slot=calendar-nav]` | 0 | 1 |
| `div[data-slot=calendar]` | 0 | 1 |
| `div[role=group][data-slot=field]` | 1 | 1 |
| `label[data-slot=field-label]` | 1 | 1 |
| `span[data-slot=calendar-caption-label]` | 0 | 1 |
| `svg` | 0 | 2 |
| `table[role=grid][data-slot=calendar-grid]` | 0 | 1 |
| `tbody[role=rowgroup]` | 0 | 1 |
| `td[role=gridcell][data-slot=calendar-day]` | 0 | 35 |
| `th[data-slot=calendar-weekday]` | 0 | 7 |
| `thead` | 0 | 1 |
| `tr[data-slot=calendar-weekdays]` | 0 | 1 |
| `tr[role=row][data-slot=calendar-week]` | 0 | 5 |

ARIA, roles and state only on shadcn: none. Only on RemixCN: `button aria-controls=h543d1aa5-content`, `button aria-current=date`, `button aria-label=…`, `button aria-labelledby=…`, `span aria-live=polite`, `svg aria-hidden=true`, `table aria-label=…`, `table role=grid`, `tbody role=rowgroup`, `td role=gridcell`, `th scope=col`, `thead aria-hidden=true`, `tr role=row`.

Tab order. shadcn: `button Pick a date`. RemixCN: `button Pick a date`.

## date-picker: basic (dark)

47 properties equal. Differences:

| Element and property | shadcn | RemixCN |
| --- | --- | --- |
| field margin | 0px 191px | 0px |
| field fontSize | 15px | 16px |
| field lineHeight | 26.25px | 24px |
| field gap | 8px | 12px |
| field size | 176×59.3 | 176×67.3 |
| popover-trigger radius | 10px | 4px |
| popover-trigger padding | 0px 10px | 4px 10px |
| popover-trigger background | rgb(255 255 255 / 0.04) | rgb(116 116 116 / 0.30) |
| popover-trigger border | top 1px solid rgb(255 255 255 / 0.15), right 1px solid rgb(255 255 255 / 0.15), bottom 1px solid rgb(255 255 255 / 0.15), left 1px solid rgb(255 255 255 / 0.15) | top 1px solid rgb(115 115 115), right 1px solid rgb(115 115 115), bottom 1px solid rgb(115 115 115), left 1px solid rgb(115 115 115) |
| popover-trigger shadow | none | rgba(0, 0, 0, 0.05) 0px 1px 2px 0px |
| popover-trigger size | 176×32 | 176×36 |
| calendar | absent | present |
| calendar-months | absent | present |
| calendar-nav | absent | present |
| calendar-previous | absent | present |
| svg | absent | present |
| calendar-next | absent | present |
| calendar-month | absent | present |
| calendar-caption | absent | present |
| calendar-caption-label | absent | present |
| calendar-grid | absent | present |
| thead | absent | present |
| calendar-weekdays | absent | present |
| calendar-weekday | absent | present |
| tbody | absent | present |
| calendar-week | absent | present |
| calendar-day | absent | present |
| calendar-day-button | absent | present |

## date-picker: range (light)

45 properties equal. Differences:

| Element and property | shadcn | RemixCN |
| --- | --- | --- |
| field margin | 0px 159px | 0px |
| field fontSize | 15px | 16px |
| field lineHeight | 26.25px | 24px |
| field color | rgb(0 0 0) | rgb(10 10 10) |
| field gap | 8px | 12px |
| field size | 240×59.3 | 240×67.3 |
| field-label color | rgb(0 0 0) | rgb(10 10 10) |
| popover-trigger radius | 10px | 4px |
| popover-trigger padding | 0px 10px 0px 8px | 4px 10px |
| popover-trigger color | rgb(0 0 0) | rgb(10 10 10) |
| popover-trigger shadow | none | rgba(0, 0, 0, 0.05) 0px 1px 2px 0px |
| popover-trigger size | 240×32 | 240×36 |
| svg color | rgb(0 0 0) | rgb(10 10 10) |
| calendar | absent | present |
| calendar-months | absent | present |
| calendar-nav | absent | present |
| calendar-previous | absent | present |
| calendar-next | absent | present |
| calendar-month | absent | present |
| calendar-caption | absent | present |
| calendar-caption-label | absent | present |
| calendar-grid | absent | present |
| thead | absent | present |
| calendar-weekdays | absent | present |
| calendar-weekday | absent | present |
| tbody | absent | present |
| calendar-week | absent | present |
| calendar-day | absent | present |
| calendar-day-button | absent | present |

Structure (count of each tag, role and data-slot):

| Element | shadcn | RemixCN |
| --- | --- | --- |
| `button[data-slot=calendar-day-button]` | 0 | 63 |
| `button[data-slot=calendar-next]` | 0 | 1 |
| `button[data-slot=calendar-previous]` | 0 | 1 |
| `button[data-slot=popover-trigger]` | 1 | 1 |
| `div[data-slot=calendar-caption]` | 0 | 2 |
| `div[data-slot=calendar-month]` | 0 | 2 |
| `div[data-slot=calendar-months]` | 0 | 1 |
| `div[data-slot=calendar-nav]` | 0 | 1 |
| `div[data-slot=calendar]` | 0 | 1 |
| `div[role=group][data-slot=field]` | 1 | 1 |
| `label[data-slot=field-label]` | 1 | 1 |
| `span[data-slot=calendar-caption-label]` | 0 | 2 |
| `svg` | 1 | 3 |
| `table[role=grid][data-slot=calendar-grid]` | 0 | 2 |
| `tbody[role=rowgroup]` | 0 | 2 |
| `td[role=gridcell][data-slot=calendar-day]` | 0 | 63 |
| `th[data-slot=calendar-weekday]` | 0 | 14 |
| `thead` | 0 | 2 |
| `tr[data-slot=calendar-weekdays]` | 0 | 2 |
| `tr[role=row][data-slot=calendar-week]` | 0 | 9 |

ARIA, roles and state only on shadcn: none. Only on RemixCN: `button aria-controls=h5ff724d4-content`, `button aria-label=…`, `button aria-labelledby=…`, `span aria-live=polite`, `svg aria-hidden=true`, `table aria-label=…`, `table aria-multiselectable=true`, `table role=grid`, `tbody role=rowgroup`, `td aria-selected=true`, `td role=gridcell`, `th scope=col`, `thead aria-hidden=true`, `tr role=row`.

Tab order. shadcn: `button Jan 20, 2026 - Feb 09, 2026`. RemixCN: `button Jan 20 – Feb 9, 2026`.

## date-picker: range (dark)

47 properties equal. Differences:

| Element and property | shadcn | RemixCN |
| --- | --- | --- |
| field margin | 0px 159px | 0px |
| field fontSize | 15px | 16px |
| field lineHeight | 26.25px | 24px |
| field gap | 8px | 12px |
| field size | 240×59.3 | 240×67.3 |
| popover-trigger radius | 10px | 4px |
| popover-trigger padding | 0px 10px 0px 8px | 4px 10px |
| popover-trigger background | rgb(255 255 255 / 0.04) | rgb(116 116 116 / 0.30) |
| popover-trigger border | top 1px solid rgb(255 255 255 / 0.15), right 1px solid rgb(255 255 255 / 0.15), bottom 1px solid rgb(255 255 255 / 0.15), left 1px solid rgb(255 255 255 / 0.15) | top 1px solid rgb(115 115 115), right 1px solid rgb(115 115 115), bottom 1px solid rgb(115 115 115), left 1px solid rgb(115 115 115) |
| popover-trigger shadow | none | rgba(0, 0, 0, 0.05) 0px 1px 2px 0px |
| popover-trigger size | 240×32 | 240×36 |
| calendar | absent | present |
| calendar-months | absent | present |
| calendar-nav | absent | present |
| calendar-previous | absent | present |
| calendar-next | absent | present |
| calendar-month | absent | present |
| calendar-caption | absent | present |
| calendar-caption-label | absent | present |
| calendar-grid | absent | present |
| thead | absent | present |
| calendar-weekdays | absent | present |
| calendar-weekday | absent | present |
| tbody | absent | present |
| calendar-week | absent | present |
| calendar-day | absent | present |
| calendar-day-button | absent | present |

## date-picker: date of birth (light)

32 properties equal. Differences:

| Element and property | shadcn | RemixCN |
| --- | --- | --- |
| field margin | 0px 191px | 0px |
| field fontSize | 15px | 16px |
| field lineHeight | 26.25px | 24px |
| field color | rgb(0 0 0) | rgb(10 10 10) |
| field gap | 8px | 12px |
| field size | 176×59.3 | 176×67.3 |
| field-label color | rgb(0 0 0) | rgb(10 10 10) |
| popover-trigger radius | 10px | 4px |
| popover-trigger padding | 0px 10px | 4px 10px |
| popover-trigger color | rgb(0 0 0) | rgb(10 10 10) |
| popover-trigger shadow | none | rgba(0, 0, 0, 0.05) 0px 1px 2px 0px |
| popover-trigger size | 176×32 | 176×36 |
| calendar | absent | present |
| calendar-months | absent | present |
| calendar-nav | absent | present |
| calendar-previous | absent | present |
| svg | absent | present |
| calendar-next | absent | present |
| calendar-month | absent | present |
| calendar-caption | absent | present |
| calendar-dropdowns | absent | present |
| calendar-dropdown-root | absent | present |
| calendar-dropdown | absent | present |
| calendar-caption-label | absent | present |
| calendar-grid | absent | present |
| thead | absent | present |
| calendar-weekdays | absent | present |
| calendar-weekday | absent | present |
| tbody | absent | present |
| calendar-week | absent | present |
| calendar-day | absent | present |
| calendar-day-button | absent | present |

Structure (count of each tag, role and data-slot):

| Element | shadcn | RemixCN |
| --- | --- | --- |
| `button[data-slot=calendar-day-button]` | 0 | 33 |
| `button[data-slot=calendar-next]` | 0 | 1 |
| `button[data-slot=calendar-previous]` | 0 | 1 |
| `button[data-slot=popover-trigger]` | 1 | 1 |
| `div[data-slot=calendar-caption]` | 0 | 1 |
| `div[data-slot=calendar-dropdowns]` | 0 | 1 |
| `div[data-slot=calendar-month]` | 0 | 1 |
| `div[data-slot=calendar-months]` | 0 | 1 |
| `div[data-slot=calendar-nav]` | 0 | 1 |
| `div[data-slot=calendar]` | 0 | 1 |
| `div[role=group][data-slot=field]` | 1 | 1 |
| `label[data-slot=field-label]` | 1 | 1 |
| `select[data-slot=calendar-dropdown]` | 0 | 2 |
| `span[data-slot=calendar-caption-label]` | 0 | 2 |
| `span[data-slot=calendar-dropdown-root]` | 0 | 2 |
| `svg` | 0 | 4 |
| `table[role=grid][data-slot=calendar-grid]` | 0 | 1 |
| `tbody[role=rowgroup]` | 0 | 1 |
| `td[role=gridcell][data-slot=calendar-day]` | 0 | 35 |
| `th[data-slot=calendar-weekday]` | 0 | 7 |
| `thead` | 0 | 1 |
| `tr[data-slot=calendar-weekdays]` | 0 | 1 |
| `tr[role=row][data-slot=calendar-week]` | 0 | 5 |

ARIA, roles and state only on shadcn: none. Only on RemixCN: `button aria-controls=ha68bde27-content`, `button aria-current=date`, `button aria-disabled=true`, `button aria-label=…`, `button aria-labelledby=…`, `select aria-label=…`, `span aria-hidden=true`, `svg aria-hidden=true`, `table aria-label=…`, `table role=grid`, `tbody role=rowgroup`, `td role=gridcell`, `th scope=col`, `thead aria-hidden=true`, `tr role=row`.

Tab order. shadcn: `button Select date`. RemixCN: `button Select date`.

## date-picker: date of birth (dark)

33 properties equal. Differences:

| Element and property | shadcn | RemixCN |
| --- | --- | --- |
| field margin | 0px 191px | 0px |
| field fontSize | 15px | 16px |
| field lineHeight | 26.25px | 24px |
| field gap | 8px | 12px |
| field size | 176×59.3 | 176×67.3 |
| popover-trigger radius | 10px | 4px |
| popover-trigger padding | 0px 10px | 4px 10px |
| popover-trigger background | rgb(255 255 255 / 0.04) | rgb(116 116 116 / 0.30) |
| popover-trigger border | top 1px solid rgb(255 255 255 / 0.15), right 1px solid rgb(255 255 255 / 0.15), bottom 1px solid rgb(255 255 255 / 0.15), left 1px solid rgb(255 255 255 / 0.15) | top 1px solid rgb(115 115 115), right 1px solid rgb(115 115 115), bottom 1px solid rgb(115 115 115), left 1px solid rgb(115 115 115) |
| popover-trigger shadow | none | rgba(0, 0, 0, 0.05) 0px 1px 2px 0px |
| popover-trigger size | 176×32 | 176×36 |
| calendar | absent | present |
| calendar-months | absent | present |
| calendar-nav | absent | present |
| calendar-previous | absent | present |
| svg | absent | present |
| calendar-next | absent | present |
| calendar-month | absent | present |
| calendar-caption | absent | present |
| calendar-dropdowns | absent | present |
| calendar-dropdown-root | absent | present |
| calendar-dropdown | absent | present |
| calendar-caption-label | absent | present |
| calendar-grid | absent | present |
| thead | absent | present |
| calendar-weekdays | absent | present |
| calendar-weekday | absent | present |
| tbody | absent | present |
| calendar-week | absent | present |
| calendar-day | absent | present |
| calendar-day-button | absent | present |

## date-picker: input (light)

66 properties equal. Differences:

| Element and property | shadcn | RemixCN |
| --- | --- | --- |
| field margin | 0px 183px | 0px |
| field fontSize | 15px | 16px |
| field lineHeight | 26.25px | 24px |
| field color | rgb(0 0 0) | rgb(10 10 10) |
| field gap | 8px | 12px |
| field size | 192×59.3 | 192×100.3 |
| field-label color | rgb(0 0 0) | rgb(10 10 10) |
| input-group radius | 10px | 4px |
| input-group fontSize | 15px | 16px |
| input-group lineHeight | 26.25px | 24px |
| input-group color | rgb(0 0 0) | rgb(10 10 10) |
| input-group border | top 1px solid rgb(229 229 229), right 1px solid rgb(229 229 229), bottom 1px solid rgb(229 229 229), left 1px solid rgb(229 229 229) | top 1px solid rgb(134 134 134), right 1px solid rgb(134 134 134), bottom 1px solid rgb(134 134 134), left 1px solid rgb(134 134 134) |
| input-group shadow | none | rgba(0, 0, 0, 0.05) 0px 1px 2px 0px |
| input-group size | 192×32 | 192×36 |
| input-group-control color | rgb(0 0 0) | rgb(10 10 10) |
| input-group-control shadow | rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, lab(0 0 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px | none |
| input-group-addon padding | 6px 8px 6px 0px | 0px 4px 0px 0px |
| input-group-addon margin | 0px -4.8px 0px 0px | 0px |
| input-group-addon color | rgb(115 115 115) | rgb(110 111 111) |
| popover-trigger | present | absent |
| svg color | rgb(115 115 115) | rgb(110 111 111) |
| svg size | 16×16 | 12×12 |
| span | present | absent |
| button | absent | present |
| calendar | absent | present |
| calendar-months | absent | present |
| calendar-nav | absent | present |
| calendar-previous | absent | present |
| calendar-next | absent | present |
| calendar-month | absent | present |
| calendar-caption | absent | present |
| calendar-caption-label | absent | present |
| calendar-grid | absent | present |
| thead | absent | present |
| calendar-weekdays | absent | present |
| calendar-weekday | absent | present |
| tbody | absent | present |
| calendar-week | absent | present |
| calendar-day | absent | present |
| calendar-day-button | absent | present |
| field-description | absent | present |

Structure (count of each tag, role and data-slot):

| Element | shadcn | RemixCN |
| --- | --- | --- |
| `button[data-slot=button]` | 0 | 2 |
| `button[data-slot=calendar-day-button]` | 0 | 35 |
| `button[data-slot=calendar-next]` | 0 | 1 |
| `button[data-slot=calendar-previous]` | 0 | 1 |
| `button[data-slot=popover-trigger]` | 1 | 0 |
| `div[data-slot=calendar-caption]` | 0 | 1 |
| `div[data-slot=calendar-month]` | 0 | 1 |
| `div[data-slot=calendar-months]` | 0 | 1 |
| `div[data-slot=calendar-nav]` | 0 | 1 |
| `div[data-slot=calendar]` | 0 | 1 |
| `div[role=group][data-slot=field]` | 1 | 1 |
| `div[role=group][data-slot=input-group-addon]` | 1 | 1 |
| `div[role=group][data-slot=input-group]` | 1 | 1 |
| `input[data-slot=input-group-control]` | 1 | 1 |
| `label[data-slot=field-label]` | 1 | 1 |
| `p[data-slot=field-description]` | 0 | 1 |
| `span[data-slot=calendar-caption-label]` | 0 | 1 |
| `svg` | 1 | 4 |
| `table[role=grid][data-slot=calendar-grid]` | 0 | 1 |
| `tbody[role=rowgroup]` | 0 | 1 |
| `td[role=gridcell][data-slot=calendar-day]` | 0 | 35 |
| `th[data-slot=calendar-weekday]` | 0 | 7 |
| `thead` | 0 | 1 |
| `tr[data-slot=calendar-weekdays]` | 0 | 1 |
| `tr[role=row][data-slot=calendar-week]` | 0 | 5 |

ARIA, roles and state only on shadcn: none. Only on RemixCN: `button aria-controls=h5ba9569d-content`, `input aria-describedby=h5ba9569d-hint`, `span aria-live=polite`, `svg aria-hidden=true`, `table aria-label=…`, `table role=grid`, `tbody role=rowgroup`, `td aria-selected=true`, `td role=gridcell`, `th scope=col`, `thead aria-hidden=true`, `tr role=row`.

Tab order. shadcn: `input June 01, 2025` → `button Select date`. RemixCN: `input YYYY-MM-DD` → `button Clear date` → `button Choose a date`.

## date-picker: input (dark)

71 properties equal. Differences:

| Element and property | shadcn | RemixCN |
| --- | --- | --- |
| field margin | 0px 183px | 0px |
| field fontSize | 15px | 16px |
| field lineHeight | 26.25px | 24px |
| field gap | 8px | 12px |
| field size | 192×59.3 | 192×100.3 |
| input-group radius | 10px | 4px |
| input-group fontSize | 15px | 16px |
| input-group lineHeight | 26.25px | 24px |
| input-group background | rgb(255 255 255 / 0.04) | rgb(116 116 116 / 0.30) |
| input-group border | top 1px solid rgb(255 255 255 / 0.15), right 1px solid rgb(255 255 255 / 0.15), bottom 1px solid rgb(255 255 255 / 0.15), left 1px solid rgb(255 255 255 / 0.15) | top 1px solid rgb(115 115 115), right 1px solid rgb(115 115 115), bottom 1px solid rgb(115 115 115), left 1px solid rgb(115 115 115) |
| input-group shadow | none | rgba(0, 0, 0, 0.05) 0px 1px 2px 0px |
| input-group size | 192×32 | 192×36 |
| input-group-control shadow | rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, lab(98.26 0 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px | none |
| input-group-addon padding | 6px 8px 6px 0px | 0px 4px 0px 0px |
| input-group-addon margin | 0px -4.8px 0px 0px | 0px |
| popover-trigger | present | absent |
| svg size | 16×16 | 12×12 |
| span | present | absent |
| button | absent | present |
| calendar | absent | present |
| calendar-months | absent | present |
| calendar-nav | absent | present |
| calendar-previous | absent | present |
| calendar-next | absent | present |
| calendar-month | absent | present |
| calendar-caption | absent | present |
| calendar-caption-label | absent | present |
| calendar-grid | absent | present |
| thead | absent | present |
| calendar-weekdays | absent | present |
| calendar-weekday | absent | present |
| tbody | absent | present |
| calendar-week | absent | present |
| calendar-day | absent | present |
| calendar-day-button | absent | present |
| field-description | absent | present |

## date-picker: time (light)

64 properties equal. Differences:

| Element and property | shadcn | RemixCN |
| --- | --- | --- |
| field-group margin | 0px 119px | 0px 96px |
| field-group fontSize | 15px | 16px |
| field-group lineHeight | 26.25px | 24px |
| field-group color | rgb(0 0 0) | rgb(10 10 10) |
| field fontSize | 15px | 16px |
| field lineHeight | 26.25px | 24px |
| field color | rgb(0 0 0) | rgb(10 10 10) |
| field gap | 8px | 12px |
| field size | 188×59.3 | 188×67.3 |
| field-label color | rgb(0 0 0) | rgb(10 10 10) |
| popover-trigger radius | 10px | 4px |
| popover-trigger padding | 0px 8px 0px 10px | 4px 8px 4px 10px |
| popover-trigger color | rgb(0 0 0) | rgb(10 10 10) |
| popover-trigger shadow | none | rgba(0, 0, 0, 0.05) 0px 1px 2px 0px |
| popover-trigger textAlign | center | start |
| popover-trigger size | 188×32 | 188×36 |
| svg color | rgb(0 0 0) | rgb(10 10 10) |
| svg textAlign | center | start |
| input radius | 10px | 4px |
| input color | rgb(0 0 0) | rgb(10 10 10) |
| input border | top 1px solid rgb(229 229 229), right 1px solid rgb(229 229 229), bottom 1px solid rgb(229 229 229), left 1px solid rgb(229 229 229) | top 1px solid rgb(134 134 134), right 1px solid rgb(134 134 134), bottom 1px solid rgb(134 134 134), left 1px solid rgb(134 134 134) |
| input shadow | none | rgba(0, 0, 0, 0.05) 0px 1px 2px 0px |
| input size | 112×32 | 112×36 |
| calendar | absent | present |
| calendar-months | absent | present |
| calendar-nav | absent | present |
| calendar-previous | absent | present |
| calendar-next | absent | present |
| calendar-month | absent | present |
| calendar-caption | absent | present |
| calendar-dropdowns | absent | present |
| calendar-dropdown-root | absent | present |
| calendar-dropdown | absent | present |
| calendar-caption-label | absent | present |
| calendar-grid | absent | present |
| thead | absent | present |
| calendar-weekdays | absent | present |
| calendar-weekday | absent | present |
| tbody | absent | present |
| calendar-week | absent | present |
| calendar-day | absent | present |
| calendar-day-button | absent | present |

Structure (count of each tag, role and data-slot):

| Element | shadcn | RemixCN |
| --- | --- | --- |
| `button[data-slot=calendar-day-button]` | 0 | 33 |
| `button[data-slot=calendar-next]` | 0 | 1 |
| `button[data-slot=calendar-previous]` | 0 | 1 |
| `button[data-slot=popover-trigger]` | 1 | 1 |
| `div[data-slot=calendar-caption]` | 0 | 1 |
| `div[data-slot=calendar-dropdowns]` | 0 | 1 |
| `div[data-slot=calendar-month]` | 0 | 1 |
| `div[data-slot=calendar-months]` | 0 | 1 |
| `div[data-slot=calendar-nav]` | 0 | 1 |
| `div[data-slot=calendar]` | 0 | 1 |
| `div[data-slot=field-group]` | 1 | 1 |
| `div[role=group][data-slot=field]` | 2 | 2 |
| `input[data-slot=input]` | 1 | 1 |
| `label[data-slot=field-label]` | 2 | 2 |
| `select[data-slot=calendar-dropdown]` | 0 | 2 |
| `span[data-slot=calendar-caption-label]` | 0 | 2 |
| `span[data-slot=calendar-dropdown-root]` | 0 | 2 |
| `svg` | 1 | 5 |
| `table[role=grid][data-slot=calendar-grid]` | 0 | 1 |
| `tbody[role=rowgroup]` | 0 | 1 |
| `td[role=gridcell][data-slot=calendar-day]` | 0 | 35 |
| `th[data-slot=calendar-weekday]` | 0 | 7 |
| `thead` | 0 | 1 |
| `tr[data-slot=calendar-weekdays]` | 0 | 1 |
| `tr[role=row][data-slot=calendar-week]` | 0 | 5 |

ARIA, roles and state only on shadcn: none. Only on RemixCN: `button aria-controls=hf76161fa-content`, `button aria-current=date`, `button aria-disabled=true`, `button aria-label=…`, `button aria-labelledby=…`, `select aria-label=…`, `span aria-hidden=true`, `svg aria-hidden=true`, `table aria-label=…`, `table role=grid`, `tbody role=rowgroup`, `td role=gridcell`, `th scope=col`, `thead aria-hidden=true`, `tr role=row`.

Tab order. shadcn: `button Select date` → `input` → `input` → `input` → `input`. RemixCN: `button Select date` → `input` → `input` → `input` → `input`.

## date-picker: time (dark)

67 properties equal. Differences:

| Element and property | shadcn | RemixCN |
| --- | --- | --- |
| field-group margin | 0px 119px | 0px 96px |
| field-group fontSize | 15px | 16px |
| field-group lineHeight | 26.25px | 24px |
| field fontSize | 15px | 16px |
| field lineHeight | 26.25px | 24px |
| field gap | 8px | 12px |
| field size | 188×59.3 | 188×67.3 |
| popover-trigger radius | 10px | 4px |
| popover-trigger padding | 0px 8px 0px 10px | 4px 8px 4px 10px |
| popover-trigger background | rgb(255 255 255 / 0.04) | rgb(116 116 116 / 0.30) |
| popover-trigger border | top 1px solid rgb(255 255 255 / 0.15), right 1px solid rgb(255 255 255 / 0.15), bottom 1px solid rgb(255 255 255 / 0.15), left 1px solid rgb(255 255 255 / 0.15) | top 1px solid rgb(115 115 115), right 1px solid rgb(115 115 115), bottom 1px solid rgb(115 115 115), left 1px solid rgb(115 115 115) |
| popover-trigger shadow | none | rgba(0, 0, 0, 0.05) 0px 1px 2px 0px |
| popover-trigger textAlign | center | start |
| popover-trigger size | 188×32 | 188×36 |
| svg textAlign | center | start |
| input radius | 10px | 4px |
| input background | rgb(255 255 255 / 0.04) | rgb(10 10 10) |
| input border | top 1px solid rgb(255 255 255 / 0.15), right 1px solid rgb(255 255 255 / 0.15), bottom 1px solid rgb(255 255 255 / 0.15), left 1px solid rgb(255 255 255 / 0.15) | top 1px solid rgb(115 115 115), right 1px solid rgb(115 115 115), bottom 1px solid rgb(115 115 115), left 1px solid rgb(115 115 115) |
| input shadow | none | rgba(0, 0, 0, 0.05) 0px 1px 2px 0px |
| input size | 112×32 | 112×36 |
| calendar | absent | present |
| calendar-months | absent | present |
| calendar-nav | absent | present |
| calendar-previous | absent | present |
| calendar-next | absent | present |
| calendar-month | absent | present |
| calendar-caption | absent | present |
| calendar-dropdowns | absent | present |
| calendar-dropdown-root | absent | present |
| calendar-dropdown | absent | present |
| calendar-caption-label | absent | present |
| calendar-grid | absent | present |
| thead | absent | present |
| calendar-weekdays | absent | present |
| calendar-weekday | absent | present |
| tbody | absent | present |
| calendar-week | absent | present |
| calendar-day | absent | present |
| calendar-day-button | absent | present |

## date-picker: natural language (light)

No pair to measure: shadcn measured; RemixCN has no counterpart.

## date-picker: natural language (dark)

No pair to measure: shadcn measured; RemixCN has no counterpart.

## date-picker: rtl (light)

33 properties equal. Differences:

| Element and property | shadcn | RemixCN |
| --- | --- | --- |
| popover-trigger radius | 10px | 4px |
| popover-trigger padding | 0px 10px 0px 8px | 4px 10px 4px 8px |
| popover-trigger color | rgb(115 115 115) | rgb(110 111 111) |
| popover-trigger shadow | none | rgba(0, 0, 0, 0.05) 0px 1px 2px 0px |
| popover-trigger textAlign | left | start |
| popover-trigger size | 212×32 | 212×36 |
| span color | rgb(115 115 115) | rgb(110 111 111) |
| span textAlign | left | start |
| svg color | rgb(115 115 115) | rgb(110 111 111) |
| svg textAlign | left | start |
| calendar | absent | present |
| calendar-months | absent | present |
| calendar-nav | absent | present |
| calendar-previous | absent | present |
| calendar-next | absent | present |
| calendar-month | absent | present |
| calendar-caption | absent | present |
| calendar-caption-label | absent | present |
| calendar-grid | absent | present |
| thead | absent | present |
| calendar-weekdays | absent | present |
| calendar-weekday | absent | present |
| tbody | absent | present |
| calendar-week | absent | present |
| calendar-day | absent | present |
| calendar-day-button | absent | present |

Structure (count of each tag, role and data-slot):

| Element | shadcn | RemixCN |
| --- | --- | --- |
| `button[data-slot=calendar-day-button]` | 0 | 35 |
| `button[data-slot=calendar-next]` | 0 | 1 |
| `button[data-slot=calendar-previous]` | 0 | 1 |
| `button[data-slot=popover-trigger]` | 1 | 1 |
| `div[data-slot=calendar-caption]` | 0 | 1 |
| `div[data-slot=calendar-month]` | 0 | 1 |
| `div[data-slot=calendar-months]` | 0 | 1 |
| `div[data-slot=calendar-nav]` | 0 | 1 |
| `div[data-slot=calendar]` | 0 | 1 |
| `span[data-slot=calendar-caption-label]` | 0 | 1 |
| `svg` | 1 | 3 |
| `table[role=grid][data-slot=calendar-grid]` | 0 | 1 |
| `tbody[role=rowgroup]` | 0 | 1 |
| `td[role=gridcell][data-slot=calendar-day]` | 0 | 35 |
| `th[data-slot=calendar-weekday]` | 0 | 7 |
| `thead` | 0 | 1 |
| `tr[data-slot=calendar-weekdays]` | 0 | 1 |
| `tr[role=row][data-slot=calendar-week]` | 0 | 5 |

ARIA, roles and state only on shadcn: none. Only on RemixCN: `button aria-controls=h174f591d-content`, `button aria-current=date`, `button aria-label=…`, `div dir=rtl`, `span aria-live=polite`, `svg aria-hidden=true`, `table aria-label=…`, `table role=grid`, `tbody role=rowgroup`, `td role=gridcell`, `th scope=col`, `thead aria-hidden=true`, `tr role=row`.

Tab order. shadcn: `button اختر تاريخًا`. RemixCN: `button اختر تاريخًا`.

## date-picker: rtl (dark)

34 properties equal. Differences:

| Element and property | shadcn | RemixCN |
| --- | --- | --- |
| popover-trigger radius | 10px | 4px |
| popover-trigger padding | 0px 10px 0px 8px | 4px 10px 4px 8px |
| popover-trigger background | rgb(255 255 255 / 0.04) | rgb(116 116 116 / 0.30) |
| popover-trigger border | top 1px solid rgb(255 255 255 / 0.15), right 1px solid rgb(255 255 255 / 0.15), bottom 1px solid rgb(255 255 255 / 0.15), left 1px solid rgb(255 255 255 / 0.15) | top 1px solid rgb(115 115 115), right 1px solid rgb(115 115 115), bottom 1px solid rgb(115 115 115), left 1px solid rgb(115 115 115) |
| popover-trigger shadow | none | rgba(0, 0, 0, 0.05) 0px 1px 2px 0px |
| popover-trigger textAlign | left | start |
| popover-trigger size | 212×32 | 212×36 |
| span textAlign | left | start |
| svg textAlign | left | start |
| calendar | absent | present |
| calendar-months | absent | present |
| calendar-nav | absent | present |
| calendar-previous | absent | present |
| calendar-next | absent | present |
| calendar-month | absent | present |
| calendar-caption | absent | present |
| calendar-caption-label | absent | present |
| calendar-grid | absent | present |
| thead | absent | present |
| calendar-weekdays | absent | present |
| calendar-weekday | absent | present |
| tbody | absent | present |
| calendar-week | absent | present |
| calendar-day | absent | present |
| calendar-day-button | absent | present |

## direction: demo (lead) (light)

124 properties equal. Differences:

| Element and property | shadcn | RemixCN |
| --- | --- | --- |
| card radius | 14px | 10px |
| card padding | 16px 0px 0px | 24px 0px |
| card color | rgb(0 0 0) | rgb(10 10 10) |
| card border | none | top 1px solid rgb(10 10 10 / 0.10), right 1px solid rgb(10 10 10 / 0.10), bottom 1px solid rgb(10 10 10 / 0.10), left 1px solid rgb(10 10 10 / 0.10) |
| card shadow | rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, oklab(0 0 0 / 0.1) 0px 0px 0px 1px, rgba(0, 0, 0, 0) 0px 0px 0px 0px | rgba(0, 0, 0, 0.05) 0px 1px 2px 0px |
| card gap | 16px | 24px |
| card size | 384×357 | 384×428 |
| card-header radius | 14px 14px 0px 0px | 0px |
| card-header padding | 0px 16px | 0px 24px |
| card-header color | rgb(0 0 0) | rgb(10 10 10) |
| card-title lineHeight | 22px | 24px |
| card-title color | rgb(0 0 0) | rgb(10 10 10) |
| card-description color | rgb(115 115 115) | rgb(110 111 111) |
| card-action color | rgb(0 0 0) | rgb(10 10 10) |
| button radius | 10px | 4px |
| button padding | 0px 10px | 4px 10px |
| button color | rgb(0 0 0) | rgb(23 23 23) |
| button size | 94×32 | 84.9×36 |
| card-content padding | 0px 16px | 0px 24px |
| card-content color | rgb(0 0 0) | rgb(10 10 10) |
| label color | rgb(0 0 0) | rgb(10 10 10) |
| input radius | 10px | 4px |
| input color | rgb(0 0 0) | rgb(10 10 10) |
| input border | top 1px solid rgb(229 229 229), right 1px solid rgb(229 229 229), bottom 1px solid rgb(229 229 229), left 1px solid rgb(229 229 229) | top 1px solid rgb(134 134 134), right 1px solid rgb(134 134 134), bottom 1px solid rgb(134 134 134), left 1px solid rgb(134 134 134) |
| input shadow | none | rgba(0, 0, 0, 0.05) 0px 1px 2px 0px |
| input size | 352×32 | 334×36 |
| a margin | 0px 178px 0px 0px | 0px 185.328px 0px 0px |
| a color | rgb(0 0 0) | rgb(10 10 10) |
| card-footer radius | 0px 0px 14px 14px | 0px |
| card-footer padding | 16px | 0px 24px |
| card-footer color | rgb(0 0 0) | rgb(10 10 10) |
| card-footer background | rgb(245 245 245 / 0.50) | transparent |
| card-footer border | top 1px solid rgb(229 229 229) | none |
| direction | absent | present |
| p | absent | present |

Structure (count of each tag, role and data-slot):

| Element | shadcn | RemixCN |
| --- | --- | --- |
| `a` | 1 | 1 |
| `button[data-slot=button]` | 3 | 3 |
| `div[data-slot=card-action]` | 1 | 1 |
| `div[data-slot=card-content]` | 1 | 1 |
| `div[data-slot=card-description]` | 1 | 1 |
| `div[data-slot=card-footer]` | 1 | 1 |
| `div[data-slot=card-header]` | 1 | 1 |
| `div[data-slot=card-title]` | 1 | 0 |
| `div[data-slot=card]` | 1 | 1 |
| `div[data-slot=direction]` | 0 | 1 |
| `form` | 1 | 1 |
| `h3[data-slot=card-title]` | 0 | 1 |
| `input[data-slot=input]` | 2 | 2 |
| `label[data-slot=label]` | 2 | 2 |
| `p[role=status]` | 0 | 1 |

ARIA, roles and state only on shadcn: none. Only on RemixCN: `p role=status`.

Tab order. shadcn: `button إنشاء حساب` → `input m@example.com` → `a نسيت كلمة المرور؟` → `input` → `button تسجيل الدخول` → `button تسجيل الدخول باستخدام Google`. RemixCN: `button إنشاء حساب` → `input m@example.com` → `a نسيت كلمة المرور؟` → `input` → `button تسجيل الدخول` → `button تسجيل الدخول باستخدام Google`.

## direction: demo (lead) (dark)

134 properties equal. Differences:

| Element and property | shadcn | RemixCN |
| --- | --- | --- |
| card radius | 14px | 10px |
| card padding | 16px 0px 0px | 24px 0px |
| card border | none | top 1px solid rgb(245 245 245 / 0.10), right 1px solid rgb(245 245 245 / 0.10), bottom 1px solid rgb(245 245 245 / 0.10), left 1px solid rgb(245 245 245 / 0.10) |
| card shadow | rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, oklab(0.984998 -0.00000956654 0.0000230074 / 0.1) 0px 0px 0px 1px, rgba(0, 0, 0, 0) 0px 0px 0px 0px | rgba(0, 0, 0, 0.05) 0px 1px 2px 0px |
| card gap | 16px | 24px |
| card size | 384×357 | 384×428 |
| card-header radius | 14px 14px 0px 0px | 0px |
| card-header padding | 0px 16px | 0px 24px |
| card-title lineHeight | 22px | 24px |
| button radius | 10px | 4px |
| button padding | 0px 10px | 4px 10px |
| button size | 94×32 | 84.9×36 |
| card-content padding | 0px 16px | 0px 24px |
| input radius | 10px | 4px |
| input background | rgb(255 255 255 / 0.04) | rgb(116 116 116 / 0.30) |
| input border | top 1px solid rgb(255 255 255 / 0.15), right 1px solid rgb(255 255 255 / 0.15), bottom 1px solid rgb(255 255 255 / 0.15), left 1px solid rgb(255 255 255 / 0.15) | top 1px solid rgb(115 115 115), right 1px solid rgb(115 115 115), bottom 1px solid rgb(115 115 115), left 1px solid rgb(115 115 115) |
| input shadow | none | rgba(0, 0, 0, 0.05) 0px 1px 2px 0px |
| input size | 352×32 | 334×36 |
| a margin | 0px 178px 0px 0px | 0px 185.328px 0px 0px |
| card-footer radius | 0px 0px 14px 14px | 0px |
| card-footer padding | 16px | 0px 24px |
| card-footer background | rgb(38 38 38 / 0.50) | transparent |
| card-footer border | top 1px solid rgb(245 255 255 / 0.10) | none |
| direction | absent | present |
| p | absent | present |

## direction: nested (RemixCN extra) (light)

No pair to measure: shadcn has no counterpart; RemixCN measured.

## direction: nested (RemixCN extra) (dark)

No pair to measure: shadcn has no counterpart; RemixCN measured.

## direction: switch (RemixCN extra) (light)

No pair to measure: shadcn has no counterpart; RemixCN measured.

## direction: switch (RemixCN extra) (dark)

No pair to measure: shadcn has no counterpart; RemixCN measured.
