<script lang="ts">
  import { consent } from '$lib/stores/consent.svelte';
</script>

{#if consent.open}
  <section class="consent" aria-label="Kolačići">
    <p>
      Smijemo li brojati posjete Google Analyticsom? Postavlja kolačiće.
      <a href="/privatnost">više</a>
    </p>
    <div class="actions">
      <button type="button" onclick={() => consent.choose('denied')}>odbij</button>
      <button type="button" onclick={() => consent.choose('granted')}>prihvati</button>
    </div>
  </section>
{/if}

<style>
  .consent {
    position: fixed;
    inset: auto 0 0 0;
    /* iznad playera (200), ispod izbornika i pretrage (300) */
    z-index: 250;
    display: flex;
    flex-wrap: wrap;
    align-items: center;
    justify-content: space-between;
    gap: 0.75rem 1.5rem;
    padding: 0.75rem 1rem calc(0.75rem + env(safe-area-inset-bottom));
    background: var(--color-bg);
    border-top: 2px solid var(--color-black);
    font-family: var(--font-mono);
    font-size: var(--text-meta);
  }

  a {
    color: inherit;
    text-underline-offset: 3px;
  }

  .actions {
    display: flex;
    gap: 0.75rem;
    margin-left: auto;
  }

  /* oba gumba namjerno izgledaju isto — odbiti mora biti jednako lako kao prihvatiti */
  button {
    min-width: 7rem;
    padding: 0.5rem 1rem;
    background: transparent;
    border: 2px solid var(--color-black);
    color: var(--color-black);
    text-transform: uppercase;
    letter-spacing: 0.05em;
    cursor: pointer;
  }

  button:hover {
    background: var(--color-black);
    color: var(--color-bg);
  }
</style>
