<script lang="ts">
  import AppNavbar from "#lib/components/organisms/AppNavbar.svelte";
  import type { LayoutProps } from "./$types";

  let { children }: LayoutProps = $props();
</script>

<AppNavbar />

<main class="page">
  <div class="shell">
    {@render children()}
  </div>
</main>

<style>
  .page {
    width: min(100%, 1320px);
    margin: 0 auto;
    padding: 2rem 1rem;
  }

  .shell {
    background: var(--surface);
    border: 1px solid var(--outline);
    padding: 1.5rem;
  }

  @media (max-width: 767px) {
    .page {
      padding: 1rem;
    }

    .shell {
      padding: 1rem;
    }
  }
</style>
