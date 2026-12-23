# Combobox's keys, clicks and taps

Captured 2026-12-23T18:47:49.708Z in Chromium 156.0.8078.4, headless, by [`combobox.ts`](../../../batches/1496/combobox.ts). shadcn is deployment `dpl_3LvEYYSF1JjP7io1C2mJJeS51ta2`, before is `ee05e9d85` and after is `c75f8a2b9`. [`moves.json`](moves.json) has every reading.

Each row starts on a closed combobox without focus, with the value the page loaded with. `@` focuses a part from script, a step after `choose:` presses that option, `type:` types, and the rest are keys. “On” names the highlighted option.

## Home and End in Popup's search

| Example | Steps | shadcn | Before | After | Result |
| --- | --- | --- | --- | --- | --- |
| popup | @trigger, Enter | open; on Select country; value Select country; focus in the search | as after | open; on Select country; value Select country; focus in the search | same |
| popup | @trigger, Enter, End | open; on United States; value Select country; focus in the search | open; on Select country; value Select country; focus in the search | open; on United States; value Select country; focus in the search | same |
| popup | @trigger, Enter, End, Home | open; on Select country; value Select country; focus in the search | as after | open; on Select country; value Select country; focus in the search | same |
| popup | @trigger, Enter, ArrowDown, ArrowDown, Home | open; on Select country; value Select country; focus in the search | open; on Australia; value Select country; focus in the search | open; on Select country; value Select country; focus in the search | same |
| popup | @trigger, Enter, End, ArrowDown | open; on nothing; value Select country; focus in the search | open; on Argentina; value Select country; focus in the search | open; on nothing; value Select country; focus in the search | same |
| popup | @trigger, Enter, End, Enter | closed; value United States; focus in the trigger | closed; value Select country; focus in the trigger | closed; value United States; focus in the trigger | same |
| popup | @trigger, Enter, type:an, End | open; on New Zealand; value Select country; focus in the search, caret at 2 of “an” | open; on nothing; value Select country; focus in the search, caret at 2 of “an” | open; on New Zealand; value Select country; focus in the search, caret at 2 of “an” | same |
| popup | @trigger, Enter, type:an, End, Home | open; on Canada; value Select country; focus in the search, caret at 0 of “an” | open; on nothing; value Select country; focus in the search, caret at 0 of “an” | open; on Canada; value Select country; focus in the search, caret at 2 of “an” | differs |
| popup | @trigger, Enter, type:an, Shift+Home | open; on Canada; value Select country; focus in the search, caret at 2 of “an” | as after | open; on nothing; value Select country; focus in the search, “an” selected in “an” | differs |
| popup | @trigger, Enter, type:an, Control+Home | open; on Canada; value Select country; focus in the search, caret at 2 of “an” | as after | open; on nothing; value Select country; focus in the search, caret at 0 of “an” | differs |
| popup | @trigger, Enter, type:zz, End | open; on nothing; value Select country; focus in the search, caret at 2 of “zz” | as after | open; on nothing; value Select country; focus in the search, caret at 2 of “zz” | same |
| popup | @trigger, Enter, End, Escape | closed; value Select country; focus in the trigger | as after | closed; value Select country; focus in the trigger | same |
| popup | @trigger, Enter, End, Tab | closed; value Select country; focus in a control after it | as after | closed; value Select country; focus in a control after it | same |

## A press outside Popup

| Example | Steps | shadcn | Before | After | Result |
| --- | --- | --- | --- | --- | --- |
| popup | click:trigger, outside | closed; value Select country; focus in the trigger | closed; value Select country; focus in the page | closed; value Select country; focus in the trigger | same |
| popup | @trigger, Enter, outside | closed; value Select country; focus in the trigger | closed; value Select country; focus in the page | closed; value Select country; focus in the trigger | same |
| popup | @trigger, Enter, type:an, outside | closed; value Select country; focus in the trigger | closed; value Select country; focus in the page | closed; value Select country; focus in the trigger | same |

## A press outside the input

| Example | Steps | shadcn | Before | After | Result |
| --- | --- | --- | --- | --- | --- |
| lead | click:input, outside | closed; value none; focus in the page | as after | closed; value none; focus in the page | same |
| lead | @input, ArrowDown, outside | closed; value none; focus in the page | as after | closed; value none; focus in the page | same |
| lead | @input, type:re, outside | closed; value none; focus in the page | as after | closed; value none; focus in the page | same |

