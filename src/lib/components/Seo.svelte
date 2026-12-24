<script lang="ts">
  import { page } from '$app/state'
  import { baseUrl, siteName } from '../site'

  let { title, description, image, published }: { title?: string; description?: string; image?: string; published?: string } = $props()
  const url = $derived(baseUrl + (page.url.pathname === '/' ? '' : page.url.pathname))
  const imageUrl = $derived(new URL(image ?? '/og.png', baseUrl).href)
</script>

<svelte:head>
  <title>{title ? `${title} | ${siteName}` : siteName}</title>
  <link rel="canonical" href={url} />
  <link rel="alternate" type="application/rss+xml" title={siteName} href="/rss" />
  {#if description}
    <meta name="description" content={description} />
    <meta property="og:description" content={description} />
  {/if}
  <meta property="og:title" content={title ?? 'renan martins'} />
  <meta property="og:site_name" content={siteName} />
  <meta property="og:url" content={url} />
  <meta property="og:type" content={published ? 'article' : 'website'} />
  <meta property="og:image" content={imageUrl} />
  <meta name="twitter:card" content="summary_large_image" />
  {#if published}<meta property="article:published_time" content={published} />{/if}
</svelte:head>
