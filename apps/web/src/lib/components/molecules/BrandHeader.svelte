<script lang="ts">
  let { product = "ANALYTICS SUITE" }: { product?: string } = $props();
</script>

<header class="terminal-header">
  <div class="brand">RANKED-BOLT <span>/ {product}</span></div>
</header>

<style>
  .terminal-header {
    min-height: 52px;
    display: flex;
    align-items: center;
    justify-content: space-between;
    flex-wrap: wrap;
    gap: 1rem;
    padding: 0 1.5rem;
    border-bottom: 2px solid var(--accent);
    background: var(--band);
  }

  .brand {
    font-family: var(--font-display);
    font-weight: 700;
    font-size: 15px;
    letter-spacing: -0.02em;
    color: var(--on-band);
  }

  .brand span {
    font-family: var(--font-mono);
    font-weight: 500;
    font-size: 10px;
    letter-spacing: 0.1em;
    text-transform: uppercase;
    color: var(--on-band-variant);
  }

  @media (max-width: 767px) {
    .terminal-header {
      padding: 0.75rem 1rem;
    }

    .brand {
      font-size: 13px;
    }

    .brand span {
      font-size: 10px;
    }
  }
</style>
