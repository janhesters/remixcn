# Measured differences

Run: 2026-12-02T18:37:25.434Z to 2026-12-02T18:44:23.570Z, chromium 156.0.8078.4, RemixCN at http://localhost:4760/. Desktop 1280×800. Each row compares the first element of its kind (data-slot, else tag) on both sites; colors in sRGB.

## table: demo (lead) (light)

113 properties equal. Differences:

| Element and property | shadcn | RemixCN |
| --- | --- | --- |
| table-container fontSize | 15px | 16px |
| table-container lineHeight | 26.25px | 24px |
| table-container color | rgb(0 0 0) | rgb(10 10 10) |
| table color | rgb(0 0 0) | rgb(10 10 10) |
| table-caption color | rgb(115 115 115) | rgb(110 111 111) |
| table-header color | rgb(0 0 0) | rgb(10 10 10) |
| table-row color | rgb(0 0 0) | rgb(10 10 10) |
| table-row size | 558×40 | 590×40 |
| table-head color | rgb(0 0 0) | rgb(10 10 10) |
| table-head textAlign | left | start |
| table-body color | rgb(0 0 0) | rgb(10 10 10) |
| table-cell fontWeight | 500 | 400 |
| table-cell color | rgb(0 0 0) | rgb(10 10 10) |
| table-cell size | 100×37 | 132.7×37 |
| table-footer color | rgb(0 0 0) | rgb(10 10 10) |

Structure (count of each tag, role and data-slot):

| Element | shadcn | RemixCN |
| --- | --- | --- |
| `caption[data-slot=table-caption]` | 1 | 1 |
| `div[data-slot=table-container]` | 1 | 0 |
| `div[role=region][data-slot=table-container]` | 0 | 1 |
| `table[data-slot=table]` | 1 | 1 |
| `tbody[data-slot=table-body]` | 1 | 1 |
| `td[data-slot=table-cell]` | 30 | 22 |
| `tfoot[data-slot=table-footer]` | 1 | 1 |
| `th[data-slot=table-head]` | 4 | 12 |
| `thead[data-slot=table-header]` | 1 | 1 |
| `tr[data-slot=table-row]` | 9 | 9 |

ARIA, roles and state only on shadcn: none. Only on RemixCN: `div aria-labelledby=…`, `div role=region`, `th scope=col`, `th scope=row`.

Tab order. shadcn: no stops. RemixCN: `div[role=region] A list of your recent invoices.InvoiceSt`.

## table: demo (lead) (dark)

122 properties equal. Differences:

| Element and property | shadcn | RemixCN |
| --- | --- | --- |
| table-container fontSize | 15px | 16px |
| table-container lineHeight | 26.25px | 24px |
| table-row size | 558×40 | 590×40 |
| table-head textAlign | left | start |
| table-cell fontWeight | 500 | 400 |
| table-cell size | 100×37 | 132.7×37 |

## table: footer (light)

113 properties equal. Differences:

| Element and property | shadcn | RemixCN |
| --- | --- | --- |
| table-container fontSize | 15px | 16px |
| table-container lineHeight | 26.25px | 24px |
| table-container color | rgb(0 0 0) | rgb(10 10 10) |
| table color | rgb(0 0 0) | rgb(10 10 10) |
| table-caption color | rgb(115 115 115) | rgb(110 111 111) |
| table-header color | rgb(0 0 0) | rgb(10 10 10) |
| table-row color | rgb(0 0 0) | rgb(10 10 10) |
| table-row size | 558×40 | 590×40 |
| table-head color | rgb(0 0 0) | rgb(10 10 10) |
| table-head textAlign | left | start |
| table-body color | rgb(0 0 0) | rgb(10 10 10) |
| table-cell fontWeight | 500 | 400 |
| table-cell color | rgb(0 0 0) | rgb(10 10 10) |
| table-cell size | 100×37 | 139.2×37 |
| table-footer color | rgb(0 0 0) | rgb(10 10 10) |

Structure (count of each tag, role and data-slot):

| Element | shadcn | RemixCN |
| --- | --- | --- |
| `caption[data-slot=table-caption]` | 1 | 1 |
| `div[data-slot=table-container]` | 1 | 0 |
| `div[role=region][data-slot=table-container]` | 0 | 1 |
| `table[data-slot=table]` | 1 | 1 |
| `tbody[data-slot=table-body]` | 1 | 1 |
| `td[data-slot=table-cell]` | 14 | 10 |
| `tfoot[data-slot=table-footer]` | 1 | 1 |
| `th[data-slot=table-head]` | 4 | 8 |
| `thead[data-slot=table-header]` | 1 | 1 |
| `tr[data-slot=table-row]` | 5 | 5 |

ARIA, roles and state only on shadcn: none. Only on RemixCN: `div aria-labelledby=…`, `div role=region`, `th scope=col`, `th scope=row`.

Tab order. shadcn: no stops. RemixCN: `div[role=region] A list of your recent invoices.InvoiceSt`.

## table: footer (dark)

122 properties equal. Differences:

| Element and property | shadcn | RemixCN |
| --- | --- | --- |
| table-container fontSize | 15px | 16px |
| table-container lineHeight | 26.25px | 24px |
| table-row size | 558×40 | 590×40 |
| table-head textAlign | left | start |
| table-cell fontWeight | 500 | 400 |
| table-cell size | 100×37 | 139.2×37 |

## table: actions (light)

100 properties equal. Differences:

| Element and property | shadcn | RemixCN |
| --- | --- | --- |
| table-container fontSize | 15px | 16px |
| table-container lineHeight | 26.25px | 24px |
| table-container color | rgb(0 0 0) | rgb(10 10 10) |
| table color | rgb(0 0 0) | rgb(10 10 10) |
| table-header color | rgb(0 0 0) | rgb(10 10 10) |
| table-row color | rgb(0 0 0) | rgb(10 10 10) |
| table-row size | 558×40 | 590×40 |
| table-head color | rgb(0 0 0) | rgb(10 10 10) |
| table-head textAlign | left | start |
| table-head size | 299.5×40 | 364.4×40 |
| table-body color | rgb(0 0 0) | rgb(10 10 10) |
| table-cell fontWeight | 500 | 400 |
| table-cell color | rgb(0 0 0) | rgb(10 10 10) |
| table-cell size | 299.5×49 | 163.7×49 |
| button | present | absent |
| svg color | rgb(0 0 0) | rgb(10 10 10) |
| dropdown-menu-trigger | absent | present |
| dropdown-menu-item | absent | present |
| table-actions-status | absent | present |

