# Table and Data Table beside shadcn's Nova, before and after #1514

Captured 2026-12-23T14:06:59.326Z in Chromium 156.0.8078.4, headless. Reference: https://ui.shadcn.com/docs/components/base/table and /data-table, build dpl_3LvEYYSF1JjP7io1C2mJJeS51ta2. Before: c3c5d1ee4. After: 32abd9861. Every side has the same Geist. Sizes within half a pixel count as the same. A place without a size and theme read the same in all four.

## Styles

Sizes, spacing, text and colors.

### Changed, and the same as Nova now

| Example | Property | shadcn Nova | Before | After |
| --- | --- | --- | --- | --- |
| data-table lead; data-table rtl | weights of the first row | -, 400, 400, 500, - | -, 400, 500, 500, - | -, 400, 400, 500, - |
| data-table lead | placeholder | Filter emails... | Filter emails… | Filter emails... |
| data-table lead | columns: size | 102px × 32px | 91px × 28px | 102px × 32px |
| data-table lead; data-table rtl | columns: corners | 10px | 8px | 10px |
| data-table lead; data-table rtl | columns: inline padding and gap | 10px, 6px | 10px 6px, 4px | 10px, 6px |
| data-table lead; data-table rtl | columns: text | 14px / 500 | 12.8px / 500 | 14px / 500 |
| data-table lead | sort: size | 81px × 32px | 69px × 28px | 81px × 32px |
| data-table lead; data-table rtl | sort: corners | 10px | 8px | 10px |
| data-table lead; data-table rtl | sort: inline padding and gap | 10px, 6px | 10px 6px, 4px | 10px, 6px |
| data-table lead; data-table rtl | sort: text | 14px / 500 | 12.8px / 500 | 14px / 500 |
| data-table lead; data-table rtl | sort: from the cell’s start | 8px | 0px | 8px |
| data-table lead; data-table rtl | sort: icon | M17 20V4; M7 4v16; m21 16-4 4-4-4; m3 8 4-4 4 4 | M7.5 19.5v-15M3.5 8.5l4-4 4 4M16.5 4.5v15M12.5 15.5l4 4 4-4 | M17 20V4; M7 4v16; m21 16-4 4-4-4; m3 8 4-4 4 4 |
| data-table lead (desktop light, desktop dark) | Amount: text ends past the amounts by | 0px | -17px | 0px |
| data-table lead; data-table rtl | space above the filter | 16px | 0px | 16px |
| data-table lead (desktop light, desktop dark) | frame to Previous | 16.2px | 64px | 16px |
| data-table lead; data-table rtl | space below Previous | 16px | 0px | 16px |
| data-table lead | footer | 0 of 5 row(s) selected. Previous Next | 0 of 5 row(s) selected. Rows per page Page 1 of 1 Previous Next | 0 of 5 row(s) selected. Previous Next |
| data-table lead (desktop light, desktop dark) | previous: size | 74px × 28px | 98px × 32px | 74px × 28px |
| data-table lead; data-table rtl | previous: corners | 8px | 10px | 8px |
| data-table lead (desktop light, desktop dark); data-table rtl (desktop light, desktop dark) | previous: inline padding and gap | 10px, 4px | 28px 10px, 6px | 10px, 4px |
| data-table lead (desktop light, desktop dark); data-table rtl (desktop light, desktop dark) | previous: text | 12.8px / 500 | 14px / 500 | 12.8px / 500 |
| data-table lead (desktop light, phone light); data-table rtl (desktop light, phone light) | previous: border | 1px rgb(229, 229, 229) | 1px none | 1px rgb(229, 229, 229) |
| data-table lead (desktop light, phone light); data-table rtl (desktop light, phone light) | previous: fill | rgb(255, 255, 255) | none | rgb(255, 255, 255) |
| data-table lead (desktop light, desktop dark) | next: size | 50px × 28px | 71px × 32px | 50px × 28px |
| data-table lead; data-table rtl | next: corners | 8px | 10px | 8px |
| data-table lead (desktop light, desktop dark); data-table rtl (desktop light, desktop dark) | next: inline padding and gap | 10px, 4px | 10px 28px, 6px | 10px, 4px |
| data-table lead (desktop light, desktop dark); data-table rtl (desktop light, desktop dark) | next: text | 12.8px / 500 | 14px / 500 | 12.8px / 500 |
| data-table lead (desktop light, phone light); data-table rtl (desktop light, phone light) | next: border | 1px rgb(229, 229, 229) | 1px none | 1px rgb(229, 229, 229) |
| data-table lead (desktop light, phone light); data-table rtl (desktop light, phone light) | next: fill | rgb(255, 255, 255) | none | rgb(255, 255, 255) |
| data-table lead; data-table rtl | Previous to Next | 8px | 2px | 8px |
| data-table rtl (desktop light, desktop dark) | row actions: from the cell’s start and end | 8px, 22.9px | 21.7px, 8px | 8px, 22.5px |
| data-table rtl | placeholder | تصفية البريد الإلكتروني... | تصفية البريد الإلكتروني… | تصفية البريد الإلكتروني... |
| data-table rtl | columns: size | 80px × 32px | 68px × 28px | 80px × 32px |
| data-table rtl | sort: size | 126px × 32px | 112px × 28px | 126px × 32px |
| data-table rtl (desktop light, desktop dark) | frame to Previous | 16px | 64px | 16px |
| data-table rtl | footer | 0 من 5 صف(وف) محدد. السابق التالي | 0 من 5 صف(وف) محدد. صفوف في الصفحة الصفحة 1 من 1 السابق التالي | 0 من 5 صف(وف) محدد. السابق التالي |
| data-table rtl (desktop light, desktop dark) | previous: size | 51px × 28px | 72px × 32px | 51px × 28px |
| data-table rtl (desktop light, desktop dark) | next: size | 48px × 28px | 68px × 32px | 48px × 28px |
| table actions | first column | Wireless Mouse, Mechanical Keyboard, USB-C Hub | Wireless mouse, Mechanical keyboard, USB-C hub | Wireless Mouse, Mechanical Keyboard, USB-C Hub |
| data-table lead (desktop dark, phone dark); data-table rtl (desktop dark, phone dark) | previous: border | 1px rgb(255, 255, 255, 0.15) | 1px none | 1px rgb(255, 255, 255, 0.15) |
| data-table lead (desktop dark, phone dark); data-table rtl (desktop dark, phone dark) | previous: fill | rgb(255, 255, 255, 0.04) | none | rgb(255, 255, 255, 0.04) |
| data-table lead (desktop dark, phone dark); data-table rtl (desktop dark, phone dark) | next: border | 1px rgb(255, 255, 255, 0.15) | 1px none | 1px rgb(255, 255, 255, 0.15) |
| data-table lead (desktop dark, phone dark); data-table rtl (desktop dark, phone dark) | next: fill | rgb(255, 255, 255, 0.04) | none | rgb(255, 255, 255, 0.04) |
| data-table lead (phone light, phone dark) | Amount: text ends past the amounts by | 0px | -9px | 0px |
| data-table lead (phone light, phone dark) | previous: size | 74px × 28px | 34px × 32px | 74px × 28px |
| data-table lead (phone light, phone dark); data-table rtl (phone light, phone dark) | previous: inline padding and gap | 10px, 4px | 22px 10px, 6px | 10px, 4px |
| data-table lead (phone light, phone dark); data-table rtl (phone light, phone dark) | previous: text | 12.8px / 500 | 0px / 500 | 12.8px / 500 |
| data-table lead (phone light, phone dark) | next: size | 50px × 28px | 34px × 32px | 50px × 28px |
| data-table lead (phone light, phone dark); data-table rtl (phone light, phone dark) | next: inline padding and gap | 10px, 4px | 10px 22px, 6px | 10px, 4px |
| data-table lead (phone light, phone dark); data-table rtl (phone light, phone dark) | next: text | 12.8px / 500 | 0px / 500 | 12.8px / 500 |
| data-table rtl (phone light, phone dark) | filter: size | 220px × 32px | 232px × 32px | 220px × 32px |
| data-table rtl (phone light, phone dark) | frame to Previous | 16px | 101px | 16px |
| data-table rtl (phone light, phone dark) | previous: size | 51px × 28px | 34px × 32px | 51px × 28px |
| data-table rtl (phone light, phone dark) | next: size | 48px × 28px | 34px × 32px | 48px × 28px |

