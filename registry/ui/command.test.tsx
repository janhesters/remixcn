import { css } from 'remix/component'
import { renderToString } from 'remix/component/server'
import * as assert from 'remix/assert'
import { describe, it } from 'remix/test'

import { visuallyHidden } from '#remixcn/lib/styles.ts'
import { attributes, tags, text } from '../../test/html.ts'
import { command, defaultCommandFilter } from './command.tsx'
import { dialog } from './dialog.tsx'

describe('defaultCommandFilter', () => {
  it('keeps every item for an empty search', () => {
    assert.equal(defaultCommandFilter('Calendar', ''), 1)
  })

  it('keeps the names of several words for a search of spaces, as cmdk does', () => {
    assert.equal(defaultCommandFilter('Search emoji', ' '), 1)
    assert.equal(defaultCommandFilter('Search emoji', '   '), 1)
    assert.equal(defaultCommandFilter('Profile', ' ', ['your account']), 1)
    assert.equal(defaultCommandFilter('Calendar', ' '), 0)
    assert.equal(defaultCommandFilter(' Calendar ', ' ', ['date', 'day']), 0)
  })

  it('ignores spaces around a word', () => {
    assert.equal(defaultCommandFilter('Calendar', ' cal '), defaultCommandFilter('Calendar', 'cal'))
  })

  it('ranks an exact match over a prefix, a word start, a part of a word and scattered letters', () => {
    let exact = defaultCommandFilter('Calendar', 'calendar')
    let prefix = defaultCommandFilter('Calendar', 'cal')
    let wordStart = defaultCommandFilter('Search emoji', 'emo')
    let inside = defaultCommandFilter('Calculator', 'cul')
    let scattered = defaultCommandFilter('Settings', 'sttgs')

    assert.equal(exact, 1)
    assert.ok(
      exact > prefix && prefix > wordStart && wordStart > inside && inside > scattered,
      [exact, prefix, wordStart, inside, scattered].join(' > '),
    )
    assert.ok(scattered > 0)
  })

  it('hides an item none of the letters match in order', () => {
    assert.equal(defaultCommandFilter('Billing', 'xyz'), 0)
    assert.equal(defaultCommandFilter('Billing', 'gnillib'), 0)
    assert.equal(defaultCommandFilter('', 'billing'), 0)
  })

  it('ignores case, accents and repeated spaces', () => {
    assert.equal(defaultCommandFilter('Café  Crème', 'cafe creme'), 1)
    assert.equal(defaultCommandFilter('ÉTÉ', 'été'), 1)
  })

  it('treats a dash, a slash or a dot as the start of a word', () => {
    assert.equal(defaultCommandFilter('invoice-archive', 'arch'), defaultCommandFilter('Search emoji', 'emo'))
    assert.equal(defaultCommandFilter('reports/2026', '2026'), defaultCommandFilter('Search emoji', 'emo'))
  })

  it('finds every word of the search in any order', () => {
    let reordered = defaultCommandFilter('New invoice draft', 'draft new')
    assert.ok(reordered > defaultCommandFilter('New invoice draft', 'ndt'), 'words beat scattered letters')
    assert.equal(defaultCommandFilter('New invoice draft', 'draft old'), 0)
  })

  it('ranks tighter scattered letters higher', () => {
    assert.ok(defaultCommandFilter('Settings', 'set') > defaultCommandFilter('Session timeout', 'set'))
    assert.ok(defaultCommandFilter('Calendar', 'cln') > defaultCommandFilter('Cancel the plan', 'cln'))
  })

  it('matches keywords a little lower than the value', () => {
    let keyword = defaultCommandFilter('Profile', 'account', ['account', 'user'])
    let value = defaultCommandFilter('Account', 'account')

    assert.ok(keyword > 0 && keyword < value, `${keyword} < ${value}`)
    assert.ok(keyword > defaultCommandFilter('Account settings', 'account'), 'an exact keyword beats a prefix')
    assert.equal(defaultCommandFilter('Profile', 'account', ['user']), 0)
  })
})

function Palette() {
  return () => (
    <command.Context>
      <div mix={command.root()}>
        <input placeholder="Type a command or search…" mix={command.input()} />
        <div mix={command.list()}>
          <p mix={command.empty()}>No results found.</p>
          <div mix={command.group({ heading: 'Suggestions' })}>
            <div mix={command.item()}>Calendar</div>
            <div mix={command.item({ disabled: true })}>Search emoji</div>
          </div>
          <div mix={command.separator()} />
          <div mix={command.group({ heading: 'Settings' })}>
            <div mix={command.item({ value: 'profile', keywords: ['account'] })}>
              <span>Profile</span>
              <span mix={command.shortcut()}>⌘P</span>
            </div>
          </div>
        </div>
      </div>
    </command.Context>
  )
}

