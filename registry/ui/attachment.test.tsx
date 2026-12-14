import { renderToString } from 'remix/component/server'
import * as assert from 'remix/assert'
import { describe, it } from 'remix/test'

import { attributes, tags, text } from '../../test/html.ts'
import {
  attachment,
  attachmentOrientations,
  attachmentSizes,
  attachmentStates,
  safeAttachmentUrl,
} from './attachment.tsx'

describe('attachment', () => {
  it('gives each element you render its part and data-slot', async () => {
    let html = await renderToString(
      <div mix={attachment.group()}>
        <div mix={attachment()}>
          <div mix={attachment.media()}>
            <svg />
          </div>
          <div mix={attachment.content()}>
            <span mix={attachment.title()}>sales-dashboard.pdf</span>
            <span mix={attachment.description()}>PDF · 2.4 MB</span>
          </div>
          <div mix={attachment.actions()}>
            <button aria-label="Remove sales-dashboard.pdf" mix={attachment.action()}>
              <svg />
            </button>
          </div>
          <button aria-label="Open sales-dashboard.pdf" mix={attachment.trigger()} />
        </div>
      </div>,
    )

    assert.deepEqual(
      tags(html)
        .map((tag) => `${tag.name}:${tag.attributes.get('data-slot') ?? ''}`)
        .filter((tag) => !tag.endsWith(':')),
      [
        'div:attachment-group',
        'div:attachment',
        'div:attachment-media',
        'div:attachment-content',
        'span:attachment-title',
        'span:attachment-description',
        'div:attachment-actions',
        'button:attachment-action',
        'button:attachment-trigger',
      ],
    )
    assert.equal(text(html), 'sales-dashboard.pdfPDF · 2.4 MB')
  })

  it('writes done, default and horizontal unless told otherwise, and each state, size and orientation', async () => {
    let root = attributes(await renderToString(<div mix={attachment()} />), 'div')
    assert.equal(root.get('data-state'), 'done')
    assert.equal(root.get('data-size'), 'default')
    assert.equal(root.get('data-orientation'), 'horizontal')

    for (let state of attachmentStates) {
      for (let size of attachmentSizes) {
        for (let orientation of attachmentOrientations) {
          let html = await renderToString(<div mix={attachment({ state, size, orientation })} />)
          let root = attributes(html, 'div')

          assert.equal(root.get('data-state'), state)
          assert.equal(root.get('data-size'), size)
          assert.equal(root.get('data-orientation'), orientation)
        }
      }
    }
  })

  it('writes icon media unless told otherwise', async () => {
    assert.equal(attributes(await renderToString(<div mix={attachment.media()} />), 'div').get('data-variant'), 'icon')
    assert.equal(
      attributes(await renderToString(<div mix={attachment.media({ variant: 'image' })} />), 'div').get('data-variant'),
      'image',
    )
  })

  it('makes an action a ghost icon button that never submits a form, with the label you give', async () => {
    let action = attributes(
      await renderToString(<button aria-label="Remove workspace.png" mix={attachment.action()} />),
      'slot:attachment-action',
    )

    assert.equal(action.get('type'), 'button')
    assert.equal(action.get('data-variant'), 'ghost')
    assert.equal(action.get('data-size'), 'icon-xs')
    assert.equal(action.get('aria-label'), 'Remove workspace.png')

    let outline = attributes(
      await renderToString(
        <button aria-label="Retry" mix={attachment.action({ variant: 'outline', size: 'icon-sm' })} />,
      ),
      'button',
    )
    assert.equal(outline.get('data-variant'), 'outline')
    assert.equal(outline.get('data-size'), 'icon-sm')
    assert.equal(outline.get('data-slot'), 'attachment-action')
  })

  it('makes a button trigger that never submits a form, and a link trigger that keeps its href and gets no type', async () => {
    let html = await renderToString(
      <>
        <button aria-label="Preview research-summary.pdf" mix={attachment.trigger()} />
        <a href="/files/contract.pdf" aria-label="Open contract.pdf" mix={attachment.trigger()} />
      </>,
    )

    let trigger = attributes(html, 'button')
    assert.equal(trigger.get('type'), 'button')
    assert.equal(trigger.get('data-slot'), 'attachment-trigger')
    assert.equal(trigger.get('aria-label'), 'Preview research-summary.pdf')
    let link = attributes(html, 'a')
    assert.equal(link.get('data-slot'), 'attachment-trigger')
    assert.equal(link.get('href'), '/files/contract.pdf')
    assert.equal(link.has('type'), false)
  })

  it('escapes file names and metadata, so untrusted text never becomes markup', async () => {
    let html = await renderToString(
      <div mix={attachment()}>
        <div mix={attachment.content()}>
          <span mix={attachment.title()}>{'"><img src=x onerror=alert(1)>.png'}</span>
          <span mix={attachment.description()}>{'<script>alert(1)</script>'}</span>
        </div>
      </div>,
    )

    assert.equal(tags(html, 'img').length, 0)
    assert.equal(tags(html, 'script').length, 0)
    assert.equal(text(html), '"><img src=x onerror=alert(1)>.png<script>alert(1)</script>')
  })
})

describe('attachment.image()', () => {
  it('leaves the image with its source and alt text in the server HTML, with no status yet, so it loads without JavaScript', async () => {
    let html = await renderToString(
      <div mix={attachment.media({ variant: 'image' })}>
        <img src="/files/workspace.png" alt="A desk with two monitors" loading="lazy" mix={attachment.image()} />
      </div>,
    )
    let image = attributes(html, 'img')

    assert.equal(image.get('data-slot'), 'attachment-image')
    assert.equal(image.get('src'), '/files/workspace.png')
    assert.equal(image.get('alt'), 'A desk with two monitors')
    assert.equal(image.get('loading'), 'lazy')
    assert.equal(image.has('hidden'), false)
    assert.equal(image.has('data-image-status'), false)
  })

  it('writes no object URL on the server for a local file, which only the browser can preview', async () => {
    let file = new Blob(['not an image'], { type: 'image/png' })
    let image = attributes(await renderToString(<img alt="screenshot.png" mix={attachment.image({ file })} />), 'img')

    assert.equal(image.has('src'), false)
  })
})

describe('safeAttachmentUrl', () => {
  it('keeps web, blob and relative URLs', () => {
    for (let url of [
      'https://files.example.test/report.pdf',
      'http://localhost:4427/files/a.png',
      'blob:http://localhost:4427/0b7c4b4e-6c8a-4d1e-9f53-2c2f0f0c1a11',
      '/files/report.pdf',
      'files/report.pdf',
      '?download=1',
      '#preview',
    ]) {
      assert.equal(safeAttachmentUrl(url), url)
    }
  })

  it('drops URLs that could run script or show other content, in any case and with any whitespace', () => {
    for (let url of [
      'javascript:alert(1)',
      ' JaVaScRiPt:alert(1)',
      'java\tscript:alert(1)',
      'data:text/html,<script>alert(1)</script>',
      'vbscript:msgbox(1)',
      'file:///etc/passwd',
      '',
      undefined,
      null,
    ]) {
      assert.equal(safeAttachmentUrl(url), undefined, String(url))
    }
  })
})