### Still different from Nova

| Example | Property | shadcn Nova | Before | After |
| --- | --- | --- | --- | --- |
| data-table lead (desktop light, desktop dark); data-table rtl (desktop light, desktop dark) | width of the table’s place | 572px | 590px | 590px |
| data-table lead (desktop light, desktop dark) | columns begin at | 0px, 32.9px, 150.9px, 418.3px, 517.1px | 0px, 32.4px, 148.3px, 419.4px, 534px | 0px, 31.7px, 145.3px, 403px, 535.1px |
| data-table lead | header texts | , Status, Email, Amount,  | , Status, Email, Amount, Actions | , Status, Email, Amount, Actions |
| data-table lead (desktop light, phone light); data-table rtl (desktop light, phone light); table lead (desktop light, phone light); table footer (desktop light, phone light); table actions (desktop light, phone light); table rtl (desktop light, phone light) | text color | rgb(0, 0, 0) | rgb(10, 10, 10) | rgb(10, 10, 10) |
| data-table lead (desktop light, phone light); data-table rtl (desktop light, phone light); table actions (desktop light, phone light) | row actions: text color | rgb(0, 0, 0) | rgb(10, 10, 10) | rgb(10, 10, 10) |
| data-table lead (desktop light, desktop dark) | row actions: from the cell’s start and end | 8px, 22.9px | 22px, 8px | 8px, 20.9px |
| data-table lead (desktop light, phone light); data-table rtl (desktop light, phone light) | filter: text color | rgb(0, 0, 0) | rgb(10, 10, 10) | rgb(10, 10, 10) |
| data-table lead (desktop light, phone light); data-table rtl (desktop light, phone light) | columns: text color | rgb(0, 0, 0) | rgb(10, 10, 10) | rgb(10, 10, 10) |
| data-table lead (desktop light, phone light); data-table rtl (desktop light, phone light) | sort: text color | rgb(0, 0, 0) | rgb(10, 10, 10) | rgb(10, 10, 10) |
| data-table lead (desktop light, desktop dark) | filter to Columns | 88px | 115px | 104px |
| data-table lead (desktop light, phone light); data-table rtl (desktop light, phone light) | previous: text color | rgb(0, 0, 0) | rgb(10, 10, 10) | rgb(10, 10, 10) |
| data-table lead (desktop light, phone light); data-table rtl (desktop light, phone light) | next: text color | rgb(0, 0, 0) | rgb(10, 10, 10) | rgb(10, 10, 10) |
| data-table rtl (desktop light, desktop dark) | columns begin at | 0px, 32.9px, 139.9px, 407.4px, 517.1px | 0px, 32.2px, 136.9px, 406.8px, 534.3px | 0px, 32.7px, 138.8px, 404.2px, 533.5px |
| data-table rtl | header texts | , الحالة, البريد الإلكتروني, المبلغ,  | , الحالة, البريد الإلكتروني, المبلغ, الإجراءات | , الحالة, البريد الإلكتروني, المبلغ, الإجراءات |
| data-table rtl | Amount: text ends past the amounts by | -38px | -17px | 0px |
| data-table rtl (desktop light, desktop dark) | filter to Columns | 110px | 138px | 126px |
| table lead (desktop light, desktop dark); table footer (desktop light, desktop dark); table actions (desktop light, desktop dark); table rtl (desktop light, desktop dark) | width of the table’s place | 558px | 590px | 590px |
| table lead (desktop light, desktop dark) | columns begin at | 0px, 100px, 220.2px, 407.7px | 0px, 100px, 228.6px, 429.2px | 0px, 100px, 228.6px, 429.2px |
| table lead; table rtl | total | $2,500.00 | $2,250.00 | $2,250.00 |
| table footer (desktop light, desktop dark) | columns begin at | 0px, 100px, 220.2px, 407.7px | 0px, 100px, 234.9px, 445.2px | 0px, 100px, 234.9px, 445.2px |
| table footer | total | $2,500.00 | $750.00 | $750.00 |
| table actions (desktop light, desktop dark) | columns begin at | 0px, 301.9px, 428px | 0px, 368.2px, 522px | 0px, 319.2px, 452.6px |
| table actions (desktop light, desktop dark) | row actions: from the cell’s start and end | 90px, 8px | 28px, 8px | 97.4px, 8px |
| table rtl (desktop light, desktop dark) | columns begin at | 0px, 100px, 239.6px, 399.7px | 0px, 100px, 249.4px, 420.7px | 0px, 100px, 249.4px, 420.7px |
| data-table lead (phone light, phone dark); data-table rtl (phone light, phone dark) | width of the table’s place | 306px | 308px | 308px |
| data-table lead (phone light, phone dark) | columns begin at | 0px, 24px, 110px, 305px, 377px | 0px, 24px, 110px, 311px, 396px | 0px, 24px, 110px, 305px, 405px |
| data-table lead (phone light, phone dark) | filter: size | 206px × 32px | 209px × 32px | 198px × 32px |
| data-table lead (phone light, phone dark) | filter to Columns | 0px | 8px | 8px |
| data-table lead (phone light, phone dark) | frame to Previous | 21.2px | 101px | 16px |
| data-table rtl (phone light, phone dark) | columns begin at | 0px, 24px, 102px, 297px, 377px | 0px, 24px, 102px, 303px, 398px | 0px, 24px, 102px, 297px, 392px |
| table lead (phone light, phone dark); table footer (phone light, phone dark); table actions (phone light, phone dark); table rtl (phone light, phone dark) | width of the table’s place | 260px | 308px | 308px |
| table actions (phone light, phone dark) | columns begin at | 0px, 158px, 224px | 0px, 169.3px, 240px | 0px, 166.7px, 236.3px |
| table actions (phone light, phone dark) | row actions: from the cell’s start and end | 28px, 8px | 28px, 8px | 31.7px, 8px |

