import type { CollectionConfig } from 'payload'
import { BlocksFeature, CodeBlock, lexicalEditor } from '@payloadcms/richtext-lexical'

export const Posts: CollectionConfig = {
  slug: 'posts',
  admin: {
    useAsTitle: 'title',
  },
  access: {
    read: ({ req }) => {
      if (req.user) return true
      return { _status: { equals: 'published' } }
    },
  },
  versions: {
    drafts: true,
  },
  fields: [
    { name: 'title', type: 'text', required: true },
    { name: 'slug', type: 'text', required: true, unique: true },
    { name: 'summary', type: 'text' },
    { name: 'image', type: 'upload', relationTo: 'media' },
    {
      name: 'content',
      type: 'richText',
      editor: lexicalEditor({
        features: ({ defaultFeatures }) => [
          ...defaultFeatures,
          BlocksFeature({ blocks: [CodeBlock()] }),
        ],
      }),
    },
    { name: 'publishedAt', type: 'date', required: true, defaultValue: () => new Date().toISOString() },
    { name: 'hideFromHome', type: 'checkbox', defaultValue: false },
  ],
}
