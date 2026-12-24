<script lang="ts">
  // every page except home and design: a title, then content beside the staff, which runs down the margin into the footer
  import type { Snippet } from 'svelte'
  import { outside } from '../site'
  import * as staff from '../staff'
  import Dots from './Dots.svelte'
  import Lines from './Lines.svelte'

  let { title, sub, icon, links = [], children }: {
    title: string; sub?: string; icon?: string; links?: { label: string; href: string }[]; children: Snippet
  } = $props()
</script>

<div class={['sheet', { bare: !icon }]}>
  <Lines class="wide drawing" paths={icon ? staff.hero : staff.turn} viewBox="0 0 1280 {icon ? 640 : 560}" height={icon ? 640 : 560} />
  <Lines class="wide rail" paths={staff.rail} viewBox="0 0 1280 100" />
  <Lines class="phone drawing" paths={icon ? staff.phoneTangle : staff.phoneTurn} height={icon ? 400 : 110} />
  <Lines class="phone rail" paths={staff.phoneRail} viewBox="0 0 40 100" />
  {#if icon}<div class="icon"><Dots src={icon} /></div>{/if}
  <div class="head">
    <h1 class="doto">{title}</h1>
    {#if sub}<p>{sub}</p>{/if}
    {#if links.length}
      <nav aria-label="links and sections">{#each links as { label, href }}<a {href} {...outside(href)}>{label}</a>{/each}</nav>
    {/if}
  </div>
  <div class="content">{@render children()}</div>
</div>

<style>
  .sheet { position: relative; }
  .sheet :global(.drawing) { top: 0; width: 100%; }
  .sheet :global(.wide.rail) { top: 651px; width: 100%; height: calc(100% - 651px); }
  .bare :global(.wide.rail) { top: 579px; height: calc(100% - 579px); }
  .icon { position: absolute; left: 68.1%; top: 212px; width: 256px; border-radius: 23%; overflow: hidden; background: var(--bg); }
  .head { position: relative; box-sizing: border-box; height: 640px; padding: 210px 0 0 120px; width: 700px; max-width: 58%; }
  .bare .head { height: 560px; width: 860px; max-width: 72%; }
  h1 { margin: 0; font-size: 46px; line-height: 1.2; text-wrap: balance; overflow-wrap: anywhere; }
  .bare h1 { font-size: 43px; }
  p { margin: 14px 0 0; font-size: 20px; line-height: 1.45; }
  nav { display: flex; flex-wrap: wrap; gap: 0 24px; margin-top: 18px; }
  nav a { line-height: 44px; font-size: 17px; text-decoration: underline; text-underline-offset: 5px; }
  .content { position: relative; padding: 40px 32px 70px 120px; }
  @media (max-width: 1000px) {
    .sheet { padding-top: 58px; }
    .sheet :global(.phone.drawing) { top: 58px; }
    .sheet :global(.phone.rail) { top: 458px; width: 40px; height: calc(100% - 458px); }
    .bare :global(.phone.rail) { top: 168px; height: calc(100% - 168px); }
    .icon { left: 70px; top: 172px; width: 192px; }
    .head, .bare .head { width: auto; max-width: none; height: auto; padding: 370px 20px 0 58px; }
    .bare .head { padding-top: 110px; }
    h1 { font-size: 46px; }
    .bare h1 { font-size: 34px; }
    p { font-size: 18px; }
    nav { gap: 0 20px; margin-top: 14px; }
    nav a { font-size: 16px; }
    .content { padding: 24px 20px 44px 58px; }
  }
</style>
