export async function register() {
  if (process.env.NEXT_RUNTIME !== 'nodejs') return

  // ponytail: Payload's migration CLI hits a Node/ESM top-level-await bug via
  // tsx when loading @payloadcms/richtext-lexical, so we can't generate real
  // migrations here. Push the schema directly on boot instead - fine for a
  // single-instance personal blog. Upgrade to real `payload migrate` once the
  // CLI issue is fixed upstream or this needs to run as more than one instance.
  const { getPayload } = await import('payload')
  const { pushDevSchema } = await import('@payloadcms/drizzle')
  const config = (await import('./app/payload.config')).default

  const payload = await getPayload({ config })
  await pushDevSchema(payload.db as Parameters<typeof pushDevSchema>[0])
}