Structure (count of each tag, role and data-slot):

| Element | shadcn | RemixCN |
| --- | --- | --- |
| `button[data-slot=button]` | 3 | 0 |
| `button[data-slot=dropdown-menu-trigger]` | 0 | 3 |
| `button[role=menuitem][data-slot=dropdown-menu-item]` | 0 | 9 |
| `div[data-slot=table-container]` | 1 | 1 |
| `p[role=status][data-slot=table-actions-status]` | 0 | 1 |
| `path` | 0 | 3 |
| `svg` | 3 | 3 |
| `table[data-slot=table]` | 1 | 1 |
| `tbody[data-slot=table-body]` | 1 | 1 |
| `td[data-slot=table-cell]` | 9 | 6 |
| `th[data-slot=table-head]` | 3 | 6 |
| `thead[data-slot=table-header]` | 1 | 1 |
| `tr[data-slot=table-row]` | 4 | 4 |

ARIA, roles and state only on shadcn: none. Only on RemixCN: `button aria-controls=c55-content`, `button aria-controls=c68-content`, `button aria-controls=c81-content`, `button aria-label=…`, `button role=menuitem`, `p role=status`, `svg aria-hidden=true`, `table aria-label=…`, `th scope=col`, `th scope=row`.

Tab order. shadcn: `button Open menu` → `button Open menu` → `button Open menu`. RemixCN: `button Actions for Wireless mouse` → `button Actions for Mechanical keyboard` → `button Actions for USB-C hub`.

## table: actions (dark)

108 properties equal. Differences:

| Element and property | shadcn | RemixCN |
| --- | --- | --- |
| table-container fontSize | 15px | 16px |
| table-container lineHeight | 26.25px | 24px |
| table-row size | 558×40 | 590×40 |
| table-head textAlign | left | start |
| table-head size | 299.5×40 | 364.4×40 |
| table-cell fontWeight | 500 | 400 |
| table-cell size | 299.5×49 | 163.7×49 |
| button | present | absent |
| dropdown-menu-trigger | absent | present |
| dropdown-menu-item | absent | present |
| table-actions-status | absent | present |

## table: rtl (light)

114 properties equal. Differences:

| Element and property | shadcn | RemixCN |
| --- | --- | --- |
| table-container fontSize | 15px | 16px |
| table-container lineHeight | 26.25px | 24px |
| table-container color | rgb(0 0 0) | rgb(10 10 10) |
| table color | rgb(0 0 0) | rgb(10 10 10) |
| table-caption color | rgb(115 115 115) | rgb(110 111 111) |
| table-header color | rgb(0 0 0) | rgb(10 10 10) |
| table-row color | rgb(0 0 0) | rgb(10 10 10) |
| table-row size | 558×40 | 590×40 |
| table-head color | rgb(0 0 0) | rgb(10 10 10) |
| table-body color | rgb(0 0 0) | rgb(10 10 10) |
| table-cell fontWeight | 500 | 400 |
| table-cell color | rgb(0 0 0) | rgb(10 10 10) |
| table-cell size | 100×37 | 153.5×37 |
| table-footer color | rgb(0 0 0) | rgb(10 10 10) |

Structure (count of each tag, role and data-slot):

| Element | shadcn | RemixCN |
| --- | --- | --- |
| `caption[data-slot=table-caption]` | 1 | 1 |
| `div[data-slot=table-container]` | 1 | 0 |
| `div[role=region][data-slot=table-container]` | 0 | 1 |
| `table[data-slot=table]` | 1 | 1 |
| `tbody[data-slot=table-body]` | 1 | 1 |
| `td[data-slot=table-cell]` | 30 | 22 |
| `tfoot[data-slot=table-footer]` | 1 | 1 |
| `th[data-slot=table-head]` | 4 | 12 |
| `thead[data-slot=table-header]` | 1 | 1 |
| `tr[data-slot=table-row]` | 9 | 9 |

ARIA, roles and state only on shadcn: `table dir=rtl`. Only on RemixCN: `div aria-labelledby=…`, `div dir=rtl`, `div role=region`, `th scope=col`, `th scope=row`.

Tab order. shadcn: `div قائمة بفواتيرك الأخيرة.الفاتورةالحالةالط`. RemixCN: `div[role=region] قائمة بفواتيرك الأخيرة.الفاتورةالحالةالط`.

## table: rtl (dark)

123 properties equal. Differences:

| Element and property | shadcn | RemixCN |
| --- | --- | --- |
| table-container fontSize | 15px | 16px |
| table-container lineHeight | 26.25px | 24px |
| table-row size | 558×40 | 590×40 |
| table-cell fontWeight | 500 | 400 |
| table-cell size | 100×37 | 153.5×37 |

## table: simple (RemixCN extra) (light)

No pair to measure: shadcn has no counterpart; RemixCN measured.

## table: simple (RemixCN extra) (dark)

No pair to measure: shadcn has no counterpart; RemixCN measured.

## table: badges (RemixCN extra) (light)

No pair to measure: shadcn has no counterpart; RemixCN measured.

## table: badges (RemixCN extra) (dark)

No pair to measure: shadcn has no counterpart; RemixCN measured.

## table: select (RemixCN extra) (light)

No pair to measure: shadcn has no counterpart; RemixCN measured.

## table: select (RemixCN extra) (dark)

No pair to measure: shadcn has no counterpart; RemixCN measured.

## table: input (RemixCN extra) (light)

No pair to measure: shadcn has no counterpart; RemixCN measured.

## table: input (RemixCN extra) (dark)

No pair to measure: shadcn has no counterpart; RemixCN measured.

## table: scrolling (RemixCN extra) (light)

No pair to measure: shadcn has no counterpart; RemixCN measured.

## table: scrolling (RemixCN extra) (dark)

No pair to measure: shadcn has no counterpart; RemixCN measured.

## data-table: demo (lead) (light)

136 properties equal. Differences:

