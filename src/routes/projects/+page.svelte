<script lang="ts">
  import ProjectRow from '../../lib/components/ProjectRow.svelte'
  import Seo from '../../lib/components/Seo.svelte'
  import Sheet from '../../lib/components/Sheet.svelte'

  let { data } = $props()
</script>

<Seo title="Projects" description="things i have built" />

<Sheet title="projects">
  <div class="list">{#each data.projects as project (project.href)}<div class="ruled"><ProjectRow {project} /></div>{/each}</div>
</Sheet>
