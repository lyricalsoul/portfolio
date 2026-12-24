<script lang="ts">
  import { formatDate } from '../site'

  let { post }: { post: { path: string; title: string; date?: string } } = $props()
</script>

<a href={post.path}><span class="doto">{post.title}</span><span class="date">{formatDate(post.date!)}</span></a>

<style>
  a { display: block; padding: 10px 0; }
  span { display: block; }
  .doto { font-size: 27px; line-height: 1.3; }
  .date { padding-top: 6px; font-size: 16px; }
</style>
