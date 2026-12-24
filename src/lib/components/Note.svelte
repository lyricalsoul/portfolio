<script lang="ts">
  // y: 19, 32 (stem down) or 45, 58 (stem up), one per staff line
  let { y }: { y: number } = $props()
  const up = $derived(y > 38)
</script>

<svg viewBox="0 0 40 84" width="40" height="84" aria-hidden="true">
  <ellipse cx="12" cy={y + 6} rx="8.5" ry="6" transform="rotate(-20 12 {y + 6})" fill="currentColor" />
  <path d="M{up ? 20 : 4} {y + 6}v{up ? -38 : 38}" stroke="currentColor" stroke-width="1.6" />
</svg>

<style>
  svg { display: block; }
</style>