### The same before and after

| Example | Property | shadcn Nova | Before | After |
| --- | --- | --- | --- | --- |
| data-table lead; data-table rtl; table lead; table footer; table actions; table rtl | header row | 40px | 40px | 40px |
| data-table lead; data-table rtl | rows, on average | 40.9px | 40.8px | 40.8px |
| data-table lead (desktop light, phone light); data-table rtl (desktop light, phone light); table lead (desktop light, phone light); table footer (desktop light, phone light); table actions (desktop light, phone light); table rtl (desktop light, phone light) | line between rows | 1px rgb(229, 229, 229) | 1px rgb(229, 229, 229) | 1px rgb(229, 229, 229) |
| data-table lead; data-table rtl; table lead; table footer; table actions; table rtl | header text | 14px / 500 | 14px / 500 | 14px / 500 |
| data-table lead | first column | Success, Success, Processing, Success, Failed | Success, Success, Processing, Success, Failed | Success, Success, Processing, Success, Failed |
| data-table lead; data-table rtl | row actions: size | 24px × 24px | 24px × 24px | 24px × 24px |
| data-table lead; data-table rtl | row actions: corners | 8px | 8px | 8px |
| data-table lead; data-table rtl; table actions | row actions: inline padding and gap | 0px, normal | 0px, normal | 0px, normal |
| data-table lead; data-table rtl; table actions | row actions: text | 14px / 500 | 14px / 500 | 14px / 500 |
| data-table lead; data-table rtl; table actions | row actions: border | 1px none | 1px none | 1px none |
| data-table lead; data-table rtl; table actions | row actions: fill | none | none | none |
| data-table lead; data-table rtl; table actions | row actions: opacity | 1 | 1 | 1 |
| data-table lead; data-table rtl; table actions | row actions: shadow | none | none | none |
| data-table lead; data-table rtl; table actions | row actions: cursor | default | default | default |
| data-table lead (desktop light, desktop dark); data-table rtl (desktop light, desktop dark) | filter: size | 384px × 32px | 384px × 32px | 384px × 32px |
| data-table lead; data-table rtl | filter: corners | 10px | 10px | 10px |
| data-table lead; data-table rtl | filter: inline padding and gap | 10px, normal | 10px, normal | 10px, normal |
| data-table lead (desktop light, desktop dark); data-table rtl (desktop light, desktop dark) | filter: text | 14px / 400 | 14px / 400 | 14px / 400 |
| data-table lead (desktop light, phone light); data-table rtl (desktop light, phone light) | filter: border | 1px rgb(229, 229, 229) | 1px rgb(229, 229, 229) | 1px rgb(229, 229, 229) |
| data-table lead (desktop light, phone light); data-table rtl (desktop light, phone light) | filter: fill | none | none | none |
| data-table lead; data-table rtl | filter: opacity | 1 | 1 | 1 |
| data-table lead; data-table rtl | filter: shadow | none | none | none |
| data-table lead; data-table rtl | filter: cursor | text | text | text |
| data-table lead (desktop light, phone light); data-table rtl (desktop light, phone light) | columns: border | 1px rgb(229, 229, 229) | 1px rgb(229, 229, 229) | 1px rgb(229, 229, 229) |
| data-table lead (desktop light, phone light); data-table rtl (desktop light, phone light) | columns: fill | rgb(255, 255, 255) | rgb(255, 255, 255) | rgb(255, 255, 255) |
| data-table lead; data-table rtl | columns: opacity | 1 | 1 | 1 |
| data-table lead; data-table rtl | columns: shadow | none | none | none |
| data-table lead; data-table rtl | columns: cursor | default | default | default |
| data-table lead; data-table rtl | sort: border | 1px none | 1px none | 1px none |
| data-table lead; data-table rtl | sort: fill | none | none | none |
| data-table lead; data-table rtl | sort: opacity | 1 | 1 | 1 |
| data-table lead; data-table rtl | sort: shadow | none | none | none |
| data-table lead; data-table rtl | sort: cursor | default | default | default |
| data-table lead; data-table rtl | select row: size | 16px × 16px | 16px × 16px | 16px × 16px |
| data-table lead; data-table rtl | select row: corners | 4px | 4px | 4px |
| data-table lead (desktop light, phone light); data-table rtl (desktop light, phone light) | select row: border | 1px rgb(229, 229, 229) | 1px rgb(229, 229, 229) | 1px rgb(229, 229, 229) |
| data-table lead (desktop light, phone light); data-table rtl (desktop light, phone light) | select row: fill | none | none | none |
| data-table lead; data-table rtl | filter to the frame | 16px | 16px | 16px |
| data-table lead (desktop light, phone light); data-table rtl (desktop light, phone light) | frame | 246.5px, corners 8px, 1px rgb(229, 229, 229) | 246.5px, corners 8px, 1px rgb(229, 229, 229) | 246.5px, corners 8px, 1px rgb(229, 229, 229) |
| data-table lead (desktop light, phone light); data-table rtl (desktop light, phone light) | selection text | 14px / 400, rgb(115, 115, 115) | 14px / 400, rgb(115, 115, 115) | 14px / 400, rgb(115, 115, 115) |
| data-table lead; data-table rtl | previous: opacity | 0.5 | 0.5 | 0.5 |
| data-table lead; data-table rtl | previous: shadow | none | none | none |
| data-table lead; data-table rtl | previous: cursor | default | default | default |
| data-table lead; data-table rtl | next: opacity | 0.5 | 0.5 | 0.5 |
| data-table lead; data-table rtl | next: shadow | none | none | none |
| data-table lead; data-table rtl | next: cursor | default | default | default |
| data-table rtl | first column | ناجح, ناجح, قيد المعالجة, ناجح, فشل | ناجح, ناجح, قيد المعالجة, ناجح, فشل | ناجح, ناجح, قيد المعالجة, ناجح, فشل |
| table lead; table footer; table rtl | rows, on average | 37px | 37px | 37px |
| table lead; table footer | header texts | Invoice, Status, Method, Amount | Invoice, Status, Method, Amount | Invoice, Status, Method, Amount |
| table lead; table footer; table rtl | weights of the first row | 500, 400, 400, 400 | 500, 400, 400, 400 | 500, 400, 400, 400 |
| table lead; table rtl | first column | INV001, INV002, INV003, INV004, INV005, INV006, INV007 | INV001, INV002, INV003, INV004, INV005, INV006, INV007 | INV001, INV002, INV003, INV004, INV005, INV006, INV007 |
| table lead (desktop light, phone light); table footer (desktop light, phone light); table rtl (desktop light, phone light) | footer row | 36.5px, 14px / 500, rgb(245, 245, 245, 0.50) | 36.5px, 14px / 500, rgb(245, 245, 245, 0.50) | 36.5px, 14px / 500, rgb(245, 245, 245, 0.50) |
| table footer | first column | INV001, INV002, INV003 | INV001, INV002, INV003 | INV001, INV002, INV003 |
| table actions | rows, on average | 48.8px | 48.8px | 48.8px |
| table actions | header texts | Product, Price, Actions | Product, Price, Actions | Product, Price, Actions |
| table actions | weights of the first row | 500, 400, - | 500, 400, - | 500, 400, - |
| table actions | row actions: size | 32px × 32px | 32px × 32px | 32px × 32px |
| table actions | row actions: corners | 10px | 10px | 10px |
| table rtl | header texts | الفاتورة, الحالة, الطريقة, المبلغ | الفاتورة, الحالة, الطريقة, المبلغ | الفاتورة, الحالة, الطريقة, المبلغ |
| data-table lead (desktop dark, phone dark); data-table rtl (desktop dark, phone dark); table lead (desktop dark, phone dark); table footer (desktop dark, phone dark); table actions (desktop dark, phone dark); table rtl (desktop dark, phone dark) | line between rows | 1px rgb(245, 255, 255, 0.10) | 1px rgb(245, 255, 255, 0.10) | 1px rgb(245, 255, 255, 0.10) |
| data-table lead (desktop dark, phone dark); data-table rtl (desktop dark, phone dark); table lead (desktop dark, phone dark); table footer (desktop dark, phone dark); table actions (desktop dark, phone dark); table rtl (desktop dark, phone dark) | text color | rgb(250, 250, 250) | rgb(250, 250, 250) | rgb(250, 250, 250) |
| data-table lead (desktop dark, phone dark); data-table rtl (desktop dark, phone dark); table actions (desktop dark, phone dark) | row actions: text color | rgb(250, 250, 250) | rgb(250, 250, 250) | rgb(250, 250, 250) |
| data-table lead (desktop dark, phone dark); data-table rtl (desktop dark, phone dark) | filter: text color | rgb(250, 250, 250) | rgb(250, 250, 250) | rgb(250, 250, 250) |
| data-table lead (desktop dark, phone dark); data-table rtl (desktop dark, phone dark) | filter: border | 1px rgb(255, 255, 255, 0.15) | 1px rgb(255, 255, 255, 0.15) | 1px rgb(255, 255, 255, 0.15) |
| data-table lead (desktop dark, phone dark); data-table rtl (desktop dark, phone dark) | filter: fill | rgb(255, 255, 255, 0.04) | rgb(255, 255, 255, 0.04) | rgb(255, 255, 255, 0.04) |
| data-table lead (desktop dark, phone dark); data-table rtl (desktop dark, phone dark) | columns: text color | rgb(250, 250, 250) | rgb(250, 250, 250) | rgb(250, 250, 250) |
| data-table lead (desktop dark, phone dark); data-table rtl (desktop dark, phone dark) | columns: border | 1px rgb(255, 255, 255, 0.15) | 1px rgb(255, 255, 255, 0.15) | 1px rgb(255, 255, 255, 0.15) |
| data-table lead (desktop dark, phone dark); data-table rtl (desktop dark, phone dark) | columns: fill | rgb(255, 255, 255, 0.04) | rgb(255, 255, 255, 0.04) | rgb(255, 255, 255, 0.04) |
| data-table lead (desktop dark, phone dark); data-table rtl (desktop dark, phone dark) | sort: text color | rgb(250, 250, 250) | rgb(250, 250, 250) | rgb(250, 250, 250) |
| data-table lead (desktop dark, phone dark); data-table rtl (desktop dark, phone dark) | select row: border | 1px rgb(255, 255, 255, 0.15) | 1px rgb(255, 255, 255, 0.15) | 1px rgb(255, 255, 255, 0.15) |
| data-table lead (desktop dark, phone dark); data-table rtl (desktop dark, phone dark) | select row: fill | rgb(255, 255, 255, 0.04) | rgb(255, 255, 255, 0.04) | rgb(255, 255, 255, 0.04) |
| data-table lead (desktop dark, phone dark); data-table rtl (desktop dark, phone dark) | frame | 246.5px, corners 8px, 1px rgb(245, 255, 255, 0.10) | 246.5px, corners 8px, 1px rgb(245, 255, 255, 0.10) | 246.5px, corners 8px, 1px rgb(245, 255, 255, 0.10) |
| data-table lead (desktop dark, phone dark); data-table rtl (desktop dark, phone dark) | selection text | 14px / 400, rgb(161, 161, 161) | 14px / 400, rgb(161, 161, 161) | 14px / 400, rgb(161, 161, 161) |
| data-table lead (desktop dark, phone dark); data-table rtl (desktop dark, phone dark) | previous: text color | rgb(250, 250, 250) | rgb(250, 250, 250) | rgb(250, 250, 250) |
| data-table lead (desktop dark, phone dark); data-table rtl (desktop dark, phone dark) | next: text color | rgb(250, 250, 250) | rgb(250, 250, 250) | rgb(250, 250, 250) |
| table lead (desktop dark, phone dark); table footer (desktop dark, phone dark); table rtl (desktop dark, phone dark) | footer row | 36.5px, 14px / 500, rgb(38, 38, 38, 0.50) | 36.5px, 14px / 500, rgb(38, 38, 38, 0.50) | 36.5px, 14px / 500, rgb(38, 38, 38, 0.50) |
| data-table lead (phone light, phone dark); data-table rtl (phone light, phone dark) | row actions: from the cell’s start and end | 8px, 8px | 8px, 8px | 8px, 8px |
| data-table lead (phone light, phone dark); data-table rtl (phone light, phone dark) | filter: text | 16px / 400 | 16px / 400 | 16px / 400 |
| data-table rtl (phone light, phone dark) | filter to Columns | 8px | 8px | 8px |
| table lead (phone light, phone dark); table footer (phone light, phone dark) | columns begin at | 0px, 67px, 135px, 241px | 0px, 67px, 135px, 241px | 0px, 67px, 135px, 241px |
| table rtl (phone light, phone dark) | columns begin at | 0px, 67px, 142px, 228px | 0px, 67px, 142px, 228px | 0px, 67px, 142px, 228px |

