import type { PageServerLoad } from './$types'
import { error } from '@sveltejs/kit'
import { dotIcon, toProjectItem } from '../../../lib/server/lists'
import { site } from '../../../lib/server/site'

const find = (path: string) => site().pages.find((p) => p.path === `/projects/${path}` && p.hasBody)

export const prerender = true
export const entries = () => site().pages.filter((p) => p.kind !== 'post' && p.hasBody).map((p) => ({ path: p.path.slice('/projects/'.length) }))
export const load: PageServerLoad = ({ params }) => {
  const page = find(params.path) ?? error(404, 'Not found')
  if (page.kind === 'subpage') {
    const parent = find(params.path.split('/')[0])
    return { page, links: [...(parent ? [{ label: `back to ${parent.title.toLowerCase()}`, href: parent.path }] : []), ...page.links] }
  }
  const { projects } = site()
  const next = projects[(projects.findIndex((p) => p.path === page.path) + 1) % projects.length]
  return {
    page,
    icon: dotIcon(page),
    links: [...page.links, ...page.sections.map(({ id, text }) => ({ label: text, href: `#${id}` }))],
    next: next && next.path !== page.path ? toProjectItem(next) : undefined,
  }
}
