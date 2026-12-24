<script lang="ts">
  import PostItem from '../../lib/components/PostItem.svelte'
  import Seo from '../../lib/components/Seo.svelte'
  import Sheet from '../../lib/components/Sheet.svelte'

  let { data } = $props()
</script>

<Seo title="Blog" description="Read my blog." />

<Sheet title="posts">
  <div class="list">{#each data.posts as post (post.path)}<div class="ruled"><PostItem {post} /></div>{/each}</div>
</Sheet>
