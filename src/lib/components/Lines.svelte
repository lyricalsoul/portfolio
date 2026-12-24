<script lang="ts">
  import type { SVGAttributes } from 'svelte/elements'

  let { paths, ...rest }: { paths: string[] } & SVGAttributes<SVGSVGElement> = $props()
</script>

<svg aria-hidden="true" preserveAspectRatio="none" {...rest} class="lines {rest.class}">{#each paths as d}<path {d} />{/each}</svg>
