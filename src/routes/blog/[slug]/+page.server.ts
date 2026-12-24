import type { PageServerLoad } from './$types'
import { error } from '@sveltejs/kit'
import { site } from '../../../lib/server/site'

export const prerender = true
export const entries = () => site().pages.filter((p) => p.kind === 'post').map((p) => ({ slug: p.path.slice('/blog/'.length) }))
export const load: PageServerLoad = ({ params }) => {
  const post = site().pages.find((p) => p.path === `/blog/${params.slug}`)
  return { post: post ?? error(404, 'Not found') }
}
