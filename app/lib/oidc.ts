import * as client from 'openid-client'

let configPromise: Promise<client.Configuration> | undefined

export function getOIDCConfig() {
  if (!configPromise) {
    configPromise = client.discovery(
      new URL(process.env.OIDC_ISSUER!),
      process.env.OIDC_CLIENT_ID!,
      process.env.OIDC_CLIENT_SECRET!,
    )
  }
  return configPromise
}

export function getRedirectUri() {
  return `${process.env.OIDC_APP_URL}/api/oidc/callback`
}

export function getAppUrl() {
  return process.env.OIDC_APP_URL!
}