| Element and property | shadcn | RemixCN |
| --- | --- | --- |
| input radius | 10px | 4px |
| input color | rgb(0 0 0) | rgb(10 10 10) |
| input border | top 1px solid rgb(229 229 229), right 1px solid rgb(229 229 229), bottom 1px solid rgb(229 229 229), left 1px solid rgb(229 229 229) | top 1px solid rgb(134 134 134), right 1px solid rgb(134 134 134), bottom 1px solid rgb(134 134 134), left 1px solid rgb(134 134 134) |
| input shadow | none | rgba(0, 0, 0, 0.05) 0px 1px 2px 0px |
| input size | 384×32 | 384×36 |
| dropdown-menu-trigger radius | 10px | 4px |
| dropdown-menu-trigger padding | 0px 10px | 4px 6px 4px 10px |
| dropdown-menu-trigger margin | 0px 0px 0px 86px | 0px 0px 0px 104.75px |
| dropdown-menu-trigger color | rgb(0 0 0) | rgb(10 10 10) |
| dropdown-menu-trigger shadow | none | rgba(0, 0, 0, 0.05) 0px 1px 2px 0px |
| dropdown-menu-trigger gap | 6px | 4px |
| svg color | rgb(0 0 0) | rgb(10 10 10) |
| table-container radius | 0px | 4px |
| table-container fontSize | 15px | 16px |
| table-container lineHeight | 26.25px | 24px |
| table-container color | rgb(0 0 0) | rgb(10 10 10) |
| table-container border | none | top 1px solid rgb(229 229 229), right 1px solid rgb(229 229 229), bottom 1px solid rgb(229 229 229), left 1px solid rgb(229 229 229) |
| table color | rgb(0 0 0) | rgb(10 10 10) |
| table-header color | rgb(0 0 0) | rgb(10 10 10) |
| table-row color | rgb(0 0 0) | rgb(10 10 10) |
| table-row size | 572×40 | 588×40 |
| table-head color | rgb(0 0 0) | rgb(10 10 10) |
| table-head textAlign | left | start |
| table-head size | 32.5×40 | 33×40 |
| checkbox color | rgb(0 0 0) | rgb(10 10 10) |
| checkbox border | top 1px solid rgb(229 229 229), right 1px solid rgb(229 229 229), bottom 1px solid rgb(229 229 229), left 1px solid rgb(229 229 229) | top 1px solid rgb(134 134 134), right 1px solid rgb(134 134 134), bottom 1px solid rgb(134 134 134), left 1px solid rgb(134 134 134) |
| checkbox shadow | none | rgba(0, 0, 0, 0.05) 0px 1px 2px 0px |
| checkbox textAlign | left | start |
| button radius | 10px | 4px |
| button padding | 0px 10px | 4px 6px 4px 10px |
| button margin | 0px | 0px -8px |
| button color | rgb(0 0 0) | rgb(10 10 10) |
| button gap | 6px | 4px |
| button size | 81×32 | 73×32 |
| table-body color | rgb(0 0 0) | rgb(10 10 10) |
| table-cell color | rgb(0 0 0) | rgb(10 10 10) |
| table-cell size | 32.5×41 | 33×40.5 |
| data-table | absent | present |
| data-table-toolbar | absent | present |
| dropdown-menu-checkbox-item | absent | present |
| dropdown-menu-checkbox-item-indicator | absent | present |
| table-caption | absent | present |
| checkbox-root | absent | present |
| dropdown-menu-item | absent | present |
| data-table-footer | absent | present |
| data-table-selection | absent | present |
| data-table-page-size | absent | present |
| label | absent | present |
| native-select-wrapper | absent | present |
| native-select | absent | present |
| native-select-option | absent | present |
| native-select-icon | absent | present |
| data-table-page | absent | present |
| pagination | absent | present |
| pagination-content | absent | present |
| pagination-item | absent | present |
| pagination-link | absent | present |
| pagination-previous-text | absent | present |
| pagination-next-text | absent | present |
| data-table-action | absent | present |

Structure (count of each tag, role and data-slot):

| Element | shadcn | RemixCN |
| --- | --- | --- |
| `a[role=link][data-slot=pagination-link]` | 0 | 2 |
| `button[data-slot=button]` | 3 | 2 |
| `button[data-slot=dropdown-menu-trigger]` | 6 | 6 |
| `button[role=menuitem][data-slot=dropdown-menu-item]` | 0 | 15 |
| `button[role=menuitemcheckbox][data-slot=dropdown-menu-checkbox-item]` | 0 | 3 |
| `caption[data-slot=table-caption]` | 0 | 1 |
| `div[data-slot=table-container]` | 1 | 0 |
| `div[role=region][data-slot=table-container]` | 0 | 1 |
| `input` | 6 | 0 |
| `input[data-slot=checkbox]` | 0 | 6 |
| `input[data-slot=input]` | 1 | 1 |
| `li[data-slot=pagination-item]` | 0 | 2 |
| `p[role=status][data-slot=data-table-action]` | 0 | 1 |
| `p[role=status][data-slot=data-table-page]` | 0 | 1 |
| `p[role=status][data-slot=data-table-selection]` | 0 | 1 |
| `path` | 5 | 26 |
| `svg` | 7 | 26 |
| `table[data-slot=table]` | 1 | 1 |
| `tbody[data-slot=table-body]` | 1 | 1 |
| `td[data-slot=table-cell]` | 25 | 20 |
| `th[data-slot=table-head]` | 5 | 10 |
| `thead[data-slot=table-header]` | 1 | 1 |
| `tr[data-slot=table-row]` | 6 | 6 |
| `ul[data-slot=pagination-content]` | 0 | 1 |

ARIA, roles and state only on shadcn: `input aria-hidden=true`, `span aria-checked=false`, `span aria-label=…`, `span role=checkbox`, `tr data-state=false`. Only on RemixCN: `a aria-disabled=true`, `a role=link`, `button aria-checked=true`, `button aria-controls=c115-content`, `button aria-controls=c136-content`, `button aria-controls=c157-content`, `button aria-controls=c178-content`, `button aria-controls=c46-content`, `button aria-controls=c94-content`, `button aria-label=…`, `button role=menuitem`, `button role=menuitemcheckbox`, `div aria-labelledby=…`, `div aria-live=assertive`, `div role=group`, `div role=region`, `input aria-controls=c43-table`, `input aria-label=…`, `nav aria-label=…`, `p role=status`, `span aria-hidden=true`, `svg aria-hidden=true`, `th scope=col`, `th scope=row`.

