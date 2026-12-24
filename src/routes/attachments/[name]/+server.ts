import { readdirSync, readFileSync } from 'node:fs'
import { extname, join } from 'node:path'
import type { RequestHandler } from './$types'
import { error } from '@sveltejs/kit'

const dir = 'content/attachments'
const types: Record<string, string> = {
  '.png': 'image/png', '.jpg': 'image/jpeg', '.jpeg': 'image/jpeg', '.gif': 'image/gif', '.webp': 'image/webp',
  '.avif': 'image/avif', '.svg': 'image/svg+xml', '.pdf': 'application/pdf', '.mp4': 'video/mp4', '.mov': 'video/quicktime', '.mp3': 'audio/mpeg',
}

export const prerender = true
export const entries = () => readdirSync(dir).filter((f) => !f.startsWith('.')).map((name) => ({ name }))
export const GET: RequestHandler = ({ params }) => {
  // matched against the listing, so a crafted name can't leave the folder
  const file = readdirSync(dir).find((f) => f.normalize() === params.name.normalize())
  if (!file) error(404, 'Not found')
  return new Response(readFileSync(join(dir, file)), { headers: { 'content-type': types[extname(file).toLowerCase()] ?? 'application/octet-stream' } })
}
