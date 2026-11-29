<script lang="ts">
  let { product = "ANALYTICS SUITE" }: { product?: string } = $props();
</script>

<header class="terminal-header">
  <div class="brand">RANKED-BOLT <span>/ {product}</span></div>
</header>

<style>
  .terminal-header {
    min-height: 48px;
    display: flex;
    align-items: center;
    justify-content: space-between;
    flex-wrap: wrap;
    gap: 1rem;
    padding: 0 1.5rem;
    border-bottom: 1px dashed var(--outline);
    background: var(--surface-low);
  }

  .brand {
    font-family: var(--font-display);
    font-weight: 700;
    font-size: 15px;
    letter-spacing: -0.02em;
  }

  .brand span {
    font-family: var(--font-body);
    font-weight: 400;
    font-size: 12px;
    color: var(--on-surface-variant);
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
