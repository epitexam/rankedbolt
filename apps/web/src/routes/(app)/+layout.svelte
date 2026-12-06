<script lang="ts">
  import AppFooter from "#lib/components/organisms/AppFooter.svelte";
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

<AppFooter />

<style>
  .page {
    width: min(100%, 1920px);
    margin: 0 auto;
    padding: 1.5rem clamp(2rem, 2.5vw, 3.5rem) 3rem;
  }

  .shell {
    display: flex;
    flex-direction: column;
    gap: 1rem;
  }

  @media (max-width: 1023px) {
    .page {
      padding: 1rem 1.5rem 2rem;
    }
  }

  @media (max-width: 767px) {
    .page {
      padding: 1rem;
    }
  }
</style>
