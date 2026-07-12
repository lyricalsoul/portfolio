import fs from 'fs'
import path from 'path'
import { NextResponse } from 'next/server'
import { getPayload } from 'payload'
import {
  convertMarkdownToLexical,
  defaultEditorConfig,
  sanitizeServerEditorConfig,
} from '@payloadcms/richtext-lexical'
import config from '@payload-config'

function parseFrontmatter(fileContent: string) {
  const match = /---\s*([\s\S]*?)\s*---/.exec(fileContent)
  const block = match![1]
  const content = fileContent.replace(/---\s*([\s\S]*?)\s*---/, '').trim()
  const metadata: Record<string, string> = {}
  block
    .trim()
    .split('\n')
    .forEach((line) => {
      const [key, ...valueArr] = line.split(': ')
      metadata[key.trim()] = valueArr.join(': ').trim().replace(/^['"](.*)['"]$/, '$1')
    })
  return { metadata, content }
}

// ponytail: one-off migration endpoint for moving the legacy MDX projects
// into Payload. Guarded by PAYLOAD_SECRET so it's not a public write
// endpoint. Delete this route once the migration has run.
export async function GET(req: Request) {
  const secret = new URL(req.url).searchParams.get('secret')
  if (!secret || secret !== process.env.PAYLOAD_SECRET) {
    return NextResponse.json({ error: 'unauthorized' }, { status: 401 })
  }

  const postsDir = path.join(process.cwd(), 'app', '(blog)', 'projects', 'posts')
  const files = fs.readdirSync(postsDir).filter((f) => f.endsWith('.mdx'))

  const payload = await getPayload({ config })
  const editorConfig = await sanitizeServerEditorConfig(defaultEditorConfig, payload.config)

  const results: string[] = []

  for (const file of files) {
    const slug = path.basename(file, '.mdx')
    const raw = fs.readFileSync(path.join(postsDir, file), 'utf-8')
    const { metadata, content: rawContent } = parseFrontmatter(raw)

    const existing = await payload.find({
      collection: 'projects',
      where: { slug: { equals: slug } },
      limit: 1,
    })
    if (existing.docs[0]) {
      results.push(`skipped ${slug} (already exists)`)
      continue
    }

    // ponytail: custom MDX JSX (<Image>, <Table>) isn't plain markdown and
    // convertMarkdownToLexical can't parse it - strip those blocks and drop
    // horizontal rules (same Lexical error #290 as the posts migration).
    const content = rawContent
      .replace(/<Image[\s\S]*?\/>/g, '')
      .replace(/<Table[\s\S]*?\/>/g, '')
      .replace(/^---$/gm, '')
      .trim()

    const lexicalState = content
      ? convertMarkdownToLexical({ editorConfig, markdown: content })
      : undefined

    await payload.create({
      collection: 'projects',
      data: {
        title: metadata.title,
        slug,
        summary: metadata.summary,
        url: metadata.url,
        github: metadata.github,
        featured: metadata.featured === 'true',
        hidden: metadata.hidden === 'true',
        content: lexicalState,
      },
    })
    results.push(`created ${slug}`)
  }

  return NextResponse.json({ results })
}
