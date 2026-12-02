// RemixCN Sidebar 06: https://janhesters.github.io/remixcn/
// Copyright (c) 2026 Jan Hesters. MIT License.
// Adapted from shadcn/ui (MIT, Copyright (c) 2023 shadcn).
// License texts: https://github.com/janhesters/remixcn/blob/main/THIRD_PARTY_NOTICES.md
import { css, on } from 'remix/component'
import type { Handle } from 'remix/component'

import { visuallyHidden } from '#remixcn/lib/styles.ts'
import { Button } from '#remixcn/ui/button.tsx'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '#remixcn/ui/card.tsx'
import { SidebarInput } from '#remixcn/ui/sidebar.tsx'

const styles = {
  // A small card sets its padding to 4 steps and its title in small text; its parts keep closer together.
  card: css({ gap: 'calc(var(--spacing) * 2)', boxShadow: 'none' }),
  fields: css({ display: 'grid', gap: 'calc(var(--spacing) * 2.5)' }),
  label: css(visuallyHidden),
  submit: css({
    width: '100%',
    backgroundColor: 'var(--sidebar-primary)',
    color: 'var(--sidebar-primary-foreground)',
    boxShadow: 'none',
  }),
  status: css({ margin: 0, fontSize: 'var(--text-xs)', lineHeight: 'var(--text-xs--line-height)' }),
}

/**
 * A newsletter sign-up in the sidebar's footer. It only thanks the reader:
 * send the address to your own route with the form's `action`, and drop the
 * listener that keeps it on the page. Until that listener runs, its button
 * stays disabled, so the demo sends nothing before the script loads or
 * without it.
 */
export function SidebarOptInForm(handle: Handle) {
  let thanks = ''
  let listening = false
  handle.queueTask(() => {
    listening = true
    void handle.update()
  })

  return () => (
    <Card size="sm" mix={styles.card}>
      <CardHeader>
        <CardTitle>Subscribe to our newsletter</CardTitle>
        <CardDescription>Opt in to receive updates and news about the sidebar.</CardDescription>
      </CardHeader>
      <CardContent>
        <form
          method="post"
          mix={on('submit', (event) => {
            event.preventDefault()
            let email = new FormData(event.currentTarget).get('email')
            thanks = `Thanks! We'd send the news to ${String(email)}.`
            void handle.update()
          })}
        >
          <div mix={styles.fields}>
            <label for="newsletter-email" mix={styles.label}>
              Email
            </label>
            <SidebarInput id="newsletter-email" type="email" name="email" required placeholder="Email" />
            <Button type="submit" disabled={!listening} mix={styles.submit}>
              Subscribe
            </Button>
            <p role="status" mix={styles.status}>
              {thanks}
            </p>
          </div>
        </form>
      </CardContent>
    </Card>
  )
}