Tab order. shadcn: `input Filter emails...` → `button Columns` → `span[role=checkbox] Select all` → `button Email` → `span[role=checkbox] Select row` → `button Open menu` → `span[role=checkbox] Select row` → `button Open menu` → `span[role=checkbox] Select row` → `button Open menu` → `span[role=checkbox] Select row` → `button Open menu` → `span[role=checkbox] Select row` → `button Open menu`. RemixCN: `input Filter emails` → `button Columns` → `div[role=region] PaymentsStatusEmailAmountActionsSuccessk` → `input Select all rows on this page` → `button Email` → `button Amount` → `input Select ken99@example.com` → `button Actions for ken99@example.com` → `input Select Abe45@example.com` → `button Actions for Abe45@example.com` → `input Select Monserrat44@example.com` → `button Actions for Monserrat44@example.com` → `input Select Silas22@example.com` → `button Actions for Silas22@example.com` → `input Select carmella@example.com` → `button Actions for carmella@example.com` → `select 1020304050`.

## data-table: demo (lead) (dark)

144 properties equal. Differences:

| Element and property | shadcn | RemixCN |
| --- | --- | --- |
| input radius | 10px | 4px |
| input background | rgb(255 255 255 / 0.04) | rgb(116 116 116 / 0.30) |
| input border | top 1px solid rgb(255 255 255 / 0.15), right 1px solid rgb(255 255 255 / 0.15), bottom 1px solid rgb(255 255 255 / 0.15), left 1px solid rgb(255 255 255 / 0.15) | top 1px solid rgb(115 115 115), right 1px solid rgb(115 115 115), bottom 1px solid rgb(115 115 115), left 1px solid rgb(115 115 115) |
| input shadow | none | rgba(0, 0, 0, 0.05) 0px 1px 2px 0px |
| input size | 384×32 | 384×36 |
| dropdown-menu-trigger radius | 10px | 4px |
| dropdown-menu-trigger padding | 0px 10px | 4px 6px 4px 10px |
| dropdown-menu-trigger margin | 0px 0px 0px 86px | 0px 0px 0px 104.75px |
| dropdown-menu-trigger background | rgb(255 255 255 / 0.04) | rgb(116 116 116 / 0.30) |
| dropdown-menu-trigger border | top 1px solid rgb(255 255 255 / 0.15), right 1px solid rgb(255 255 255 / 0.15), bottom 1px solid rgb(255 255 255 / 0.15), left 1px solid rgb(255 255 255 / 0.15) | top 1px solid rgb(115 115 115), right 1px solid rgb(115 115 115), bottom 1px solid rgb(115 115 115), left 1px solid rgb(115 115 115) |
| dropdown-menu-trigger shadow | none | rgba(0, 0, 0, 0.05) 0px 1px 2px 0px |
| dropdown-menu-trigger gap | 6px | 4px |
| table-container radius | 0px | 4px |
| table-container fontSize | 15px | 16px |
| table-container lineHeight | 26.25px | 24px |
| table-container border | none | top 1px solid rgb(245 255 255 / 0.10), right 1px solid rgb(245 255 255 / 0.10), bottom 1px solid rgb(245 255 255 / 0.10), left 1px solid rgb(245 255 255 / 0.10) |
| table-row size | 572×40 | 588×40 |
| table-head textAlign | left | start |
| table-head size | 32.5×40 | 33×40 |
| checkbox background | rgb(255 255 255 / 0.04) | rgb(116 116 116 / 0.30) |
| checkbox border | top 1px solid rgb(255 255 255 / 0.15), right 1px solid rgb(255 255 255 / 0.15), bottom 1px solid rgb(255 255 255 / 0.15), left 1px solid rgb(255 255 255 / 0.15) | top 1px solid rgb(115 115 115), right 1px solid rgb(115 115 115), bottom 1px solid rgb(115 115 115), left 1px solid rgb(115 115 115) |
| checkbox shadow | none | rgba(0, 0, 0, 0.05) 0px 1px 2px 0px |
| checkbox textAlign | left | start |
| button radius | 10px | 4px |
| button padding | 0px 10px | 4px 6px 4px 10px |
| button margin | 0px | 0px -8px |
| button gap | 6px | 4px |
| button size | 81×32 | 73×32 |
| table-cell size | 32.5×41 | 33×40.5 |
| data-table | absent | present |
| data-table-toolbar | absent | present |
| dropdown-menu-checkbox-item | absent | present |
| dropdown-menu-checkbox-item-indicator | absent | present |
| table-caption | absent | present |
| checkbox-root | absent | present |
| dropdown-menu-item | absent | present |
| data-table-footer | absent | present |
| data-table-selection | absent | present |
| data-table-page-size | absent | present |
| label | absent | present |
| native-select-wrapper | absent | present |
| native-select | absent | present |
| native-select-option | absent | present |
| native-select-icon | absent | present |
| data-table-page | absent | present |
| pagination | absent | present |
| pagination-content | absent | present |
| pagination-item | absent | present |
| pagination-link | absent | present |
| pagination-previous-text | absent | present |
| pagination-next-text | absent | present |
| data-table-action | absent | present |

## data-table: rtl (light)

138 properties equal. Differences:

