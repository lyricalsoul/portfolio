<script lang="ts">
  import Arrow from '../../../lib/components/Arrow.svelte'
  import Seo from '../../../lib/components/Seo.svelte'
  import Sheet from '../../../lib/components/Sheet.svelte'
  import { outside } from '../../../lib/site'

  let { data } = $props()
</script>

<Seo title={data.page.title} description={data.page.summary} image={data.page.image} />

<Sheet title={data.page.title} sub={data.page.summary} icon={data.icon} links={data.links}>
  <article class="prose">{@html data.page.html}</article>
  {#if data.next}
    <a class="next" href={data.next.href} {...outside(data.next.href)}>
      {#if data.next.icon}<img src={data.next.icon} alt="" width="52" height="52" />{/if}
      <span>next project<span class="doto">{data.next.title}</span></span>
      <Arrow />
    </a>
  {/if}
</Sheet>

<style>
  .next { display: flex; align-items: center; gap: 20px; width: fit-content; max-width: 640px; margin: 64px 0 0 400px; }
  .next .doto { display: block; font-size: 27px; line-height: 1.3; }
  @media (max-width: 1000px) { .next { gap: 12px; margin: 44px 0 0; } .next .doto { font-size: 24px; } }
</style>