describe('command on the server', () => {
  it('renders a disabled combobox input that names and controls its listbox', async () => {
    let html = await renderToString(<Palette />)
    let input = attributes(html, 'input')
    let list = attributes(html, 'slot:command-list')

    assert.equal(input.get('role'), 'combobox')
    assert.equal(input.get('type'), 'text')
    assert.equal(input.get('aria-autocomplete'), 'list')
    assert.equal(input.get('aria-expanded'), 'true')
    assert.equal(input.get('autocomplete'), 'off')
    assert.equal(input.get('spellcheck'), 'false')
    assert.equal(input.get('aria-label'), 'Command menu')
    assert.ok(input.has('disabled'), 'typing does nothing until the browser runs the command, so the input says so')
    assert.equal(input.get('aria-controls'), list.get('id'))
    assert.ok(list.get('id'))
    assert.equal(list.get('role'), 'listbox')
    assert.equal(list.get('aria-label'), 'Suggestions')
    assert.equal(input.has('aria-activedescendant'), false, 'nothing is highlighted before the browser runs it')
  })

  it('renders every item as an option, none of them highlighted, and hides the empty state', async () => {
    let html = await renderToString(<Palette />)
    let options = tags(html).filter((tag) => tag.attributes.get('role') === 'option')

    assert.equal(options.length, 3)
    for (let option of options) {
      assert.equal(option.attributes.get('aria-selected'), 'false')
      assert.equal(option.attributes.has('hidden'), false)
      assert.equal(option.attributes.has('data-selected'), false)
      assert.ok(option.attributes.get('id'))
    }
    assert.equal(new Set(options.map((option) => option.attributes.get('id'))).size, 3)
    assert.deepEqual(
      options.map((option) => option.attributes.get('data-value')),
      [undefined, undefined, 'profile'],
      'an item reads its value from its text once it runs, unless you give one',
    )
    assert.equal(options[1]!.attributes.get('aria-disabled'), 'true')
    assert.ok(options[1]!.attributes.has('data-disabled'))
    assert.equal(options[0]!.attributes.has('aria-disabled'), false)
    let empty = attributes(html, 'slot:command-empty')
    assert.ok(empty.has('hidden'), 'the empty state waits for a search without results')
    assert.equal(empty.get('aria-hidden'), 'true')
  })

  it('names each group by its heading and keeps shortcuts as text', async () => {
    let html = await renderToString(<Palette />)
    let groups = tags(html).filter((tag) => tag.attributes.get('role') === 'group')

    assert.deepEqual(
      groups.map((group) => [group.attributes.get('aria-label'), group.attributes.get('data-heading')]),
      [
        ['Suggestions', 'Suggestions'],
        ['Settings', 'Settings'],
      ],
    )
    assert.ok(text(html).includes('⌘P'), html)
    assert.equal(attributes(html, 'slot:command-shortcut').get('aria-hidden'), undefined)
  })

  it('draws the separator for the eye only', async () => {
    let html = await renderToString(<Palette />)
    let separator = attributes(html, 'slot:command-separator')

    assert.equal(separator.get('aria-hidden'), 'true')
    assert.equal(separator.has('hidden'), false)
  })

  it('takes the name you give it, and names of your own win', async () => {
    let labelled = await renderToString(
      <command.Context label="Search invoices">
        <input mix={command.input()} />
        <div aria-label="Invoices" mix={command.list()} />
      </command.Context>,
    )
    let own = await renderToString(
      <command.Context label="Search invoices">
        <input aria-label="Find an invoice" mix={command.input()} />
        <div mix={command.list()} />
      </command.Context>,
    )

    assert.equal(attributes(labelled, 'input').get('aria-label'), 'Search invoices')
    assert.equal(attributes(labelled, 'slot:command-list').get('aria-label'), 'Invoices')
    assert.equal(attributes(own, 'input').get('aria-label'), 'Find an invoice')
  })

  it('renders the search a controlled input starts with', async () => {
    let html = await renderToString(
      <command.Context>
        <input value="cal" mix={command.input()} />
        <div mix={command.list()}>
          <div mix={command.item()}>Calendar</div>
        </div>
      </command.Context>,
    )

    assert.equal(attributes(html, 'input').get('value'), 'cal')
  })

  it('gives each command its own ids', async () => {
    let html = await renderToString(
      <div>
        <Palette />
        <Palette />
      </div>,
    )
    let ids = tags(html)
      .map((tag) => tag.attributes.get('id'))
      .filter((id) => id !== undefined)

    assert.equal(new Set(ids).size, ids.length, ids.join(' '))
    let [first, second] = tags(html, 'input')
    assert.notEqual(first!.attributes.get('aria-controls'), second!.attributes.get('aria-controls'))
  })
})

describe('command.dialog() on the server', () => {
  it('renders a closed native dialog that its hidden title names, and the input takes that name', async () => {
    let html = await renderToString(
      <dialog.Context>
        <dialog mix={command.dialog()}>
          <div mix={[dialog.header(), css(visuallyHidden)]}>
            <h2 mix={dialog.title()}>Command Palette</h2>
            <p mix={dialog.description()}>Search for a command to run...</p>
          </div>
          <command.Context>
            <input mix={command.input()} />
            <div mix={command.list()}>
              <div mix={command.item()}>Calendar</div>
            </div>
          </command.Context>
        </dialog>
      </dialog.Context>,
    )
    let surface = attributes(html, 'dialog')
    let title = attributes(html, 'h2')
    let description = attributes(html, 'p')
    let input = attributes(html, 'input')

    assert.equal(surface.has('open'), false)
    assert.ok(surface.has('data-command-dialog'))
    assert.equal(surface.get('aria-labelledby'), title.get('id'))
    assert.equal(surface.get('aria-describedby'), description.get('id'))
    assert.equal(input.get('aria-labelledby'), title.get('id'), 'the input takes the dialog title')
    assert.equal(input.has('aria-label'), false)
  })

  it('lets a name you give the command win over the title', async () => {
    let html = await renderToString(
      <dialog.Context>
        <dialog mix={command.dialog()}>
          <h2 mix={dialog.title()}>Jump to</h2>
          <command.Context label="Search pages">
            <input mix={command.input()} />
            <div mix={command.list()} />
          </command.Context>
        </dialog>
      </dialog.Context>,
    )

    assert.equal(attributes(html, 'input').get('aria-label'), 'Search pages')
    assert.equal(attributes(html, 'input').has('aria-labelledby'), false)
  })
})
