# Select's keys and what a screen reader is told

Captured 2026-12-23T10:51:37.590Z in chromium 156.0.8078.4, headless, by [`select.ts`](../../../batches/1494/select.ts). shadcn is deployment `dpl_3LvEYYSF1JjP7io1C2mJJeS51ta2`, before is `36cbe1784` and after is `efdd7586b`. [`keys.json`](keys.json) has every reading.

The keys start on a closed trigger with focus and nothing chosen. Each cell shows the trigger's text, whether the list is open, and the option the accessibility tree names as focused (shadcn) or as the combobox's active descendant (RemixCN), or what has focus while no option does. No screen reader ran.

| Keys | shadcn | After | Result | Changed by this batch |
| --- | --- | --- | --- | --- |
| lead: Enter | Select a fruit, open; on option, “Select a fruit”, selected | Select a fruit, open; on option, “Select a fruit”, selected | same | no |
| lead: Space | Select a fruit, open; on option, “Select a fruit”, selected | Select a fruit, open; on option, “Select a fruit”, selected | same | no |
| lead: ArrowDown | Select a fruit, open; on option, “Select a fruit”, selected | Select a fruit, open; on option, “Select a fruit”, selected | same | no |
| lead: ArrowUp | Select a fruit, open; on option, “Select a fruit”, selected | Select a fruit, open; on option, “Select a fruit”, selected | same | no |
| lead: Home | Select a fruit, closed; on combobox, without a name, not expanded, value “Select a fruit” | Select a fruit, open; on option, “Select a fruit”, selected | differs | no |
| lead: End | Select a fruit, closed; on combobox, without a name, not expanded, value “Select a fruit” | Select a fruit, open; on option, “Pineapple”, not selected | differs | no |
| lead: b | Banana, closed; on combobox, without a name, not expanded, value “Banana” | Banana, closed; on combobox, “Fruit”, not expanded, value “Banana” | same | no |
| lead: Alt+ArrowDown | Select a fruit, open; on option, “Select a fruit”, selected | Select a fruit, open; on option, “Select a fruit”, selected | same | no |
| lead: PageDown | Select a fruit, closed; on combobox, without a name, not expanded, value “Select a fruit” | Select a fruit, closed; on combobox, “Fruit”, not expanded, value “Select a fruit” | same | no |
| lead: Enter, ArrowDown, ArrowDown | Select a fruit, open; on option, “Banana”, not selected | Select a fruit, open; on option, “Banana”, not selected | same | no |
| lead: Enter, End | Select a fruit, open; on option, “Pineapple”, not selected | Select a fruit, open; on option, “Pineapple”, not selected | same | no |
| lead: Enter, End, ArrowDown | Select a fruit, open; on option, “Pineapple”, not selected | Select a fruit, open; on option, “Pineapple”, not selected | same | no |
| lead: Enter, ArrowUp | Select a fruit, open; on option, “Select a fruit”, selected | Select a fruit, open; on option, “Select a fruit”, selected | same | no |
| lead: Enter, PageDown | Select a fruit, open; on option, “Select a fruit”, selected | Select a fruit, open; on option, “Select a fruit”, selected | same | no |
| lead: Enter, End, PageUp | Select a fruit, open; on option, “Pineapple”, not selected | Select a fruit, open; on option, “Pineapple”, not selected | same | no |
| lead: Enter, g | Select a fruit, open; on option, “Grapes”, not selected | Select a fruit, open; on option, “Grapes”, not selected | same | no |
| lead: Enter, b, b | Select a fruit, open; on option, “Blueberry”, not selected | Select a fruit, open; on option, “Blueberry”, not selected | same | no |
| lead: Enter, ArrowDown, Enter | Apple, closed; on combobox, without a name, not expanded, value “Apple” | Apple, closed; on combobox, “Fruit”, not expanded, value “Apple” | same | no |
| lead: Enter, ArrowDown, Space | Apple, closed; on combobox, without a name, not expanded, value “Apple” | Apple, closed; on combobox, “Fruit”, not expanded, value “Apple” | same | no |
| lead: Enter, ArrowDown, Tab | Select a fruit, closed; on generic, “import { Select, SelectContent,” | Select a fruit, closed; on DisclosureTriangle, “View Code for SelectBasic”, not expanded | same | no |
| lead: Enter, ArrowDown, Shift+Tab | Select a fruit, closed; on combobox, without a name, not expanded, value “Select a fruit” | Select a fruit, closed; on link, “Source and credits” | same | no |
| lead: Enter, ArrowDown, Escape | Select a fruit, closed; on combobox, without a name, not expanded, value “Select a fruit” | Select a fruit, closed; on combobox, “Fruit”, not expanded, value “Select a fruit” | same | no |
| lead: Enter, ArrowDown, Alt+ArrowUp | Select a fruit, open; on option, “Select a fruit”, selected | Apple, closed; on combobox, “Fruit”, not expanded, value “Apple” | differs | no |
| lead: Enter, ArrowDown, Enter, Enter | Apple, open; on option, “Apple”, selected | Apple, open; on option, “Apple”, selected | same | no |
| lead: Enter, ArrowDown, Enter, ArrowUp | Apple, open; on option, “Apple”, selected | Apple, open; on option, “Apple”, selected | same | no |
| groups: Enter, ArrowDown, ArrowDown | Select a fruit, open; on option, “Blueberry”, not selected | Select a fruit, open; on option, “Blueberry”, not selected | same | no |
| groups: Enter, End | Select a fruit, open; on option, “Spinach”, not selected | Select a fruit, open; on option, “Spinach”, not selected | same | no |
| groups: Enter, End, ArrowDown | Select a fruit, open; on option, “Spinach”, not selected | Select a fruit, open; on option, “Spinach”, not selected | same | no |
| groups: Enter, ArrowUp | Select a fruit, open; on option, “Apple”, not selected | Select a fruit, open; on option, “Apple”, not selected | same | no |
| groups: Enter, PageDown | Select a fruit, open; on option, “Apple”, not selected | Select a fruit, open; on option, “Apple”, not selected | same | no |
| groups: Enter, End, PageUp | Select a fruit, open; on option, “Spinach”, not selected | Select a fruit, open; on option, “Spinach”, not selected | same | no |
| groups: Enter, g | Select a fruit, open; on option, “Apple”, not selected | Select a fruit, open; on option, “Apple”, not selected | same | no |
| groups: Enter, b, b | Select a fruit, open; on option, “Blueberry”, not selected | Select a fruit, open; on option, “Blueberry”, not selected | same | no |
| scrollable: Enter, ArrowDown, ArrowDown | Select a timezone, open; on option, “Mountain Standard Time”, not selected | Select a timezone, open; on option, “Mountain Standard Time”, not selected | same | no |
| scrollable: Enter, End | Select a timezone, open; on option, “Chile Standard Time”, not selected | Select a timezone, open; on option, “Chile Standard Time”, not selected | same | no |
| scrollable: Enter, End, ArrowDown | Select a timezone, open; on option, “Chile Standard Time”, not selected | Select a timezone, open; on option, “Chile Standard Time”, not selected | same | no |
| scrollable: Enter, ArrowUp | Select a timezone, open; on option, “Eastern Standard Time”, not selected | Select a timezone, open; on option, “Eastern Standard Time”, not selected | same | no |
| scrollable: Enter, PageDown | Select a timezone, open; on option, “Eastern Standard Time”, not selected | Select a timezone, open; on option, “Eastern Standard Time”, not selected | same | no |
| scrollable: Enter, End, PageUp | Select a timezone, open; on option, “Chile Standard Time”, not selected | Select a timezone, open; on option, “Chile Standard Time”, not selected | same | no |
| scrollable: Enter, g | Select a timezone, open; on option, “Greenwich Mean Time”, not selected | Select a timezone, open; on option, “Greenwich Mean Time”, not selected | same | no |
| scrollable: Enter, b, b | Select a timezone, open; on option, “Brasilia Time”, not selected | Select a timezone, open; on option, “Brasilia Time”, not selected | same | no |

## What the tree says after Enter, Arrow Down, Arrow Down

| Side | Focus | Active option | List |
| --- | --- | --- | --- |
| shadcn | option, “Banana”, not selected | option, “Banana”, not selected | listbox, without a name |
| RemixCN before | combobox, “Fruit”, expanded, value “Select a fruit” | option, “Banana”, not selected | listbox, “Fruit” |
| RemixCN after | combobox, “Fruit”, expanded, value “Select a fruit” | option, “Banana”, not selected | listbox, “Fruit” |

## After the pointer leaves the list

The mouse opens the list, moves onto Banana and out of the list. Each cell shows the highlighted option after the key.

| Key | shadcn | Before | After |
| --- | --- | --- | --- |
| nothing | none, open, value Select a fruit | Banana, open, value Select a fruit | none, open, value Select a fruit |
| ArrowDown | Select a fruit, open, value Select a fruit | Blueberry, open, value Select a fruit | Select a fruit, open, value Select a fruit |
| ArrowUp | Pineapple, open, value Select a fruit | Apple, open, value Select a fruit | Pineapple, open, value Select a fruit |
| g | Grapes, open, value Select a fruit | Grapes, open, value Select a fruit | Grapes, open, value Select a fruit |
| Enter | none, open, value Select a fruit | none, closed, value Banana | none, closed, value Select a fruit |
