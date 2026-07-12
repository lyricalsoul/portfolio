import crypto from 'crypto'
import type { AuthStrategy, CollectionConfig } from 'payload'

export const SESSION_COOKIE = 'oidc_session'

export function hashSessionToken(token: string) {
  return crypto.createHash('sha256').update(token).digest('hex')
}

const oidcSessionStrategy: AuthStrategy = {
  name: 'oidc-session',
  authenticate: async ({ payload, headers }) => {
    const cookieHeader = headers.get('cookie') || ''
    const match = cookieHeader.match(new RegExp(`${SESSION_COOKIE}=([^;]+)`))
    if (!match) return { user: null }

    const tokenHash = hashSessionToken(match[1])
    const result = await payload.find({
      collection: 'users',
      where: {
        and: [
          { sessionTokenHash: { equals: tokenHash } },
          { sessionExpiresAt: { greater_than: new Date().toISOString() } },
        ],
      },
      limit: 1,
    })

    const user = result.docs[0]
    if (!user) return { user: null }

    return { user: { ...user, collection: 'users', _strategy: 'oidc-session' } }
  },
}

export const Users: CollectionConfig = {
  slug: 'users',
  admin: {
    useAsTitle: 'email',
  },
  auth: {
    disableLocalStrategy: true,
    strategies: [oidcSessionStrategy],
  },
  access: {
    read: ({ req }) => Boolean(req.user),
  },
  fields: [
    { name: 'email', type: 'email', required: true, unique: true },
    { name: 'name', type: 'text' },
    { name: 'oidcSub', type: 'text', required: true, unique: true, index: true },
    { name: 'sessionTokenHash', type: 'text', index: true },
    { name: 'sessionExpiresAt', type: 'date' },
  ],
}
