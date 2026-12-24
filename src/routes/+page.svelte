<script lang="ts">
  import Arrow from '../lib/components/Arrow.svelte'
  import Lines from '../lib/components/Lines.svelte'
  import NowPlaying from '../lib/components/NowPlaying.svelte'
  import PostItem from '../lib/components/PostItem.svelte'
  import ProjectRow from '../lib/components/ProjectRow.svelte'
  import Seo from '../lib/components/Seo.svelte'
  import { home, phoneFan, PHONE_ROW, phoneRail, phoneTangle, ROW } from '../lib/staff'

  let { data } = $props()
  let words = $state(0)
  const rows = $derived(data.projects.length)
  // long titles or a narrow window push the projects, and the lines leading to them, further down
  const top = $derived(Math.max(742, 226 + words + 40))
  const height = $derived(top + rows * ROW + 100)
</script>

<Seo description="welcome to my space on the internet" />

<div class="sheet" style:--height="{height}px" style:--top="{top}px">
  <Lines class="wide drawing" paths={home(top, rows)} viewBox="0 0 1280 {height}" {height} />
  <!-- a dot, as a round line end, so it stays round when the drawing stretches -->
  <Lines class="wide drawing note" paths={['M352 244h.01']} viewBox="0 0 1280 {height}" {height} />
  <div class="music">
    <Lines class="phone drawing" paths={phoneTangle} width="390" height="400" />
    <NowPlaying initial={data.track} />
  </div>
  <div class="words" bind:clientHeight={words}>
    <Lines class="phone rail" paths={phoneRail} viewBox="0 0 40 100" />
    <p>
      i'm {data.age}, brazilian, and i live in maine, where i study computer science and music at bowdoin college. i like idm,
      macos internals, telecommunications, weird operating systems and being in nature.
    </p>
    <section aria-label="posts">
      {#each data.posts as post (post.path)}<PostItem {post} />{/each}
      <a class="more" href="/blog">see more posts <Arrow /></a>
    </section>
  </div>
  <section class="projects" aria-label="projects">
    <Lines class="phone fan" paths={phoneFan(rows)} height={rows * PHONE_ROW + 44} />
    {#each data.projects as project (project.href)}<ProjectRow {project} />{/each}
    <a class="more" href="/projects">see more projects <Arrow /></a>
  </section>
</div>

<style>
  .sheet { position: relative; height: var(--height); }
  .sheet :global(.drawing) { top: 0; }
  .sheet :global(.wide.drawing) { width: 100%; }
  .sheet :global(.note path) { stroke-width: 60px; stroke-linecap: round; }
  .words { position: absolute; left: 67.7%; right: 32px; top: 226px; display: flex; flex-direction: column; gap: 30px; }
  .words p { margin: 0; font-size: 18px; line-height: 1.5; }
  .projects { position: absolute; left: 40.7%; right: 0; top: var(--top); }
  .projects .more { margin-top: 12px; }
  @media (max-width: 1000px) {
    .sheet { height: auto; padding-top: 58px; }
    .music { position: relative; height: 452px; }
    .words { position: relative; left: 0; right: 0; top: 0; gap: 24px; padding: 8px 20px 34px 58px; }
    .words :global(.rail) { top: -52px; width: 40px; height: calc(100% + 52px); }
    .projects { position: relative; left: 0; top: 0; padding-top: 41px; }
    .projects :global(.fan) { top: 0; width: 100%; }
    .projects .more { margin: 10px 20px 20px 58px; }
  }
</style>