## Presses and keys

A mouse on the desktop and taps on the phone, at real coordinates.

### Changed, and the same as Nova now

None.

### Still different from Nova

| Example | Property | shadcn Nova | Before | After |
| --- | --- | --- | --- | --- |
| data-table lead | Tab stops | filter, columns, select all, sort Email, each row’s checkbox and actions | filter, columns, the table’s scroll area, select all, sort Email, sort Amount, each row’s checkbox and actions, native-select | filter, columns, the table’s scroll area, select all, sort Email, sort Amount, each row’s checkbox and actions |
| data-table lead (desktop) | Tab from Columns, then Arrow Right | focus on select all, nothing to scroll | focus on the table’s scroll area, nothing to scroll | focus on the table’s scroll area, nothing to scroll |
| data-table lead | focus on the filter | 3px ring | 2px outline, 2px away | 2px outline, 2px away |
| table lead (desktop) | Tab to the table, then Arrow Right | focus on pre, nothing to scroll | focus on the table’s scroll area, nothing to scroll | focus on the table’s scroll area, nothing to scroll |
| data-table lead (phone) | Tab from Columns, then Arrow Right | focus on select all, scrolls the table | focus on the table’s scroll area, scrolls the table | focus on the table’s scroll area, scrolls the table |

### The same before and after

