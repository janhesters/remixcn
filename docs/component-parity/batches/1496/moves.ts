// The key presses, clicks and taps combobox.ts runs on each site. Each move
// starts on the named example of the Combobox page, closed, without focus and
// with the value it loaded with.
// A step is a key, or one of these:
//
// @input, @toggle, @trigger, @chip, @remove   focuses that part from script
// click:<part>, tap:<part>                    presses the middle of that part
// type:<text>                                 types it
// hover:<option>, leave                       moves the mouse onto it, or out of the list
// choose:<option>                             presses that option, as the move's first press did
// outside                                     presses an empty corner of the example's preview
export interface Move {
  readonly group: string
  readonly example: string
  readonly steps: readonly string[]
  readonly touch?: boolean
}

const moves = (group: string, example: string, lines: string, touch = false): Move[] =>
  lines
    .split('\n')
    .map((line) => line.trim())
    .filter(Boolean)
    .map((line) => ({ group, example, steps: line.split(', '), touch }))

export const allMoves: readonly Move[] = [
  ...moves(
    "Home and End in Popup's search",
    'popup',
    `@trigger, Enter
     @trigger, Enter, End
     @trigger, Enter, End, Home
     @trigger, Enter, ArrowDown, ArrowDown, Home
     @trigger, Enter, End, ArrowDown
     @trigger, Enter, End, Enter
     @trigger, Enter, type:an, End
     @trigger, Enter, type:an, End, Home
     @trigger, Enter, type:an, Shift+Home
     @trigger, Enter, type:an, Control+Home
     @trigger, Enter, type:zz, End
     @trigger, Enter, End, Escape
     @trigger, Enter, End, Tab`,
  ),
  ...moves(
    'A press outside Popup',
    'popup',
    `click:trigger, outside
     @trigger, Enter, outside
     @trigger, Enter, type:an, outside`,
  ),
  ...moves(
    'A press outside the input',
    'lead',
    `click:input, outside
     @input, ArrowDown, outside
     @input, type:re, outside`,
  ),
  ...moves(
    'A tap on Popup',
    'popup',
    `tap:trigger
     tap:trigger, tap:trigger
     tap:trigger, choose:Brazil
     tap:trigger, outside
     tap:trigger, Escape
     tap:trigger, ArrowDown
     tap:trigger, End
     tap:trigger, Enter
     tap:trigger, type:an
     tap:trigger, Tab`,
    true,
  ),
  ...moves(
    'Keys in the input',
    'lead',
    `@input, ArrowDown
     @input, ArrowUp
     @input, Alt+ArrowDown
     @input, ArrowDown, End
     @input, ArrowDown, ArrowDown, Home
     @input, type:re, Home
     @input, type:re, Home, End
     @input, ArrowDown, ArrowDown, Enter
     @input, ArrowDown, Escape
     @input, ArrowDown, Tab`,
  ),
  ...moves(
    'The chevron with a key',
    'lead',
    `@toggle, Space
     @toggle, Enter
     @toggle, ArrowDown
     @toggle, ArrowUp
     @toggle, Space, Escape
     @toggle, Space, Space
     @toggle, Space, ArrowDown
     @toggle, Space, ArrowDown, Enter`,
  ),
  ...moves(
    'The chevron with the mouse',
    'lead',
    `click:toggle
     click:toggle, click:toggle
     click:toggle, choose:Remix
     click:toggle, ArrowDown
     click:toggle, Escape
     click:toggle, outside`,
  ),
  ...moves(
    'The chevron with a tap',
    'lead',
    `tap:toggle
     tap:toggle, tap:toggle
     tap:toggle, choose:Remix
     tap:toggle, outside
     tap:toggle, ArrowDown
     tap:input
     tap:input, choose:Remix
     tap:input, outside`,
    true,
  ),
  ...moves(
    'The chevron of a chosen value',
    'groups',
    `tap:toggle, choose:(GMT-6) Chicago, tap:toggle
     tap:toggle, choose:(GMT-6) Chicago, tap:toggle, ArrowDown`,
    true,
  ),
  ...moves(
    'The mouse in the list',
    'lead',
    `click:input, hover:Remix
     click:input, hover:Remix, leave
     click:input, hover:Remix, leave, ArrowDown
     click:input, hover:Remix, leave, Enter`,
  ),
  ...moves(
    'The mouse in the list',
    'popup',
    `click:trigger, hover:Brazil, leave
     click:trigger, hover:Brazil, leave, ArrowDown`,
  ),
  ...moves(
    'The clear button',
    'clear-button',
    `click:clear
     @clear, Enter
     @clear, ArrowDown`,
  ),
  ...moves(
    'The clear button',
    'clear-button',
    `tap:clear
     tap:clear, tap:toggle, choose:Remix`,
    true,
  ),
  ...moves(
    'A chip and its remove button',
    'multiple',
    `click:remove
     @remove, ArrowDown
     @remove, ArrowUp
     @remove, ArrowRight
     @remove, ArrowLeft
     @remove, Enter
     @remove, Space
     @remove, Backspace
     @remove, Delete
     @remove, x
     @chip, ArrowRight
     @chip, ArrowDown
     @chip, Backspace
     @chip, Enter
     @input, Backspace
     @input, ArrowLeft
     click:input, choose:Remix`,
  ),
  ...moves('A chip and its remove button', 'multiple', `tap:remove`, true),
]