## A tap on Popup

| Example | Steps | shadcn | Before | After | Result |
| --- | --- | --- | --- | --- | --- |
| popup | tap:trigger | open; on Select country; value Select country; focus in the popup | open; on Select country; value Select country; focus in the search | open; on Select country; value Select country; focus in the popup | same |
| popup | tap:trigger, tap:trigger | closed; value Select country; focus in the trigger | as after | closed; value Select country; focus in the trigger | same |
| popup | tap:trigger, choose:Brazil | closed; value Brazil; focus in the trigger | as after | closed; value Brazil; focus in the trigger | same |
| popup | tap:trigger, outside | closed; value Select country; focus in the trigger | as after | closed; value Select country; focus in the trigger | same |
| popup | tap:trigger, Escape | closed; value Select country; focus in the trigger | as after | closed; value Select country; focus in the trigger | same |
| popup | tap:trigger, ArrowDown | open; on Select country; value Select country; focus in the popup | as after | open; on Argentina; value Select country; focus in the search | differs |
| popup | tap:trigger, End | open; on Select country; value Select country; focus in the popup | open; on Select country; value Select country; focus in the search | open; on United States; value Select country; focus in the search | differs |
| popup | tap:trigger, Enter | open; on Select country; value Select country; focus in the popup | closed; value Select country; focus in the trigger | open; on Select country; value Select country; focus in the popup | same |
| popup | tap:trigger, type:an | open; on Select country; value Select country; focus in the popup | as after | open; on nothing; value Select country; focus in the search, caret at 2 of “an” | differs |
| popup | tap:trigger, Tab | open; on Select country; value Select country; focus in the search | closed; value Select country; focus in a control after it | open; on Select country; value Select country; focus in the search | same |

## Keys in the input

| Example | Steps | shadcn | Before | After | Result |
| --- | --- | --- | --- | --- | --- |
| lead | @input, ArrowDown | open; on Next.js; value none; focus in the input | as after | open; on Next.js; value none; focus in the input | same |
| lead | @input, ArrowUp | open; on Astro; value none; focus in the input | as after | open; on Astro; value none; focus in the input | same |
| lead | @input, Alt+ArrowDown | open; on Next.js; value none; focus in the input | open; on nothing; value none; focus in the input | open; on Next.js; value none; focus in the input | same |
| lead | @input, ArrowDown, End | open; on Next.js; value none; focus in the input | as after | open; on Next.js; value none; focus in the input | same |
| lead | @input, ArrowDown, ArrowDown, Home | open; on SvelteKit; value none; focus in the input | as after | open; on SvelteKit; value none; focus in the input | same |
| lead | @input, type:re, Home | open; on nothing; value re; focus in the input, caret at 0 of “re” | as after | open; on nothing; value re; focus in the input, caret at 0 of “re” | same |
| lead | @input, type:re, Home, End | open; on nothing; value re; focus in the input, caret at 2 of “re” | as after | open; on nothing; value re; focus in the input, caret at 2 of “re” | same |
| lead | @input, ArrowDown, ArrowDown, Enter | closed; value SvelteKit; focus in the input, caret at 9 of “SvelteKit” | as after | closed; value SvelteKit; focus in the input, caret at 9 of “SvelteKit” | same |
| lead | @input, ArrowDown, Escape | closed; value none; focus in the input | as after | closed; value none; focus in the input | same |
| lead | @input, ArrowDown, Tab | closed; value none; focus in the chevron | as after | closed; value none; focus in a control after it | differs |

## The chevron with a key

| Example | Steps | shadcn | Before | After | Result |
| --- | --- | --- | --- | --- | --- |
| lead | @toggle, Space | open; on nothing; value none; focus in the chevron | open; on nothing; value none; focus in the input | open; on nothing; value none; focus in the chevron | same |
| lead | @toggle, Enter | open; on nothing; value none; focus in the chevron | open; on nothing; value none; focus in the input | open; on nothing; value none; focus in the chevron | same |
| lead | @toggle, ArrowDown | open; on nothing; value none; focus in the input | closed; value none; focus in the chevron | open; on nothing; value none; focus in the input | same |
| lead | @toggle, ArrowUp | open; on nothing; value none; focus in the input | closed; value none; focus in the chevron | open; on nothing; value none; focus in the input | same |
| lead | @toggle, Space, Escape | closed; value none; focus in the chevron | closed; value none; focus in the input | closed; value none; focus in the chevron | same |
| lead | @toggle, Space, Space | open; on nothing; value none; focus in the chevron | open; on nothing; value  ; focus in the input, caret at 1 of “ ” | closed; value none; focus in the chevron | differs |
| lead | @toggle, Space, ArrowDown | open; on nothing; value none; focus in the input | open; on Next.js; value none; focus in the input | open; on nothing; value none; focus in the input | same |
| lead | @toggle, Space, ArrowDown, Enter | closed; value none; focus in the input | closed; value Next.js; focus in the input, caret at 7 of “Next.js” | closed; value none; focus in the input | same |

