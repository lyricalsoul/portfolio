<script lang="ts">
  import type { Track } from '../server/lastfm'
  import Dots from './Dots.svelte'

  let { initial }: { initial: Track | null } = $props()
  let latest = $state<Track>()
  const track = $derived(latest ?? initial)

  async function refresh() {
    if (document.hidden) return
    try {
      latest = (await (await fetch('/api/playing')).json()) ?? latest
    } catch {} // offline: keep showing the last track
  }
  $effect(() => {
    // ask often while there is nothing to show, then settle down
    const timer = setInterval(refresh, track ? 10_000 : 2_000)
    return () => clearInterval(timer)
  })
</script>

<div class="cover"><Dots src={track?.cover} alt={track?.cover ? `album cover: ${track.album || track.title}` : ''} /></div>
{#if track}
  <p class="now">{track.nowPlaying ? 'listening to' : 'last played'}<br /><span class="doto">{track.title}</span><br />{track.artist.toLowerCase()}</p>
{/if}

<style>
  .cover { position: absolute; left: 15%; top: 306px; width: 320px; background: var(--bg); }
  .now { position: absolute; left: 46%; top: 506px; width: 230px; margin: 0; font-size: 16px; line-height: 1.45; }
  .now span { display: -webkit-box; -webkit-box-orient: vertical; -webkit-line-clamp: 3; line-clamp: 3; overflow: hidden; font-size: 23px; line-height: 1.3; }
  .now br { display: none; }
  .now span { margin: 2px 0; }
  @media (max-width: 1000px) {
    .cover { left: 70px; top: 114px; width: 192px; }
    .now { left: 58px; top: 352px; right: 20px; width: auto; }
    .now span { -webkit-line-clamp: 1; line-clamp: 1; }
  }
</style>
