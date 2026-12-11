<script lang="ts">
  import PageHeader from '$lib/components/PageHeader.svelte';
  import Seo from '$lib/components/Seo.svelte';
  import { consent } from '$lib/stores/consent.svelte';
</script>

<Seo
  title="Privatnost — Radio Roža"
  description="Koje podatke Radio Roža prikuplja, zašto i kako povući pristanak."
/>

<main class="page">
  <PageHeader title="privatnost" />

  <h2>tko obrađuje podatke</h2>
  <p>
    Radio Rožu vodi Udruga Ri Rock. Za sva pitanja o podacima pišite na
    <a href="mailto:udrugarirock@gmail.com">udrugarirock@gmail.com</a>.
  </p>

  <h2>statistika posjeta</h2>
  <p>
    Ako pristanete, posjete brojimo alatom Google Analytics 4. Bilježe se pregledane stranice,
    radnje na njima (primjerice skrolanje i klikovi na vanjske poveznice), stranica s koje ste
    došli, približna lokacija te vrsta uređaja i preglednika. Podatke koristimo za izvještavanje o
    posjećenosti projekta financiranog sredstvima Europske unije, a ne za oglašavanje.
  </p>
  <p>
    Pravna osnova je vaš pristanak. Bez njega se Google Analytics uopće ne učitava. Uslugu pruža
    Google Ireland Limited, a podaci se mogu prenositi i u SAD, u okviru EU-US Data Privacy
    Frameworka. Podaci o pojedinačnim posjetima čuvaju se najviše 14 mjeseci.
  </p>

  <h2>kolačići</h2>
  <p>
    Uz pristanak Google Analytics postavlja kolačiće <code>_ga</code> i <code>_ga_*</code>, koji
    traju do dvije godine. Vaš izbor te postavke playera (glasnoća, automatsko pokretanje) spremaju
    se samo u vašem pregledniku.
  </p>

  <h2>posluživanje stranice</h2>
  <p>
    Stranicu isporučuje Cloudflare, koji pritom obrađuje tehničke podatke potrebne za rad i zaštitu,
    uključujući IP adresu.
  </p>

  <h2>vaša prava</h2>
  <p>
    Pristanak možete povući u svakom trenutku. Imate pravo tražiti pristup podacima, ispravak,
    brisanje i ograničenje obrade, a pritužbu možete podnijeti Agenciji za zaštitu osobnih podataka
    (<a href="https://azop.hr" target="_blank" rel="noopener noreferrer">azop.hr</a>).
  </p>
  <button type="button" onclick={() => (consent.open = true)}>promijeni izbor</button>
</main>

<style>
  .page {
    padding: 1.5rem 1rem 4rem;
  }

  h2 {
    max-width: 68ch;
    margin: 2.5rem 0 0.75rem;
    font-size: var(--text-title);
    font-weight: 400;
    line-height: 1.2;
  }

  p {
    max-width: 68ch;
    margin-bottom: 0.75rem;
    line-height: 1.65;
  }

  a {
    color: var(--color-brand);
    text-underline-offset: 3px;
  }

  button {
    margin-top: 1rem;
    padding: 0.5rem 1rem;
    background: transparent;
    border: 2px solid var(--color-black);
    color: var(--color-black);
    font-family: var(--font-mono);
    text-transform: uppercase;
    letter-spacing: 0.05em;
    cursor: pointer;
  }

  button:hover {
    background: var(--color-black);
    color: var(--color-bg);
  }

  @media (min-width: 640px) {
    .page {
      padding: 2rem 1.5rem 5rem;
    }
  }

  @media (min-width: 1024px) {
    .page {
      padding: 2.5rem 2rem 6rem;
    }
  }
</style>
