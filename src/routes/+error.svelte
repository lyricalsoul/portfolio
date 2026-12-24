<script lang="ts">
  import { page } from '$app/state'
  import Sheet from '../lib/components/Sheet.svelte'

  const missing = $derived(page.status === 404)
</script>

<svelte:head><title>{missing ? 'not found' : 'error'} | renan's blog</title></svelte:head>

<Sheet
  title={missing ? "this page doesn't exist" : 'something broke'}
  sub={missing ? 'maybe i went crazy, maybe this page never existed.' : 'try again later or send me an e-mail.'}
  links={[{ label: 'go home', href: '/' }]}
>
  {''}
</Sheet>
