<script lang="ts">
  import '../app.css'
  import { page } from '$app/state'
  import Lines from '../lib/components/Lines.svelte'
  import Note from '../lib/components/Note.svelte'
  import { outside } from '../lib/site'
  import { footerJoin, phoneFooterJoin } from '../lib/staff'

  let { children } = $props()
  const nav = [['posts', '/blog'], ['projects', '/projects'], ['design', '/design']]
  const links: [string, string, number][] = [
    ['github', 'https://github.com/lyricalsoul', 58],
    ['last.fm', 'https://last.fm/user/blueslimee', 32],
    ['e-mail', 'mailto:r.ribeiromartins@bowdoin.edu', 45],
    ['rss', '/rss', 19],
  ]
  const path = $derived(page.url.pathname)
  // elsewhere the staff comes down the margin and turns into the footer
  const joined = $derived(path !== '/' && path !== '/design')
</script>

<div class="window"><div class="page">
  <header>
    <svelte:element this={path === '/' ? 'h1' : 'p'} class="name doto"><a href="/">renan martins</a></svelte:element>
    <nav aria-label="main">
      {#each nav as [name, href]}<a {href} aria-current={path === href ? 'page' : path.startsWith(href + '/') ? 'true' : undefined}>{name}</a>{/each}
    </nav>
  </header>
  <main>{@render children()}</main>
  <footer class={{ joined }}>
    {#if joined}
      <Lines class="wide join" paths={footerJoin} viewBox="0 0 1280 100" height="100" />
      <Lines class="phone join" paths={phoneFooterJoin} width="100" height="100" />
    {/if}
    <div class="bars" aria-hidden="true"></div>
    <nav aria-label="elsewhere">
      {#each links as [name, href, y]}<a {href} {...outside(href)}><Note {y} />{name}</a>{/each}
    </nav>
    <p>renan martins, {new Date().getFullYear()}. written in obsidian, built with svelte.</p>
  </footer>
</div></div>

<style>
  .page { position: relative; max-width: 1280px; min-height: 100vh; margin: 0 auto; display: flex; flex-direction: column; }
  /* the staff runs past the page to the window's edges */
  .window { overflow-x: clip; }
  main { flex: 1; display: grid; grid-template-columns: minmax(0, 1fr); }
  header { position: absolute; z-index: 1; left: 0; right: 0; display: flex; justify-content: space-between; align-items: center; gap: 20px; padding: 22px 32px 0; }
  .name { margin: 0; font-size: 27px; line-height: 44px; white-space: nowrap; }
  header nav { display: flex; gap: 20px; font-size: 17px; line-height: 44px; }
  [aria-current] { text-decoration: underline; text-underline-offset: 5px; }

  footer { position: relative; padding: 24px 0 36px; }
  footer :global(.join) { top: 0; }
  footer :global(.wide.join) { width: 100%; }
  .bars {
    position: absolute; left: -100vw; right: 32px; top: 36px; height: 53.4px; box-sizing: border-box; border-right: 7px solid;
    background: linear-gradient(currentColor, currentColor) right 5px top / 1.6px 100% no-repeat, repeating-linear-gradient(currentColor 0 1.4px, #0000 1.4px 13px);
  }
  .joined .bars { left: calc(100% * 140 / 1280); }
  footer nav { position: relative; display: flex; justify-content: space-between; padding: 0 90px 0 32px; }
  footer nav a { display: flex; flex-direction: column; gap: 14px; padding-bottom: 10px; font-size: 17px; white-space: nowrap; }
  footer p { margin: 0; padding: 26px 32px 0; font-size: 16px; line-height: 1.5; }
  .joined nav, .joined p { padding-left: 120px; }

  @media (max-width: 1000px) {
    header { padding: 14px 20px 0; gap: 12px; }
    .name { font-size: 23px; }
    header nav { gap: 14px; font-size: 16px; }
    .bars { right: 16px; }
    .joined .bars { left: 90px; }
    footer nav { padding: 0 44px 0 14px; }
    footer nav a { font-size: 15px; }
    footer p { padding: 18px 20px 0; }
    .joined nav { padding-left: 62px; }
    .joined p { padding-left: 58px; }
  }
  @media (max-width: 380px) {
    .name { font-size: 19px; }
    header nav { gap: 10px; font-size: 15px; }
  }
  @media (max-width: 340px) {
    header { padding: 14px 12px 0; gap: 8px; }
  }
</style>