| Element and property | shadcn | RemixCN |
| --- | --- | --- |
| input radius | 10px | 4px |
| input color | rgb(0 0 0) | rgb(10 10 10) |
| input border | top 1px solid rgb(229 229 229), right 1px solid rgb(229 229 229), bottom 1px solid rgb(229 229 229), left 1px solid rgb(229 229 229) | top 1px solid rgb(134 134 134), right 1px solid rgb(134 134 134), bottom 1px solid rgb(134 134 134), left 1px solid rgb(134 134 134) |
| input shadow | none | rgba(0, 0, 0, 0.05) 0px 1px 2px 0px |
| input size | 384×32 | 384×36 |
| dropdown-menu-trigger radius | 10px | 4px |
| dropdown-menu-trigger padding | 0px 10px | 4px 10px 4px 6px |
| dropdown-menu-trigger margin | 0px 96px 0px 0px | 0px 124px 0px 0px |
| dropdown-menu-trigger color | rgb(0 0 0) | rgb(10 10 10) |
| dropdown-menu-trigger shadow | none | rgba(0, 0, 0, 0.05) 0px 1px 2px 0px |
| dropdown-menu-trigger gap | 6px | 4px |
| svg color | rgb(0 0 0) | rgb(10 10 10) |
| table-container radius | 0px | 4px |
| table-container fontSize | 15px | 16px |
| table-container lineHeight | 26.25px | 24px |
| table-container color | rgb(0 0 0) | rgb(10 10 10) |
| table-container border | none | top 1px solid rgb(229 229 229), right 1px solid rgb(229 229 229), bottom 1px solid rgb(229 229 229), left 1px solid rgb(229 229 229) |
| table color | rgb(0 0 0) | rgb(10 10 10) |
| table-header color | rgb(0 0 0) | rgb(10 10 10) |
| table-row color | rgb(0 0 0) | rgb(10 10 10) |
| table-row size | 572×40 | 588×40 |
| table-head color | rgb(0 0 0) | rgb(10 10 10) |
| table-head size | 31.1×40 | 33.3×40 |
| checkbox color | rgb(0 0 0) | rgb(10 10 10) |
| checkbox border | top 1px solid rgb(229 229 229), right 1px solid rgb(229 229 229), bottom 1px solid rgb(229 229 229), left 1px solid rgb(229 229 229) | top 1px solid rgb(134 134 134), right 1px solid rgb(134 134 134), bottom 1px solid rgb(134 134 134), left 1px solid rgb(134 134 134) |
| checkbox shadow | none | rgba(0, 0, 0, 0.05) 0px 1px 2px 0px |
| button radius | 10px | 4px |
| button padding | 0px 10px | 4px 10px 4px 6px |
| button margin | 0px | 0px -8px |
| button color | rgb(0 0 0) | rgb(10 10 10) |
| button gap | 6px | 4px |
| button size | 135×32 | 120.9×32 |
| table-body color | rgb(0 0 0) | rgb(10 10 10) |
| table-cell color | rgb(0 0 0) | rgb(10 10 10) |
| table-cell size | 31.1×41 | 33.3×40.5 |
| data-table | absent | present |
| data-table-toolbar | absent | present |
| dropdown-menu-checkbox-item | absent | present |
| dropdown-menu-checkbox-item-indicator | absent | present |
| table-caption | absent | present |
| checkbox-root | absent | present |
| dropdown-menu-item | absent | present |
| data-table-footer | absent | present |
| data-table-selection | absent | present |
| data-table-page-size | absent | present |
| label | absent | present |
| native-select-wrapper | absent | present |
| native-select | absent | present |
| native-select-option | absent | present |
| native-select-icon | absent | present |
| data-table-page | absent | present |
| pagination | absent | present |
| pagination-content | absent | present |
| pagination-item | absent | present |
| pagination-link | absent | present |
| pagination-previous-text | absent | present |
| pagination-next-text | absent | present |
| data-table-action | absent | present |

Structure (count of each tag, role and data-slot):

| Element | shadcn | RemixCN |
| --- | --- | --- |
| `a[role=link][data-slot=pagination-link]` | 0 | 2 |
| `button[data-slot=button]` | 3 | 2 |
| `button[data-slot=dropdown-menu-trigger]` | 6 | 6 |
| `button[role=menuitem][data-slot=dropdown-menu-item]` | 0 | 15 |
| `button[role=menuitemcheckbox][data-slot=dropdown-menu-checkbox-item]` | 0 | 3 |
| `caption[data-slot=table-caption]` | 0 | 1 |
| `div[data-slot=table-container]` | 1 | 0 |
| `div[role=region][data-slot=table-container]` | 0 | 1 |
| `input` | 6 | 0 |
| `input[data-slot=checkbox]` | 0 | 6 |
| `input[data-slot=input]` | 1 | 1 |
| `li[data-slot=pagination-item]` | 0 | 2 |
| `p[role=status][data-slot=data-table-action]` | 0 | 1 |
| `p[role=status][data-slot=data-table-page]` | 0 | 1 |
| `p[role=status][data-slot=data-table-selection]` | 0 | 1 |
| `path` | 5 | 26 |
| `svg` | 7 | 26 |
| `table[data-slot=table]` | 1 | 1 |
| `tbody[data-slot=table-body]` | 1 | 1 |
| `td[data-slot=table-cell]` | 25 | 20 |
| `th[data-slot=table-head]` | 5 | 10 |
| `thead[data-slot=table-header]` | 1 | 1 |
| `tr[data-slot=table-row]` | 6 | 6 |
| `ul[data-slot=pagination-content]` | 0 | 1 |

ARIA, roles and state only on shadcn: `input aria-hidden=true`, `span aria-checked=false`, `span aria-label=…`, `span role=checkbox`, `tr data-state=false`. Only on RemixCN: `a aria-disabled=true`, `a role=link`, `button aria-checked=true`, `button aria-controls=c404-content`, `button aria-controls=c452-content`, `button aria-controls=c473-content`, `button aria-controls=c494-content`, `button aria-controls=c515-content`, `button aria-controls=c536-content`, `button aria-label=…`, `button role=menuitem`, `button role=menuitemcheckbox`, `div aria-labelledby=…`, `div aria-live=assertive`, `div dir=rtl`, `div role=group`, `div role=region`, `input aria-controls=c401-table`, `input aria-label=…`, `nav aria-label=…`, `p role=status`, `span aria-hidden=true`, `svg aria-hidden=true`, `th scope=col`, `th scope=row`.

Tab order. shadcn: `input تصفية البريد الإلكتروني...` → `button الأعمدة` → `span[role=checkbox] تحديد الكل` → `button البريد الإلكتروني` → `span[role=checkbox] تحديد الصف` → `button فتح القائمة` → `span[role=checkbox] تحديد الصف` → `button فتح القائمة` → `span[role=checkbox] تحديد الصف` → `button فتح القائمة` → `span[role=checkbox] تحديد الصف` → `button فتح القائمة` → `span[role=checkbox] تحديد الصف` → `button فتح القائمة`. RemixCN: `input تصفية البريد الإلكتروني` → `button الأعمدة` → `div[role=region] المدفوعاتالحالةالبريد الإلكترونيالمبلغال` → `input تحديد كل صفوف هذه الصفحة` → `button البريد الإلكتروني` → `button المبلغ` → `input تحديد ken99@example.com` → `button إجراءات ken99@example.com` → `input تحديد Abe45@example.com` → `button إجراءات Abe45@example.com` → `input تحديد Monserrat44@example.com` → `button إجراءات Monserrat44@example.com` → `input تحديد Silas22@example.com` → `button إجراءات Silas22@example.com` → `input تحديد carmella@example.com` → `button إجراءات carmella@example.com` → `select 1020304050`.

