<script lang="ts">
  import Lines from '../../lib/components/Lines.svelte'
  import Note from '../../lib/components/Note.svelte'
  import Seo from '../../lib/components/Seo.svelte'
  import { phoneRail, phoneTurn, ribbon } from '../../lib/staff'

  let { data } = $props()
  const jumps: [string, string, number][] = [['logo', '#logo', 45], ['profiles', '#profiles', 19], ['arcade', '#arcade', 32], ['app', '#app', 58], ['website', '#website', 32], ['this site', '#site', 45]]
</script>

<Seo title="Design" description="things I have designed before" image="/design/cards.jpg" />

{#snippet picture(id: string, src: string, alt: string, caption: string)}
  <figure {id}><img src="/design/{src}.jpg" {alt} width="1500" height="844" loading="lazy" /><figcaption><span>{caption}</span></figcaption></figure>
{/snippet}

<div class="sheet">
  <Lines class="wide ribbon" paths={ribbon} viewBox="0 0 1280 3100" height="3100" />
  <Lines class="phone band" paths={phoneTurn} height="120" />
  <Lines class="phone rail" paths={phoneRail} viewBox="0 0 40 100" />
  <nav aria-label="on this page">{#each jumps as [name, href, y]}<a {href}><Note {y} />{name}</a>{/each}</nav>
  <div class="grid">
    <div class="text"><h1 class="doto"><span>design</span></h1><p><span>things I have designed before.</span></p></div>
    <section aria-label="giraê">
      <div class="text about">
        <img src={data.icon} alt="" width="52" height="52" />
        <h2 class="doto"><span>giraê</span></h2>
        <p><span>a card-collecting game that lives in telegram and discord. the look is a hand-drawn arcade: thick outlines, loud pinks and a pile of cards that have nothing to do with each other. the design language is based off works from ochiai shohei, terry johnson, neodadaism, etc. if I had to pick a sound for giraê, it would be wallsocket by underscores.</span></p>
        <a class="more" href={data.project ?? 'https://girae.io'}><span>{data.project ? 'read about the project' : 'visit girae.io'}</span></a>
      </div>
      {@render picture('logo', 'cards', 'the giraê logo over a wall of cards', 'the logo, over a few of the 26 thousand cards')}
      {@render picture('profiles', 'perfis', 'giraê profiles in several colors', 'profiles. players pick the color, the background, a favorite card, and much more')}
      {@render picture('arcade', 'fliperama', 'a pink arcade machine surrounded by cards', 'the arcade machine you spin')}
      {@render picture('app', 'produto', 'a giraê profile next to the collection app', 'a profile next to the collection app')}
      <figure id="website">
        <picture><source media="(prefers-color-scheme: dark)" srcset="/design/girae-dark.jpg" /><img src="/design/girae-light.jpg" alt="the girae.io front page, with the words pull the lever next to a pink arcade machine" width="1500" height="844" loading="lazy" /></picture>
        <figcaption><span>the front page of <a class="more" href="https://girae.io">girae.io</a></span></figcaption>
      </figure>
    </section>
    <section id="site" aria-label="this site">
      <figure class="home">
        <picture><source media="(prefers-color-scheme: dark)" srcset="/design/home-dark.jpg" /><img src="/design/home-light.jpg" alt="the home page of this site" width="1280" height="1180" loading="lazy" /></picture>
        <figcaption><span>the home page</span></figcaption>
      </figure>
      <div class="text">
        <h2 class="doto"><span>this site</span></h2>
        <p><span>five staff lines start at the top, get tangled around whatever album is playing, and straighten out into the list of projects. conceptually, this is supposed to represent how music flows through me - thoughts start flat and organized like the staff, but with the music they get tangled, messy, more creative, and they result in the projects section.</span></p>
        <p><span>the cover is shrunk to 64 by 64 pixels, and every pixel becomes a dot. it's supposed to match the header titles across the website, which use doto.</span></p>
      </div>
    </section>
  </div>
</div>

<style>
  .sheet { position: relative; }
  .sheet :global(.ribbon) { top: 0; width: 100%; }
  nav { position: absolute; left: 32px; top: 80px; width: 62.5%; display: flex; justify-content: space-between; }
  nav a { display: flex; flex-direction: column; gap: 12px; padding-bottom: 10px; font-size: 17px; white-space: nowrap; }
  .grid { position: relative; display: flex; flex-direction: column; gap: 60px; padding: 256px 32px 60px; }
  section { display: grid; grid-template-columns: repeat(12, minmax(0, 1fr)); gap: 56px 24px; align-items: start; }
  .text { max-width: 400px; font-size: 18px; line-height: 1.5; }
  #site .text { grid-column: 9 / 13; max-width: 256px; }
  .about { grid-column: 1 / 5; }
  .text p { margin: 14px 0; }
  h1 { margin: 0; font-size: 43px; line-height: 1.2; }
  h2 { margin: 14px 0 0; font-size: 27px; line-height: 1.4; }
  /* the ribbon passes behind the words */
  span { background: var(--bg); box-shadow: 0 0 0 4px var(--bg); -webkit-box-decoration-break: clone; box-decoration-break: clone; }
  figure, section { margin: 0; scroll-margin-top: 24px; }
  figure img { display: block; width: 100%; height: auto; }
  figcaption { padding-top: 12px; font-size: 16px; line-height: 1.45; }
  #logo { grid-column: 5 / 13; }
  #profiles { grid-column: 1 / 8; }
  #arcade { grid-column: 8 / 13; }
  #app { grid-column: 3 / 13; }
  #website { grid-column: 1 / 11; }
  .home { grid-column: 1 / 9; }
  @media (max-width: 1000px) {
    .sheet { padding-top: 58px; }
    .sheet :global(.band) { top: 58px; width: 100%; }
    .sheet :global(.phone.rail) { top: 178px; width: 40px; height: calc(100% - 178px); }
    nav { position: relative; left: 0; top: 0; width: auto; max-width: 620px; padding: 0 12px 0 58px; }
    nav a { font-size: 15px; }
    .grid { gap: 48px; padding: 30px 20px 40px 58px; }
    section { display: flex; flex-direction: column; align-items: stretch; gap: 32px; }
  }
  @media (max-width: 420px) {
    nav { padding: 0 10px 0 48px; }
    nav a { font-size: 12.5px; }
  }
</style>