## The chevron with the mouse

| Example | Steps | shadcn | Before | After | Result |
| --- | --- | --- | --- | --- | --- |
| lead | click:toggle | open; on nothing; value none; focus in the input | as after | open; on nothing; value none; focus in the input | same |
| lead | click:toggle, click:toggle | closed; value none; focus in the input | as after | closed; value none; focus in the input | same |
| lead | click:toggle, choose:Remix | closed; value Remix; focus in the input, caret at 5 of “Remix” | as after | closed; value Remix; focus in the input, caret at 5 of “Remix” | same |
| lead | click:toggle, ArrowDown | open; on Next.js; value none; focus in the input | as after | open; on Next.js; value none; focus in the input | same |
| lead | click:toggle, Escape | closed; value none; focus in the input | as after | closed; value none; focus in the input | same |
| lead | click:toggle, outside | closed; value none; focus in the page | as after | closed; value none; focus in the page | same |

## The chevron with a tap

| Example | Steps | shadcn | Before | After | Result |
| --- | --- | --- | --- | --- | --- |
| lead | tap:toggle | open; on nothing; value none; focus in the chevron | open; on nothing; value none; focus in the input | open; on nothing; value none; focus in the chevron | same |
| lead | tap:toggle, tap:toggle | closed; value none; focus in the chevron | closed; value none; focus in the input | closed; value none; focus in the chevron | same |
| lead | tap:toggle, choose:Remix | closed; value Remix; focus in the chevron | closed; value Remix; focus in the input, caret at 5 of “Remix” | closed; value Remix; focus in the chevron | same |
| lead | tap:toggle, outside | closed; value none; focus in the page | closed; value none; focus in the input | closed; value none; focus in the page | same |
| lead | tap:toggle, ArrowDown | open; on nothing; value none; focus in the input | open; on Next.js; value none; focus in the input | open; on nothing; value none; focus in the input | same |
| lead | tap:input | open; on nothing; value none; focus in the input | as after | open; on nothing; value none; focus in the input | same |
| lead | tap:input, choose:Remix | closed; value Remix; focus in the input, caret at 5 of “Remix” | as after | closed; value Remix; focus in the input, caret at 5 of “Remix” | same |
| lead | tap:input, outside | closed; value none; focus in the page | closed; value none; focus in the input | closed; value none; focus in the page | same |

## The chevron of a chosen value

| Example | Steps | shadcn | Before | After | Result |
| --- | --- | --- | --- | --- | --- |
| groups | tap:toggle, choose:(GMT-6) Chicago, tap:toggle | open; on (GMT-6) Chicago; value (GMT-6) Chicago; focus in the chevron | open; on (GMT-6) Chicago; value (GMT-6) Chicago; focus in the input, caret at 15 of “(GMT-6) Chicago” | open; on (GMT-6) Chicago; value (GMT-6) Chicago; focus in the chevron | same |
| groups | tap:toggle, choose:(GMT-6) Chicago, tap:toggle, ArrowDown | open; on (GMT-6) Chicago; value (GMT-6) Chicago; focus in the input, caret at 15 of “(GMT-6) Chicago” | open; on (GMT-5) Toronto; value (GMT-6) Chicago; focus in the input, caret at 15 of “(GMT-6) Chicago” | open; on (GMT-6) Chicago; value (GMT-6) Chicago; focus in the input, caret at 15 of “(GMT-6) Chicago” | same |

## The mouse in the list