| Example | Property | shadcn Nova | Before | After |
| --- | --- | --- | --- | --- |
| data-table lead | the filter “abe” leaves | abe45; 0 of 1 row(s) selected. | abe45; 0 of 1 row(s) selected. | abe45; 0 of 1 row(s) selected. |
| data-table lead | the filter “nobody” leaves | No results.; 0 of 0 row(s) selected. | No results.; 0 of 0 row(s) selected. | No results.; 0 of 0 row(s) selected. |
| data-table lead (desktop) | presses that sort | top, bottom, left, right | top, bottom, left, right | top, bottom, left, right |
| data-table lead (desktop) | a sorted table begins with | silas22 | silas22 | silas22 |
| data-table lead | a pressed checkbox | 1 of 5 row(s) selected. | 1 of 5 row(s) selected. | 1 of 5 row(s) selected. |
| data-table lead | a press on the page’s checkbox | 5 of 5 row(s) selected. | 5 of 5 row(s) selected. | 5 of 5 row(s) selected. |
| data-table lead | and another | 0 of 5 row(s) selected. | 0 of 5 row(s) selected. | 0 of 5 row(s) selected. |
| data-table lead (desktop) | presses that open Columns | top, bottom, left, right | top, bottom, left, right | top, bottom, left, right |
| data-table lead (desktop) | Columns menu | 176px wide, 4px below, ends 0px from its button’s end | 176px wide, 4px below, ends 0px from its button’s end | 176px wide, 4px below, ends 0px from its button’s end |
| data-table lead | Columns items | status, email, amount | status, email, amount | status, email, amount |
| data-table lead | a pressed column | 4 columns left, menu open | 4 columns left, menu open | 4 columns left, menu open |
| data-table lead | Escape in Columns | focus on columns | focus on columns | focus on columns |
| data-table lead (desktop) | Row actions menu | 176px wide, 4px below, ends 0.1px from its button’s end | 176px wide, 4px below, ends 0px from its button’s end | 176px wide, 4px below, ends 0px from its button’s end |
| data-table lead | Row actions items | copy payment id, view customer, view payment details | copy payment id, view customer, view payment details | copy payment id, view customer, view payment details |
| data-table lead | Escape in Row actions | focus on a row’s actions | focus on a row’s actions | focus on a row’s actions |
| table actions (desktop) | presses that open a row’s menu | top, bottom, left, right | top, bottom, left, right | top, bottom, left, right |
| table actions | Enter, then Escape | opens it, then focus on a row’s actions | opens it, then focus on a row’s actions | opens it, then focus on a row’s actions |
| data-table lead (phone) | presses that sort | top, bottom, left, right, past the bottom | top, bottom, left, right, past the bottom | top, bottom, left, right, past the bottom |
| data-table lead (phone) | a sorted table begins with | abe45 | abe45 | abe45 |
| data-table lead (phone) | presses that open Columns | top, bottom, left, right, past the bottom | top, bottom, left, right, past the bottom | top, bottom, left, right, past the bottom |
| data-table lead (phone) | Columns menu | 176px wide, 4.1px below, ends 0px from its button’s end | 176px wide, 4px below, ends 0px from its button’s end | 176px wide, 4px below, ends 0px from its button’s end |
| data-table lead (phone) | Row actions menu | 176px wide, 4.1px below, ends 0px from its button’s end | 176px wide, 4px below, ends 0px from its button’s end | 176px wide, 4px below, ends 0px from its button’s end |
| table lead (phone) | Tab to the table, then Arrow Right | focus on the table’s scroll area, scrolls the table | focus on the table’s scroll area, scrolls the table | focus on the table’s scroll area, scrolls the table |
| table actions (phone) | presses that open a row’s menu | top, bottom, left, right, past the bottom | top, bottom, left, right, past the bottom | top, bottom, left, right, past the bottom |

