<script lang="ts">
  import type { ProjectItem } from '../server/lists'
  import { outside } from '../site'
  import Arrow from './Arrow.svelte'

  let { project }: { project: ProjectItem } = $props()
  const { title, summary, href, icon } = $derived(project)
</script>

<a class="row" {href} {...outside(href)}>
  {#if icon}<img src={icon} alt="" width="52" height="52" />{:else}<span class="blank"></span>{/if}
  <span class="doto">{title}</span>
  <span class="about">{summary}</span>
  <Arrow />
</a>

<style>
  .row { display: grid; grid-template-columns: 52px 172px minmax(0, 1fr) 18px; align-items: center; gap: 20px; height: 104px; box-sizing: border-box; padding-right: 32px; }
  .doto { font-size: 27px; line-height: 1.2; }
  .about { font-size: 16px; line-height: 1.4; display: -webkit-box; -webkit-box-orient: vertical; -webkit-line-clamp: 3; line-clamp: 3; overflow: hidden; }
  .blank { width: 44px; height: 44px; margin: 4px; border-radius: 23%; background: color-mix(in srgb, var(--ink) 18%, var(--bg)); }
  @media (max-width: 1000px) {
    .row { height: 132px; grid-template-columns: 44px minmax(0, 1fr) 18px; grid-template-rows: 44px auto; align-content: center; gap: 8px 14px; padding: 0 20px 0 58px; }
    img { width: 44px; height: 44px; }
    .blank { width: 38px; height: 38px; margin: 3px; }
    .doto { font-size: 24px; line-height: 1; }
    .about { grid-column: 1 / -1; grid-row: 2; font-size: 15px; }
    .row :global(svg) { grid-column: 3; grid-row: 1; }
  }
</style>
