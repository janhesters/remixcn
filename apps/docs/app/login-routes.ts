// The code the Login category's Your routes guide shows: the files that
// connect a Login block to /login in an app that `remix new` set up, with the
// default aliases. test/cli.test.ts installs Login 01 and Login 05 in a fresh
// Remix 3 app, writes these files where they name, typechecks them, and posts
// to the action: a refused post, a wrong password, a sign-in whose session
// the next request reads, a sign-in posted from another site, and a sign-in
// link.
import type { GuideSnippet } from './content/rtl.tsx'

export const loginRoutes = {
  routes: {
    file: 'app/routes.ts',
    code: `import { form, get, route } from 'remix/routes'

export const routes = route({
  // The routes remix new wrote, such as assets and home, stay as they are.
  login: form('/login'),
})`,
  },
  signIn: {
    file: 'app/actions/login/sign-in.ts',
    code: `// One made-up account and links kept in memory, so the example runs.
// Check your own accounts and send real email here instead.
const account = { id: 'user-1', email: 'ada@example.com', password: 'a long secret' }

export let sentLinks: string[] = []

/** The ID of the account the email address and password belong to, or null. */
export async function signIn(email: string, password: string) {
  return email.toLowerCase() === account.email && password === account.password ? account.id : null
}

/** Sends a one-time sign-in link, for Login 05. */
export async function sendSignInLink(email: string) {
  sentLinks.push(email)
}

export function isEmail(value: string) {
  return /^[^\\s@]+@[^\\s@]+\\.[^\\s@]+$/.test(value)
}`,
  },
  session: {
    file: 'app/session.ts',
    code: `import { createCookie } from 'remix/cookie'
import { createCookieSessionStorage } from 'remix/session-storage/cookie'

let secret = process.env.SESSION_SECRET
if (!secret) throw new Error('Set SESSION_SECRET to a long random value: it signs the session cookie.')

export let sessionCookie = createCookie('__session', {
  secrets: [secret],
  httpOnly: true,
  sameSite: 'lax',
  maxAge: 60 * 60 * 24 * 7,
})

export let sessionStorage = createCookieSessionStorage()`,
  },
  controller: {
    file: 'app/actions/login/controller.tsx',
    code: `import type { Handle } from 'remix/component'
import { createController } from 'remix/router'

import { Page as LoginForm } from '../../ui/public/components/blocks/login-01/page.tsx'
import { routes } from '../../routes.ts'
import { Document } from '../document.tsx'
import { isEmail, signIn } from './sign-in.ts'

function LoginPage(handle: Handle<{ error?: string }>) {
  return () => (
    <Document title="Login">
      {handle.props.error ? <p role="alert">{handle.props.error}</p> : null}
      <LoginForm action={routes.login.action.href()} forgotPasswordHref="/forgot-password" signUpHref="/signup" />
    </Document>
  )
}

export default createController(routes.login, {
  actions: {
    index(context) {
      return context.render(<LoginPage />)
    },
    async action(context) {
      let form = await context.request.formData()
      let email = String(form.get('email') ?? '').trim()
      let password = String(form.get('password') ?? '')

      // The browser checks the fields first, but a post can skip it, so check them again.
      if (!isEmail(email) || password === '') {
        return context.render(<LoginPage error="Enter your email address and your password." />, { status: 400 })
      }
      let userId = await signIn(email, password)
      if (!userId) {
        return context.render(<LoginPage error="That email address and password don't match an account." />, {
          status: 401,
        })
      }

      // A new session ID on sign-in, so an ID set before it can't ride along.
      context.session.regenerateId(true)
      context.session.set('userId', userId)
      // The session middleware sends the cookie with this 303, and the browser goes on with GET.
      return new Response(null, { status: 303, headers: { Location: routes.home.href() } })
    },
  },
})`,
  },
  emailOnly: {
    file: 'app/actions/login/controller.tsx',
    code: `import type { Handle } from 'remix/component'
import { createController } from 'remix/router'

import { Page as LoginForm } from '../../ui/public/components/blocks/login-05/page.tsx'
import { routes } from '../../routes.ts'
import { Document } from '../document.tsx'
import { isEmail, sendSignInLink } from './sign-in.ts'

function LoginPage(handle: Handle<{ error?: string; notice?: string }>) {
  return () => (
    <Document title="Login">
      {handle.props.error ? <p role="alert">{handle.props.error}</p> : null}
      {handle.props.notice ? <p role="status">{handle.props.notice}</p> : null}
      <LoginForm action={routes.login.action.href()} signUpHref="/signup" termsHref="/terms" privacyHref="/privacy" />
    </Document>
  )
}

export default createController(routes.login, {
  actions: {
    index(context) {
      let sent = context.url.searchParams.has('sent')
      return context.render(<LoginPage notice={sent ? 'Check your email for a sign-in link.' : undefined} />)
    },
    async action(context) {
      let form = await context.request.formData()
      let email = String(form.get('email') ?? '').trim()

      // The browser checks the address first, but a post can skip it, so check it again.
      if (!isEmail(email)) {
        return context.render(<LoginPage error="Enter your email address." />, { status: 400 })
      }

      await sendSignInLink(email)
      return new Response(null, { status: 303, headers: { Location: \`\${routes.login.index.href()}?sent\` } })
    },
  },
})`,
  },
  router: {
    file: 'app/router.ts',
    code: `import { createRouter, type RouterContext } from 'remix/router'
import { cop } from 'remix/middleware/cop'
import { render } from 'remix/middleware/render'
import { session } from 'remix/middleware/session'
import { staticFiles } from 'remix/middleware/static'

import controller from './actions/controller.tsx'
import loginController from './actions/login/controller.tsx'
import { assets } from './assets.ts'
import { routes } from './routes.ts'
import { sessionCookie, sessionStorage } from './session.ts'

export const router = createRouter({
  middleware: [
    staticFiles('./public', { index: false }),
    cop(),
    session(sessionCookie, sessionStorage),
    render({ assets }),
  ],
})

export type AppContext = RouterContext<typeof router>

declare module 'remix' {
  interface RouterTypes {
    context: AppContext
  }
}

router.map(routes, controller)
router.map(routes.login, loginController)`,
  },
} satisfies Record<string, GuideSnippet>
