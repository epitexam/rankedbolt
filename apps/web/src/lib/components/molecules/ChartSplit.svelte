<script lang="ts">
  import type { Snippet } from "svelte";

  let {
    aside,
    children,
  }: {
    aside: Snippet;
    children: Snippet;
  } = $props();
</script>

<div class="split">
  <div class="side">
    {@render aside()}
  </div>
  <div class="main">
    {@render children()}
  </div>
</div>

<style>
  .split {
    display: grid;
    grid-template-columns: minmax(220px, 300px) 1fr;
    gap: 1.5rem;
    align-items: stretch;
    flex: 1;
    min-height: 0;
  }

  .side {
    display: flex;
    flex-direction: column;
    justify-content: space-evenly;
    gap: 1rem;
    min-width: 0;
    padding-right: 1.5rem;
    border-right: 1px dashed var(--outline-variant);
  }

  .main {
    display: flex;
    flex-direction: column;
    flex: 1;
    min-width: 0;
    min-height: 0;
  }

  @media (max-width: 767px) {
    .split {
      grid-template-columns: 1fr;
    }

    .side {
      padding-right: 0;
      padding-bottom: 1.1rem;
      border-right: 0;
      border-bottom: 1px dashed var(--outline-variant);
    }
  }
</style>
