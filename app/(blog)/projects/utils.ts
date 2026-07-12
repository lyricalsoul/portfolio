import { getPayload } from 'payload'
import config from '@payload-config'

export type Project = {
  id: string
  title: string
  slug: string
  summary?: string
  url: string
  github?: string
  image?: { url?: string } | string | null
  content?: unknown
  featured?: boolean | null
  hidden?: boolean | null
}

export async function getProjects(): Promise<Project[]> {
  const payload = await getPayload({ config })
  const result = await payload.find({
    collection: 'projects',
    sort: '-createdAt',
    limit: 0,
  })
  return result.docs as unknown as Project[]
}

export async function getProjectBySlug(slug: string): Promise<Project | null> {
  const payload = await getPayload({ config })
  const result = await payload.find({
    collection: 'projects',
    where: { slug: { equals: slug } },
    limit: 1,
  })
  return (result.docs[0] as unknown as Project) ?? null
}