| Example | Steps | shadcn | Before | After | Result |
| --- | --- | --- | --- | --- | --- |
| lead | click:input, hover:Remix | open; on Remix; value none; focus in the input | as after | open; on Remix; value none; focus in the input | same |
| lead | click:input, hover:Remix, leave | open; on nothing; value none; focus in the input | open; on Astro; value none; focus in the input | open; on nothing; value none; focus in the input | same |
| lead | click:input, hover:Remix, leave, ArrowDown | open; on Next.js; value none; focus in the input | open; on nothing; value none; focus in the input | open; on Next.js; value none; focus in the input | same |
| lead | click:input, hover:Remix, leave, Enter | closed; value none; focus in the input | closed; value Astro; focus in the input, caret at 5 of “Astro” | closed; value none; focus in the input | same |
| popup | click:trigger, hover:Brazil, leave | open; on nothing; value Select country; focus in the search | open; on Canada; value Select country; focus in the search | open; on nothing; value Select country; focus in the search | same |
| popup | click:trigger, hover:Brazil, leave, ArrowDown | open; on Select country; value Select country; focus in the search | open; on China; value Select country; focus in the search | open; on Select country; value Select country; focus in the search | same |

## The clear button

| Example | Steps | shadcn | Before | After | Result |
| --- | --- | --- | --- | --- | --- |
| clear-button | click:clear | closed; value none; focus in the input | as after | closed; value none; focus in the input | same |
| clear-button | @clear, Enter | closed; value none; focus in the input | as after | closed; value none; focus in the input | same |
| clear-button | @clear, ArrowDown | closed; value Next.js; focus in the clear | as after | closed; value Next.js; focus in the clear | same |
| clear-button | tap:clear | closed; value none; focus in the input | as after | closed; value none; focus in the input | same |
| clear-button | tap:clear, tap:toggle, choose:Remix | closed; value Remix; focus in the page | closed; value Remix; focus in the input, caret at 5 of “Remix” | closed; value Remix; focus in the clear | differs |

## A chip and its remove button

| Example | Steps | shadcn | Before | After | Result |
| --- | --- | --- | --- | --- | --- |
| multiple | click:remove | closed; chips none; focus in the input | as after | closed; chips none; focus in the input | same |
| multiple | @remove, ArrowDown | open; on Next.js; chips Next.js; focus in the input | closed; chips Next.js; focus in the remove | open; on Next.js; chips Next.js; focus in the input | same |
| multiple | @remove, ArrowUp | open; on Next.js; chips Next.js; focus in the input | closed; chips Next.js; focus in the remove | open; on Next.js; chips Next.js; focus in the input | same |
| multiple | @remove, ArrowRight | closed; chips Next.js; focus in the input | closed; chips Next.js; focus in the remove | closed; chips Next.js; focus in the input | same |
| multiple | @remove, ArrowLeft | closed; chips Next.js; focus in the input | closed; chips Next.js; focus in the remove | closed; chips Next.js; focus in the input | same |
| multiple | @remove, Enter | closed; chips none; focus in the input | as after | closed; chips none; focus in the input | same |
| multiple | @remove, Space | closed; chips none; focus in the input | as after | closed; chips none; focus in the input | same |
| multiple | @remove, Backspace | closed; chips none; focus in the input | closed; chips Next.js; focus in the remove | closed; chips none; focus in the input | same |
| multiple | @remove, Delete | closed; chips none; focus in the input | closed; chips Next.js; focus in the remove | closed; chips none; focus in the input | same |
| multiple | @remove, x | open; on Next.js; chips Next.js; focus in the input, caret at 1 of “x” | closed; chips Next.js; focus in the remove | open; on Next.js; chips Next.js; focus in the input, caret at 1 of “x” | same |
| multiple | @chip, ArrowRight | closed; chips Next.js; focus in the input | as after | closed; chips Next.js; focus in the input | same |
| multiple | @chip, ArrowDown | open; on Next.js; chips Next.js; focus in the input | as after | open; on Next.js; chips Next.js; focus in the input | same |
| multiple | @chip, Backspace | closed; chips none; focus in the input | as after | closed; chips none; focus in the input | same |
| multiple | @chip, Enter | closed; chips Next.js; focus in the input | as after | closed; chips Next.js; focus in the input | same |
| multiple | @input, Backspace | closed; chips none; focus in the input | as after | closed; chips none; focus in the input | same |
| multiple | @input, ArrowLeft | closed; chips Next.js; focus in the chip | as after | closed; chips Next.js; focus in the chip | same |
| multiple | click:input, choose:Remix | open; on Remix; chips Next.js, Remix; focus in the input | as after | open; on Remix; chips Next.js, Remix; focus in the input | same |
| multiple | tap:remove | closed; chips none; focus in the input | as after | closed; chips none; focus in the input | same |
