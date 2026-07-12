import crypto from 'crypto'
import * as client from 'openid-client'
import { cookies } from 'next/headers'
import { NextResponse } from 'next/server'
import { getPayload } from 'payload'
import config from '@payload-config'
import { getAppUrl, getOIDCConfig } from '../../../../lib/oidc'
import { hashSessionToken, SESSION_COOKIE } from '../../../../collections/Users'

export async function GET(req: Request) {
  const jar = await cookies()
  const codeVerifier = jar.get('oidc_verifier')?.value
  const expectedState = jar.get('oidc_state')?.value
  const expectedNonce = jar.get('oidc_nonce')?.value
  jar.delete('oidc_verifier')
  jar.delete('oidc_state')
  jar.delete('oidc_nonce')

  if (!codeVerifier || !expectedState || !expectedNonce) {
    return NextResponse.redirect(new URL('/admin/login', getAppUrl()))
  }

  const callbackUrl = new URL('/api/oidc/callback', getAppUrl())
  callbackUrl.search = new URL(req.url).search

  const oidcConfig = await getOIDCConfig()
  const tokens = await client.authorizationCodeGrant(oidcConfig, callbackUrl, {
    pkceCodeVerifier: codeVerifier,
    expectedState,
    expectedNonce,
    idTokenExpected: true,
  })

  const claims = tokens.claims()
  if (!claims?.sub || !claims.email) {
    return NextResponse.redirect(new URL('/admin/login', getAppUrl()))
  }

  const payload = await getPayload({ config })

  const existing = await payload.find({
    collection: 'users',
    where: { oidcSub: { equals: claims.sub } },
    limit: 1,
  })

  const sessionToken = crypto.randomBytes(32).toString('hex')
  const sessionTokenHash = hashSessionToken(sessionToken)
  const sessionExpiresAt = new Date(Date.now() + 1000 * 60 * 60 * 24 * 7).toISOString()

  const data = {
    email: String(claims.email),
    name: typeof claims.name === 'string' ? claims.name : undefined,
    oidcSub: claims.sub,
    sessionTokenHash,
    sessionExpiresAt,
  }

  if (existing.docs[0]) {
    await payload.update({ collection: 'users', id: existing.docs[0].id, data })
  } else {
    await payload.create({ collection: 'users', data })
  }

  jar.set(SESSION_COOKIE, sessionToken, {
    httpOnly: true,
    secure: process.env.NODE_ENV === 'production',
    sameSite: 'lax',
    maxAge: 60 * 60 * 24 * 7,
    path: '/',
  })

  return NextResponse.redirect(new URL('/admin', getAppUrl()))
}
