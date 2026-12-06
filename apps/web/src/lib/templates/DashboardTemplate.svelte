<script lang="ts">
  import type { Snippet } from "svelte";

  let {
    greeting,
    actions,
    quickAccess,
    review,
    risk,
    insight,
    schedule,
    results,
  }: {
    greeting: Snippet;
    actions: Snippet;
    quickAccess: Snippet;
    review: Snippet;
    risk: Snippet;
    insight: Snippet;
    schedule: Snippet;
    results: Snippet;
  } = $props();
</script>

<div class="dashboard">
  <header class="overview">
    <div class="greeting">{@render greeting()}</div>
    <div class="actions">{@render actions()}</div>
  </header>

  <div class="columns">
    <div class="zone quick">{@render quickAccess()}</div>
    <div class="zone">{@render review()}</div>
    <div class="zone">{@render risk()}</div>
    <div class="zone insight">{@render insight()}</div>
  </div>

  <div class="bottom">
    <div class="zone">{@render schedule()}</div>
    <div class="zone results">{@render results()}</div>
  </div>
</div>

<style>
  .dashboard {
    display: flex;
    flex-direction: column;
    gap: 1rem;
  }

  .overview {
    display: flex;
    align-items: center;
    justify-content: space-between;
    flex-wrap: wrap;
    gap: 1rem;
    padding: 1.25rem 1.5rem;
    border-radius: var(--radius-lg);
    background: var(--surface);
  }

  .actions {
    display: flex;
    align-items: center;
    flex-wrap: wrap;
    gap: 0.5rem;
  }

  .columns {
    display: grid;
    grid-template-columns: repeat(4, 1fr);
    gap: 1rem;
    align-items: stretch;
  }

  .columns .zone {
    min-width: 0;
  }

  .bottom {
    display: grid;
    grid-template-columns: 3fr 2fr;
    gap: 1rem;
    align-items: stretch;
  }

  .bottom .zone {
    min-width: 0;
  }

  @media (max-width: 1023px) {
    .columns {
      grid-template-columns: repeat(2, 1fr);
    }

    .bottom {
      grid-template-columns: 1fr;
    }
  }

  @media (max-width: 767px) {
    .overview {
      padding: 1rem;
    }

    .columns {
      grid-template-columns: 1fr;
    }
  }
</style>
