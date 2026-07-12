import * as client from 'openid-client'
import { cookies } from 'next/headers'
import { NextResponse } from 'next/server'
import { getOIDCConfig, getRedirectUri } from '../../../../lib/oidc'

export async function GET() {
  const config = await getOIDCConfig()

  const codeVerifier = client.randomPKCECodeVerifier()
  const codeChallenge = await client.calculatePKCECodeChallenge(codeVerifier)
  const state = client.randomState()
  const nonce = client.randomNonce()

  const authUrl = client.buildAuthorizationUrl(config, {
    redirect_uri: getRedirectUri(),
    scope: 'openid profile email',
    code_challenge: codeChallenge,
    code_challenge_method: 'S256',
    state,
    nonce,
  })

  const jar = await cookies()
  const cookieOpts = {
    httpOnly: true,
    secure: process.env.NODE_ENV === 'production',
    sameSite: 'lax' as const,
    maxAge: 60 * 10,
    path: '/',
  }
  jar.set('oidc_verifier', codeVerifier, cookieOpts)
  jar.set('oidc_state', state, cookieOpts)
  jar.set('oidc_nonce', nonce, cookieOpts)

  return NextResponse.redirect(authUrl)
}
