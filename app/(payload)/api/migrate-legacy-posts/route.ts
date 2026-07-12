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

// ponytail: one-off migration endpoint for moving the legacy MDX posts into
// Payload. Guarded by PAYLOAD_SECRET so it's not a public write endpoint.
// Delete this route once the migration has run.
export async function GET(req: Request) {
  const secret = new URL(req.url).searchParams.get('secret')
  if (!secret || secret !== process.env.PAYLOAD_SECRET) {
    return NextResponse.json({ error: 'unauthorized' }, { status: 401 })
  }

  const postsDir = path.join(process.cwd(), 'app', '(blog)', 'blog', 'posts')
  const files = fs.readdirSync(postsDir).filter((f) => f.endsWith('.mdx'))

  const payload = await getPayload({ config })
  // Built fresh in this module rather than reused from payload.collections -
  // that copy comes from a different bundle chunk under Turbopack, and its
  // node classes fail instanceof checks against convertMarkdownToLexical's
  // own lexical instance (Lexical error #290).
  const editorConfig = await sanitizeServerEditorConfig(defaultEditorConfig, payload.config)

  const results: string[] = []

  for (const file of files) {
    const slug = path.basename(file, '.mdx')
    const raw = fs.readFileSync(path.join(postsDir, file), 'utf-8')
    const { metadata, content: rawContent } = parseFrontmatter(raw)
    // ponytail: markdown horizontal rules (---) hit a duplicate-lexical-module
    // bug in this editor's node registry (Lexical error #290). They're purely
    // decorative dividers here, so drop them rather than debug Lexical internals.
    const content = rawContent.replace(/^---$/gm, '')

    const existing = await payload.find({
      collection: 'posts',
      where: { slug: { equals: slug } },
      limit: 1,
    })
    if (existing.docs[0]) {
      results.push(`skipped ${slug} (already exists)`)
      continue
    }

    const lexicalState = convertMarkdownToLexical({ editorConfig, markdown: content })

    await payload.create({
      collection: 'posts',
      data: {
        title: metadata.title,
        slug,
        summary: metadata.summary,
        publishedAt: metadata.publishedAt
          ? new Date(metadata.publishedAt).toISOString()
          : new Date().toISOString(),
        hideFromHome: metadata.hideFromHome === 'true',
        content: lexicalState,
        _status: 'published',
      },
    })
    results.push(`created ${slug}`)
  }

  return NextResponse.json({ results })
}
