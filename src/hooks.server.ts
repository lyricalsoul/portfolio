import type { Handle } from '@sveltejs/kit/hooks'
import { site } from './lib/server/site'

export const handle: Handle = ({ event, resolve }) => {
  const to = site().redirects.get(event.url.pathname.replace(/(.)\/$/, '$1'))
  if (!to) return resolve(event)
  // links out are temporary: the project may get its own page later
  return to.startsWith('/')
    ? new Response(null, { status: 308, headers: { location: to + event.url.search } })
    : new Response(null, { status: 307, headers: { location: to } })
}