## More contrast and forced colors

The Data Table lead again, under each setting.

### Changed, and the same as Nova now

| Example | Property | shadcn Nova | Before | After |
| --- | --- | --- | --- | --- |
| data-table lead (more contrast, desktop light, more contrast, phone light) | previous: border | 1px rgb(229, 229, 229) | 1px none | 1px rgb(229, 229, 229) |
| data-table lead (more contrast, desktop light, more contrast, phone light, forced colors, desktop light, forced colors, phone light) | previous: fill | rgb(255, 255, 255) | none | rgb(255, 255, 255) |
| data-table lead (more contrast, desktop light, more contrast, phone light) | next: border | 1px rgb(229, 229, 229) | 1px none | 1px rgb(229, 229, 229) |
| data-table lead (more contrast, desktop light, more contrast, phone light, forced colors, desktop light, forced colors, phone light) | next: fill | rgb(255, 255, 255) | none | rgb(255, 255, 255) |
| data-table lead (forced colors, desktop dark, forced colors, phone dark) | previous: fill | rgb(0, 0, 0, 0.04) | none | rgb(0, 0, 0, 0.04) |
| data-table lead (forced colors, desktop dark, forced colors, phone dark) | next: fill | rgb(0, 0, 0, 0.04) | none | rgb(0, 0, 0, 0.04) |

### Still different from Nova

| Example | Property | shadcn Nova | Before | After |
| --- | --- | --- | --- | --- |
| data-table lead (more contrast, desktop light, more contrast, phone light) | text color | rgb(0, 0, 0) | rgb(10, 10, 10) | rgb(10, 10, 10) |
| data-table lead (more contrast, desktop light, more contrast, phone light) | row actions: text color | rgb(0, 0, 0) | rgb(10, 10, 10) | rgb(10, 10, 10) |
| data-table lead (more contrast, desktop light, more contrast, phone light) | row actions: border | 1px rgb(161, 161, 161) | 1px rgb(115, 115, 115) | 1px rgb(115, 115, 115) |
| data-table lead (more contrast, desktop light, more contrast, phone light) | filter: text color | rgb(0, 0, 0) | rgb(10, 10, 10) | rgb(10, 10, 10) |
| data-table lead (more contrast, desktop light, more contrast, phone light) | filter: border | 1px rgb(229, 229, 229) | 1px rgb(134, 134, 134) | 1px rgb(134, 134, 134) |
| data-table lead (more contrast, desktop light, more contrast, phone light) | columns: text color | rgb(0, 0, 0) | rgb(10, 10, 10) | rgb(10, 10, 10) |
| data-table lead (more contrast, desktop light, more contrast, phone light) | sort: text color | rgb(0, 0, 0) | rgb(10, 10, 10) | rgb(10, 10, 10) |
| data-table lead (more contrast, desktop light, more contrast, phone light) | select row: border | 1px rgb(229, 229, 229) | 1px rgb(134, 134, 134) | 1px rgb(134, 134, 134) |
| data-table lead (more contrast, desktop light, more contrast, phone light) | previous: text color | rgb(0, 0, 0) | rgb(10, 10, 10) | rgb(10, 10, 10) |
| data-table lead (more contrast, desktop light, more contrast, phone light) | next: text color | rgb(0, 0, 0) | rgb(10, 10, 10) | rgb(10, 10, 10) |
| data-table lead (more contrast, desktop dark, more contrast, phone dark) | filter: border | 1px rgb(255, 255, 255, 0.15) | 1px rgb(115, 115, 115) | 1px rgb(115, 115, 115) |
| data-table lead (more contrast, desktop dark, more contrast, phone dark) | filter: fill | rgb(255, 255, 255, 0.04) | rgb(116, 116, 116, 0.30) | rgb(116, 116, 116, 0.30) |
| data-table lead (more contrast, desktop dark, more contrast, phone dark) | columns: border | 1px rgb(255, 255, 255, 0.15) | 1px rgb(115, 115, 115) | 1px rgb(115, 115, 115) |
| data-table lead (more contrast, desktop dark, more contrast, phone dark) | columns: fill | rgb(255, 255, 255, 0.04) | rgb(116, 116, 116, 0.30) | rgb(116, 116, 116, 0.30) |
| data-table lead (more contrast, desktop dark, more contrast, phone dark) | previous: border | 1px rgb(255, 255, 255, 0.15) | 1px none | 1px rgb(115, 115, 115) |
| data-table lead (more contrast, desktop dark, more contrast, phone dark) | previous: fill | rgb(255, 255, 255, 0.04) | none | rgb(116, 116, 116, 0.30) |
| data-table lead (more contrast, desktop dark, more contrast, phone dark) | next: border | 1px rgb(255, 255, 255, 0.15) | 1px none | 1px rgb(115, 115, 115) |
| data-table lead (more contrast, desktop dark, more contrast, phone dark) | next: fill | rgb(255, 255, 255, 0.04) | none | rgb(116, 116, 116, 0.30) |
| data-table lead (forced colors, desktop light, forced colors, phone light) | select row: border | 1px rgb(0, 0, 0) | none | none |
| data-table lead (forced colors, desktop dark, forced colors, phone dark) | select row: border | 1px rgb(255, 255, 255) | none | none |