## data-table: rtl (dark)

146 properties equal. Differences:

| Element and property | shadcn | RemixCN |
| --- | --- | --- |
| input radius | 10px | 4px |
| input background | rgb(255 255 255 / 0.04) | rgb(116 116 116 / 0.30) |
| input border | top 1px solid rgb(255 255 255 / 0.15), right 1px solid rgb(255 255 255 / 0.15), bottom 1px solid rgb(255 255 255 / 0.15), left 1px solid rgb(255 255 255 / 0.15) | top 1px solid rgb(115 115 115), right 1px solid rgb(115 115 115), bottom 1px solid rgb(115 115 115), left 1px solid rgb(115 115 115) |
| input shadow | none | rgba(0, 0, 0, 0.05) 0px 1px 2px 0px |
| input size | 384×32 | 384×36 |
| dropdown-menu-trigger radius | 10px | 4px |
| dropdown-menu-trigger padding | 0px 10px | 4px 10px 4px 6px |
| dropdown-menu-trigger margin | 0px 96px 0px 0px | 0px 124px 0px 0px |
| dropdown-menu-trigger background | rgb(255 255 255 / 0.04) | rgb(116 116 116 / 0.30) |
| dropdown-menu-trigger border | top 1px solid rgb(255 255 255 / 0.15), right 1px solid rgb(255 255 255 / 0.15), bottom 1px solid rgb(255 255 255 / 0.15), left 1px solid rgb(255 255 255 / 0.15) | top 1px solid rgb(115 115 115), right 1px solid rgb(115 115 115), bottom 1px solid rgb(115 115 115), left 1px solid rgb(115 115 115) |
| dropdown-menu-trigger shadow | none | rgba(0, 0, 0, 0.05) 0px 1px 2px 0px |
| dropdown-menu-trigger gap | 6px | 4px |
| table-container radius | 0px | 4px |
| table-container fontSize | 15px | 16px |
| table-container lineHeight | 26.25px | 24px |
| table-container border | none | top 1px solid rgb(245 255 255 / 0.10), right 1px solid rgb(245 255 255 / 0.10), bottom 1px solid rgb(245 255 255 / 0.10), left 1px solid rgb(245 255 255 / 0.10) |
| table-row size | 572×40 | 588×40 |
| table-head size | 31.1×40 | 33.3×40 |
| checkbox background | rgb(255 255 255 / 0.04) | rgb(116 116 116 / 0.30) |
| checkbox border | top 1px solid rgb(255 255 255 / 0.15), right 1px solid rgb(255 255 255 / 0.15), bottom 1px solid rgb(255 255 255 / 0.15), left 1px solid rgb(255 255 255 / 0.15) | top 1px solid rgb(115 115 115), right 1px solid rgb(115 115 115), bottom 1px solid rgb(115 115 115), left 1px solid rgb(115 115 115) |
| checkbox shadow | none | rgba(0, 0, 0, 0.05) 0px 1px 2px 0px |
| button radius | 10px | 4px |
| button padding | 0px 10px | 4px 10px 4px 6px |
| button margin | 0px | 0px -8px |
| button gap | 6px | 4px |
| button size | 135×32 | 120.9×32 |
| table-cell size | 31.1×41 | 33.3×40.5 |
| data-table | absent | present |
| data-table-toolbar | absent | present |
| dropdown-menu-checkbox-item | absent | present |
| dropdown-menu-checkbox-item-indicator | absent | present |
| table-caption | absent | present |
| checkbox-root | absent | present |
| dropdown-menu-item | absent | present |
| data-table-footer | absent | present |
| data-table-selection | absent | present |
| data-table-page-size | absent | present |
| label | absent | present |
| native-select-wrapper | absent | present |
| native-select | absent | present |
| native-select-option | absent | present |
| native-select-icon | absent | present |
| data-table-page | absent | present |
| pagination | absent | present |
| pagination-content | absent | present |
| pagination-item | absent | present |
| pagination-link | absent | present |
| pagination-previous-text | absent | present |
| pagination-next-text | absent | present |
| data-table-action | absent | present |

## data-table: controlled (RemixCN extra) (light)

No pair to measure: shadcn has no counterpart; RemixCN measured.

## data-table: controlled (RemixCN extra) (dark)

No pair to measure: shadcn has no counterpart; RemixCN measured.

## data-table: server (RemixCN extra) (light)

No pair to measure: shadcn has no counterpart; RemixCN measured.

## data-table: server (RemixCN extra) (dark)

No pair to measure: shadcn has no counterpart; RemixCN measured.

## data-table: states (RemixCN extra) (light)

No pair to measure: shadcn has no counterpart; RemixCN measured.

## data-table: states (RemixCN extra) (dark)

No pair to measure: shadcn has no counterpart; RemixCN measured.

## typography: demo (lead upstream) (light)

180 properties equal. Differences:

| Element and property | shadcn | RemixCN |
| --- | --- | --- |
| h1 color | rgb(0 0 0) | rgb(10 10 10) |
| p color | rgb(115 115 115) | rgb(110 111 111) |
| h2 color | rgb(0 0 0) | rgb(10 10 10) |
| a color | rgb(0 0 0) | rgb(23 23 23) |
| blockquote color | rgb(0 0 0) | rgb(10 10 10) |
| h3 color | rgb(0 0 0) | rgb(10 10 10) |
| ul color | rgb(0 0 0) | rgb(10 10 10) |
| li color | rgb(0 0 0) | rgb(10 10 10) |
| table color | rgb(0 0 0) | rgb(10 10 10) |
| thead color | rgb(0 0 0) | rgb(10 10 10) |
| tr color | rgb(0 0 0) | rgb(10 10 10) |
| tr size | 1279×41 | 589×41 |
| th color | rgb(0 0 0) | rgb(10 10 10) |
| th textAlign | left | start |
| th size | 582.4×41 | 268.6×41 |
| tbody color | rgb(0 0 0) | rgb(10 10 10) |
| td color | rgb(0 0 0) | rgb(10 10 10) |
| td textAlign | left | start |
| td size | 582.4×41 | 268.6×41 |

Structure (count of each tag, role and data-slot):

