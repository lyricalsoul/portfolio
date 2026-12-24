<script lang="ts">
  // a 64px image where every pixel is drawn as one round dot
  let { src, alt = '' }: { src?: string; alt?: string } = $props()
</script>

{#if src}<img class="dots" {src} {alt} width="64" height="64" />{:else}<div class="dots blank"></div>{/if}

<style>
  .dots {
    display: block; width: 100%; height: auto; aspect-ratio: 1; object-fit: cover; image-rendering: pixelated;
    --dot: radial-gradient(circle closest-side, #000 88%, #0000) 0 0 / calc(100% / 64) calc(100% / 64);
    -webkit-mask: var(--dot);
    mask: var(--dot);
  }
  .blank { background: color-mix(in srgb, var(--ink) 18%, var(--bg)); }
</style>