### The same before and after

| Example | Property | shadcn Nova | Before | After |
| --- | --- | --- | --- | --- |
| data-table lead (more contrast, desktop light, more contrast, phone light) | line between rows | 1px rgb(229, 229, 229) | 1px rgb(229, 229, 229) | 1px rgb(229, 229, 229) |
| data-table lead (more contrast, desktop light) | row actions: fill | rgb(245, 245, 245) | rgb(245, 245, 245) | rgb(245, 245, 245) |
| data-table lead (more contrast, desktop light, more contrast, phone light, forced colors, desktop light, forced colors, phone light) | filter: fill | none | none | none |
| data-table lead (more contrast, desktop light, more contrast, phone light) | columns: border | 1px rgb(229, 229, 229) | 1px rgb(229, 229, 229) | 1px rgb(229, 229, 229) |
| data-table lead (more contrast, desktop light, more contrast, phone light, forced colors, desktop light, forced colors, phone light) | columns: fill | rgb(255, 255, 255) | rgb(255, 255, 255) | rgb(255, 255, 255) |
| data-table lead (more contrast, desktop light, more contrast, desktop dark, more contrast, phone light, more contrast, phone dark) | sort: border | 1px none | 1px none | 1px none |
| data-table lead | sort: fill | none | none | none |
| data-table lead (more contrast, desktop light, more contrast, phone light, forced colors, desktop light, forced colors, phone light) | select row: fill | none | none | none |
| data-table lead (more contrast, desktop light, more contrast, phone light) | frame | 246.5px, corners 8px, 1px rgb(229, 229, 229) | 246.5px, corners 8px, 1px rgb(229, 229, 229) | 246.5px, corners 8px, 1px rgb(229, 229, 229) |
| data-table lead (more contrast, desktop dark, more contrast, phone dark) | line between rows | 1px rgb(245, 255, 255, 0.10) | 1px rgb(245, 255, 255, 0.10) | 1px rgb(245, 255, 255, 0.10) |
| data-table lead (more contrast, desktop dark, more contrast, phone dark) | text color | rgb(250, 250, 250) | rgb(250, 250, 250) | rgb(250, 250, 250) |
| data-table lead (more contrast, desktop dark, more contrast, phone dark) | row actions: text color | rgb(250, 250, 250) | rgb(250, 250, 250) | rgb(250, 250, 250) |
| data-table lead (more contrast, desktop dark, more contrast, phone dark) | row actions: border | 1px rgb(115, 115, 115) | 1px rgb(115, 115, 115) | 1px rgb(115, 115, 115) |
| data-table lead (more contrast, desktop dark) | row actions: fill | rgb(38, 38, 38, 0.50) | rgb(38, 38, 38, 0.50) | rgb(38, 38, 38, 0.50) |
| data-table lead (more contrast, desktop dark, more contrast, phone dark) | filter: text color | rgb(250, 250, 250) | rgb(250, 250, 250) | rgb(250, 250, 250) |
| data-table lead (more contrast, desktop dark, more contrast, phone dark) | columns: text color | rgb(250, 250, 250) | rgb(250, 250, 250) | rgb(250, 250, 250) |
| data-table lead (more contrast, desktop dark, more contrast, phone dark) | sort: text color | rgb(250, 250, 250) | rgb(250, 250, 250) | rgb(250, 250, 250) |
| data-table lead (more contrast, desktop dark, more contrast, phone dark) | select row: border | 1px rgb(229, 229, 229) | 1px rgb(229, 229, 229) | 1px rgb(229, 229, 229) |
| data-table lead (more contrast, desktop dark, more contrast, phone dark) | select row: fill | rgb(229, 229, 229) | rgb(229, 229, 229) | rgb(229, 229, 229) |
| data-table lead (more contrast, desktop dark, more contrast, phone dark) | frame | 246.5px, corners 8px, 1px rgb(245, 255, 255, 0.10) | 246.5px, corners 8px, 1px rgb(245, 255, 255, 0.10) | 246.5px, corners 8px, 1px rgb(245, 255, 255, 0.10) |
| data-table lead (more contrast, desktop dark, more contrast, phone dark) | previous: text color | rgb(250, 250, 250) | rgb(250, 250, 250) | rgb(250, 250, 250) |
| data-table lead (more contrast, desktop dark, more contrast, phone dark) | next: text color | rgb(250, 250, 250) | rgb(250, 250, 250) | rgb(250, 250, 250) |
| data-table lead (more contrast, phone light, more contrast, phone dark, forced colors, phone light, forced colors, phone dark) | row actions: fill | none | none | none |
| data-table lead (forced colors, desktop light, forced colors, phone light) | line between rows | 1px rgb(0, 0, 0) | 1px rgb(0, 0, 0) | 1px rgb(0, 0, 0) |
| data-table lead (forced colors, desktop light, forced colors, phone light) | text color | rgb(0, 0, 0) | rgb(0, 0, 0) | rgb(0, 0, 0) |
| data-table lead (forced colors, desktop light, forced colors, phone light) | row actions: text color | rgb(0, 0, 0) | rgb(0, 0, 0) | rgb(0, 0, 0) |
| data-table lead (forced colors, desktop light, forced colors, phone light) | row actions: border | 1px rgb(5, 0, 72, 0.80) | 1px rgb(5, 0, 72, 0.80) | 1px rgb(5, 0, 72, 0.80) |
| data-table lead (forced colors, desktop light) | row actions: fill | rgb(255, 255, 255) | rgb(255, 255, 255) | rgb(255, 255, 255) |
| data-table lead (forced colors, desktop light, forced colors, phone light) | filter: text color | rgb(0, 0, 0) | rgb(0, 0, 0) | rgb(0, 0, 0) |
| data-table lead (forced colors, desktop light, forced colors, phone light) | filter: border | 1px rgb(0, 0, 0) | 1px rgb(0, 0, 0) | 1px rgb(0, 0, 0) |
| data-table lead (forced colors, desktop light, forced colors, phone light) | columns: text color | rgb(0, 0, 0) | rgb(0, 0, 0) | rgb(0, 0, 0) |
| data-table lead (forced colors, desktop light, forced colors, phone light) | columns: border | 1px rgb(0, 0, 0) | 1px rgb(0, 0, 0) | 1px rgb(0, 0, 0) |
| data-table lead (forced colors, desktop light, forced colors, phone light) | sort: text color | rgb(0, 0, 0) | rgb(0, 0, 0) | rgb(0, 0, 0) |
| data-table lead (forced colors, desktop light, forced colors, phone light) | sort: border | 1px rgb(0, 0, 0) | 1px rgb(0, 0, 0) | 1px rgb(0, 0, 0) |
| data-table lead (forced colors, desktop light, forced colors, phone light) | frame | 246.5px, corners 8px, 1px rgb(0, 0, 0) | 246.5px, corners 8px, 1px rgb(0, 0, 0) | 246.5px, corners 8px, 1px rgb(0, 0, 0) |
| data-table lead (forced colors, desktop light, forced colors, phone light) | previous: text color | rgb(96, 0, 0) | rgb(96, 0, 0) | rgb(96, 0, 0) |
| data-table lead (forced colors, desktop light, forced colors, phone light) | previous: border | 1px rgb(96, 0, 0) | 1px rgb(96, 0, 0) | 1px rgb(96, 0, 0) |
| data-table lead (forced colors, desktop light, forced colors, phone light) | next: text color | rgb(96, 0, 0) | rgb(96, 0, 0) | rgb(96, 0, 0) |
| data-table lead (forced colors, desktop light, forced colors, phone light) | next: border | 1px rgb(96, 0, 0) | 1px rgb(96, 0, 0) | 1px rgb(96, 0, 0) |
| data-table lead (forced colors, desktop dark, forced colors, phone dark) | line between rows | 1px rgb(255, 255, 255) | 1px rgb(255, 255, 255) | 1px rgb(255, 255, 255) |
| data-table lead (forced colors, desktop dark, forced colors, phone dark) | text color | rgb(255, 255, 255) | rgb(255, 255, 255) | rgb(255, 255, 255) |
| data-table lead (forced colors, desktop dark, forced colors, phone dark) | row actions: text color | rgb(255, 255, 255) | rgb(255, 255, 255) | rgb(255, 255, 255) |
| data-table lead (forced colors, desktop dark, forced colors, phone dark) | row actions: border | 1px rgb(0, 230, 255, 0.80) | 1px rgb(0, 230, 255, 0.80) | 1px rgb(0, 230, 255, 0.80) |
| data-table lead (forced colors, desktop dark) | row actions: fill | rgb(0, 0, 0, 0.50) | rgb(0, 0, 0, 0.50) | rgb(0, 0, 0, 0.50) |
| data-table lead (forced colors, desktop dark, forced colors, phone dark) | filter: text color | rgb(255, 255, 255) | rgb(255, 255, 255) | rgb(255, 255, 255) |
| data-table lead (forced colors, desktop dark, forced colors, phone dark) | filter: border | 1px rgb(255, 255, 255) | 1px rgb(255, 255, 255) | 1px rgb(255, 255, 255) |
| data-table lead (forced colors, desktop dark, forced colors, phone dark) | filter: fill | rgb(0, 0, 0, 0.04) | rgb(0, 0, 0, 0.04) | rgb(0, 0, 0, 0.04) |
| data-table lead (forced colors, desktop dark, forced colors, phone dark) | columns: text color | rgb(255, 255, 255) | rgb(255, 255, 255) | rgb(255, 255, 255) |
| data-table lead (forced colors, desktop dark, forced colors, phone dark) | columns: border | 1px rgb(255, 255, 255) | 1px rgb(255, 255, 255) | 1px rgb(255, 255, 255) |
| data-table lead (forced colors, desktop dark, forced colors, phone dark) | columns: fill | rgb(0, 0, 0, 0.04) | rgb(0, 0, 0, 0.04) | rgb(0, 0, 0, 0.04) |
| data-table lead (forced colors, desktop dark, forced colors, phone dark) | sort: text color | rgb(255, 255, 255) | rgb(255, 255, 255) | rgb(255, 255, 255) |
| data-table lead (forced colors, desktop dark, forced colors, phone dark) | sort: border | 1px rgb(255, 255, 255) | 1px rgb(255, 255, 255) | 1px rgb(255, 255, 255) |
| data-table lead (forced colors, desktop dark, forced colors, phone dark) | select row: fill | rgb(0, 0, 0) | rgb(0, 0, 0) | rgb(0, 0, 0) |
| data-table lead (forced colors, desktop dark, forced colors, phone dark) | frame | 246.5px, corners 8px, 1px rgb(255, 255, 255) | 246.5px, corners 8px, 1px rgb(255, 255, 255) | 246.5px, corners 8px, 1px rgb(255, 255, 255) |
| data-table lead (forced colors, desktop dark, forced colors, phone dark) | previous: text color | rgb(63, 242, 63) | rgb(63, 242, 63) | rgb(63, 242, 63) |
| data-table lead (forced colors, desktop dark, forced colors, phone dark) | previous: border | 1px rgb(63, 242, 63) | 1px rgb(63, 242, 63) | 1px rgb(63, 242, 63) |
| data-table lead (forced colors, desktop dark, forced colors, phone dark) | next: text color | rgb(63, 242, 63) | rgb(63, 242, 63) | rgb(63, 242, 63) |
| data-table lead (forced colors, desktop dark, forced colors, phone dark) | next: border | 1px rgb(63, 242, 63) | 1px rgb(63, 242, 63) | 1px rgb(63, 242, 63) |