| Element | shadcn | RemixCN |
| --- | --- | --- |
| `a` | 1 | 1 |
| `article` | 0 | 1 |
| `blockquote` | 1 | 1 |
| `h1` | 1 | 1 |
| `h2` | 1 | 1 |
| `h3` | 3 | 3 |
| `li` | 3 | 3 |
| `p` | 9 | 9 |
| `table` | 1 | 1 |
| `tbody` | 1 | 1 |
| `td` | 6 | 6 |
| `th` | 2 | 2 |
| `thead` | 1 | 1 |
| `tr` | 4 | 4 |
| `ul` | 1 | 1 |

ARIA, roles and state only on shadcn: none. Only on RemixCN: `div aria-label=…`, `div role=region`, `table aria-label=…`, `th scope=col`.

Tab order. shadcn: `a a brilliant plan`. RemixCN: `a a brilliant plan` → `div[role=region] The king's treasury and his people's hap`.

## typography: demo (lead upstream) (dark)

182 properties equal. Differences:

| Element and property | shadcn | RemixCN |
| --- | --- | --- |
| h1 color | rgb(255 255 255) | rgb(250 250 250) |
| h2 color | rgb(255 255 255) | rgb(250 250 250) |
| blockquote color | rgb(255 255 255) | rgb(250 250 250) |
| h3 color | rgb(255 255 255) | rgb(250 250 250) |
| ul color | rgb(255 255 255) | rgb(250 250 250) |
| li color | rgb(255 255 255) | rgb(250 250 250) |
| table color | rgb(255 255 255) | rgb(250 250 250) |
| thead color | rgb(255 255 255) | rgb(250 250 250) |
| tr color | rgb(255 255 255) | rgb(250 250 250) |
| tr size | 1279×41 | 589×41 |
| th color | rgb(255 255 255) | rgb(250 250 250) |
| th textAlign | left | start |
| th size | 582.4×41 | 268.6×41 |
| tbody color | rgb(255 255 255) | rgb(250 250 250) |
| td color | rgb(255 255 255) | rgb(250 250 250) |
| td textAlign | left | start |
| td size | 582.4×41 | 268.6×41 |

## typography: h1 (light)

13 properties equal. Differences:

| Element and property | shadcn | RemixCN |
| --- | --- | --- |
| h1 color | rgb(0 0 0) | rgb(10 10 10) |

Structure (count of each tag, role and data-slot):

| Element | shadcn | RemixCN |
| --- | --- | --- |
| `h1` | 1 | 1 |

ARIA, roles and state only on shadcn: none. Only on RemixCN: none.

Tab order. shadcn: no stops. RemixCN: no stops.

## typography: h1 (dark)

13 properties equal. Differences:

| Element and property | shadcn | RemixCN |
| --- | --- | --- |
| h1 color | rgb(255 255 255) | rgb(250 250 250) |

## typography: h2 (light)

13 properties equal. Differences:

| Element and property | shadcn | RemixCN |
| --- | --- | --- |
| h2 color | rgb(0 0 0) | rgb(10 10 10) |

Structure (count of each tag, role and data-slot):

| Element | shadcn | RemixCN |
| --- | --- | --- |
| `h2` | 1 | 1 |

ARIA, roles and state only on shadcn: none. Only on RemixCN: none.

Tab order. shadcn: no stops. RemixCN: no stops.

## typography: h2 (dark)

13 properties equal. Differences:

| Element and property | shadcn | RemixCN |
| --- | --- | --- |
| h2 color | rgb(255 255 255) | rgb(250 250 250) |

## typography: h3 (light)

12 properties equal. Differences:

| Element and property | shadcn | RemixCN |
| --- | --- | --- |
| h3 margin | 0px | 32px 0px 0px |
| h3 color | rgb(0 0 0) | rgb(10 10 10) |

Structure (count of each tag, role and data-slot):

| Element | shadcn | RemixCN |
| --- | --- | --- |
| `h3` | 1 | 1 |

ARIA, roles and state only on shadcn: none. Only on RemixCN: none.

Tab order. shadcn: no stops. RemixCN: no stops.

## typography: h3 (dark)

12 properties equal. Differences:

| Element and property | shadcn | RemixCN |
| --- | --- | --- |
| h3 margin | 0px | 32px 0px 0px |
| h3 color | rgb(255 255 255) | rgb(250 250 250) |

## typography: h4 (light)

13 properties equal. Differences:

| Element and property | shadcn | RemixCN |
| --- | --- | --- |
| h4 color | rgb(0 0 0) | rgb(10 10 10) |

Structure (count of each tag, role and data-slot):

| Element | shadcn | RemixCN |
| --- | --- | --- |
| `h4` | 1 | 1 |

ARIA, roles and state only on shadcn: none. Only on RemixCN: none.

Tab order. shadcn: no stops. RemixCN: no stops.

## typography: h4 (dark)

13 properties equal. Differences:

| Element and property | shadcn | RemixCN |
| --- | --- | --- |
| h4 color | rgb(255 255 255) | rgb(250 250 250) |

## typography: p (light)

13 properties equal. Differences:

| Element and property | shadcn | RemixCN |
| --- | --- | --- |
| p color | rgb(0 0 0) | rgb(10 10 10) |

Structure (count of each tag, role and data-slot):

| Element | shadcn | RemixCN |
| --- | --- | --- |
| `p` | 1 | 1 |

ARIA, roles and state only on shadcn: none. Only on RemixCN: none.

Tab order. shadcn: no stops. RemixCN: no stops.

## typography: p (dark)

13 properties equal. Differences:

| Element and property | shadcn | RemixCN |
| --- | --- | --- |
| p color | rgb(255 255 255) | rgb(250 250 250) |

## typography: blockquote (light)

13 properties equal. Differences:

| Element and property | shadcn | RemixCN |
| --- | --- | --- |
| blockquote color | rgb(0 0 0) | rgb(10 10 10) |

Structure (count of each tag, role and data-slot):

| Element | shadcn | RemixCN |
| --- | --- | --- |
| `blockquote` | 1 | 1 |

ARIA, roles and state only on shadcn: none. Only on RemixCN: none.

Tab order. shadcn: no stops. RemixCN: no stops.

## typography: blockquote (dark)

13 properties equal. Differences:

| Element and property | shadcn | RemixCN |
| --- | --- | --- |
| blockquote color | rgb(255 255 255) | rgb(250 250 250) |

## typography: table (light)

76 properties equal. Differences:

