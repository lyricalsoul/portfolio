<script lang="ts">
  import Seo from '../../../lib/components/Seo.svelte'
  import Sheet from '../../../lib/components/Sheet.svelte'
  import { baseUrl, formatDate } from '../../../lib/site'

  let { data } = $props()
  const post = $derived(data.post)
  const jsonLd = $derived(JSON.stringify({
    '@context': 'https://schema.org',
    '@type': 'BlogPosting',
    headline: post.title,
    datePublished: post.date,
    description: post.summary,
    image: new URL(post.image ?? '/og.png', baseUrl).href,
    url: baseUrl + post.path,
    author: { '@type': 'Person', name: 'Renan Martins' },
  }).replace(/</g, '\\u003c'))
</script>

<Seo title={post.title} description={post.summary} image={post.image} published={post.date} />
<svelte:head>{@html `<script type="application/ld+json">${jsonLd}</` + 'script>'}</svelte:head>

<Sheet title={post.title} sub={formatDate(post.date!)}>
  <article class="prose post">{@html post.html}</article>
</Sheet>
