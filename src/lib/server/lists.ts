import { basename } from 'node:path'
import type { Page } from './content'

// icons/<project>.png and <project>-64.png, named after the note; rendered from the .icon files beside them
const icons = Object.fromEntries(
  Object.entries(import.meta.glob<string>('/icons/*.png', { eager: true, query: '?url', import: 'default' })).map(([path, url]) => [basename(path, '.png'), url]),
)

/** The 64px version, for drawing the icon as dots. */
export const dotIcon = (p: Page): string | undefined => icons[basename(p.path) + '-64']

export type ProjectItem = { title: string; summary?: string; href: string; icon?: string }

export const toPostItem = ({ path, title, date }: Page) => ({ path, title, date })
export const toProjectItem = (p: Page): ProjectItem => ({ title: p.title, summary: p.summary, href: p.hasBody ? p.path : p.url!, icon: icons[basename(p.path)] })