| Element and property | shadcn | RemixCN |
| --- | --- | --- |
| table color | rgb(0 0 0) | rgb(10 10 10) |
| thead color | rgb(0 0 0) | rgb(10 10 10) |
| tr color | rgb(0 0 0) | rgb(10 10 10) |
| tr size | 1279×41 | 589×41 |
| th color | rgb(0 0 0) | rgb(10 10 10) |
| th textAlign | left | start |
| th size | 582.4×41 | 268.6×41 |
| tbody color | rgb(0 0 0) | rgb(10 10 10) |
| td color | rgb(0 0 0) | rgb(10 10 10) |
| td textAlign | left | start |
| td size | 582.4×41 | 268.6×41 |

Structure (count of each tag, role and data-slot):

| Element | shadcn | RemixCN |
| --- | --- | --- |
| `table` | 1 | 1 |
| `tbody` | 1 | 1 |
| `td` | 6 | 6 |
| `th` | 2 | 2 |
| `thead` | 1 | 1 |
| `tr` | 4 | 4 |

ARIA, roles and state only on shadcn: none. Only on RemixCN: `div aria-label=…`, `div role=region`, `table aria-label=…`, `th scope=col`.

Tab order. shadcn: no stops. RemixCN: `div[role=region] The king's treasury and his people's hap`.

## typography: table (dark)

76 properties equal. Differences:

| Element and property | shadcn | RemixCN |
| --- | --- | --- |
| table color | rgb(255 255 255) | rgb(250 250 250) |
| thead color | rgb(255 255 255) | rgb(250 250 250) |
| tr color | rgb(255 255 255) | rgb(250 250 250) |
| tr size | 1279×41 | 589×41 |
| th color | rgb(255 255 255) | rgb(250 250 250) |
| th textAlign | left | start |
| th size | 582.4×41 | 268.6×41 |
| tbody color | rgb(255 255 255) | rgb(250 250 250) |
| td color | rgb(255 255 255) | rgb(250 250 250) |
| td textAlign | left | start |
| td size | 582.4×41 | 268.6×41 |

## typography: list (light)

26 properties equal. Differences:

| Element and property | shadcn | RemixCN |
| --- | --- | --- |
| ul color | rgb(0 0 0) | rgb(10 10 10) |
| li color | rgb(0 0 0) | rgb(10 10 10) |

Structure (count of each tag, role and data-slot):

| Element | shadcn | RemixCN |
| --- | --- | --- |
| `li` | 3 | 3 |
| `ul` | 1 | 1 |

ARIA, roles and state only on shadcn: none. Only on RemixCN: none.

Tab order. shadcn: no stops. RemixCN: no stops.

## typography: list (dark)

26 properties equal. Differences:

| Element and property | shadcn | RemixCN |
| --- | --- | --- |
| ul color | rgb(255 255 255) | rgb(250 250 250) |
| li color | rgb(255 255 255) | rgb(250 250 250) |

## typography: inline-code (light)

12 properties equal. Differences:

| Element and property | shadcn | RemixCN |
| --- | --- | --- |
| code radius | 4px | 2px |
| code color | rgb(0 0 0) | rgb(10 10 10) |
| code size | 233.6×24.4 | 135.6×22.4 |

Structure (count of each tag, role and data-slot):

| Element | shadcn | RemixCN |
| --- | --- | --- |
| `code` | 1 | 1 |

ARIA, roles and state only on shadcn: none. Only on RemixCN: none.

Tab order. shadcn: no stops. RemixCN: no stops.

## typography: inline-code (dark)

12 properties equal. Differences:

| Element and property | shadcn | RemixCN |
| --- | --- | --- |
| code radius | 4px | 2px |
| code color | rgb(255 255 255) | rgb(250 250 250) |
| code size | 233.6×24.4 | 135.6×22.4 |

## typography: lead (light)

13 properties equal. Differences:

| Element and property | shadcn | RemixCN |
| --- | --- | --- |
| p color | rgb(115 115 115) | rgb(110 111 111) |

Structure (count of each tag, role and data-slot):

| Element | shadcn | RemixCN |
| --- | --- | --- |
| `p` | 1 | 1 |

ARIA, roles and state only on shadcn: none. Only on RemixCN: none.

Tab order. shadcn: no stops. RemixCN: no stops.

## typography: lead (dark)

14 properties equal. Differences:

| Element and property | shadcn | RemixCN |
| --- | --- | --- |
| none | | |

## typography: large (light)

0 properties equal. Differences:

| Element and property | shadcn | RemixCN |
| --- | --- | --- |
| none | | |

Structure (count of each tag, role and data-slot):

| Element | shadcn | RemixCN |
| --- | --- | --- |


ARIA, roles and state only on shadcn: none. Only on RemixCN: none.

Tab order. shadcn: no stops. RemixCN: no stops.

## typography: large (dark)

0 properties equal. Differences:

| Element and property | shadcn | RemixCN |
| --- | --- | --- |
| none | | |

## typography: small (light)

13 properties equal. Differences:

| Element and property | shadcn | RemixCN |
| --- | --- | --- |
| small color | rgb(0 0 0) | rgb(10 10 10) |

Structure (count of each tag, role and data-slot):

| Element | shadcn | RemixCN |
| --- | --- | --- |


ARIA, roles and state only on shadcn: none. Only on RemixCN: none.

Tab order. shadcn: no stops. RemixCN: no stops.

## typography: small (dark)

13 properties equal. Differences:

| Element and property | shadcn | RemixCN |
| --- | --- | --- |
| small color | rgb(255 255 255) | rgb(250 250 250) |

## typography: muted (light)

13 properties equal. Differences:

| Element and property | shadcn | RemixCN |
| --- | --- | --- |
| p color | rgb(115 115 115) | rgb(110 111 111) |

Structure (count of each tag, role and data-slot):

| Element | shadcn | RemixCN |
| --- | --- | --- |
| `p` | 1 | 1 |

ARIA, roles and state only on shadcn: none. Only on RemixCN: none.

Tab order. shadcn: no stops. RemixCN: no stops.

## typography: muted (dark)

14 properties equal. Differences:

| Element and property | shadcn | RemixCN |
| --- | --- | --- |
| none | | |

## typography: rtl (light)

No pair to measure: shadcn has no counterpart; RemixCN measured.

## typography: rtl (dark)

No pair to measure: shadcn has no counterpart; RemixCN measured.
