<script lang="ts">
  import type { Snippet } from "svelte";

  let { for: target, children }: { for?: string; children: Snippet } = $props();
</script>

<label for={target}>{@render children()}</label>

<style>
  label {
    font-family: var(--font-mono);
    font-size: 13px;
    font-weight: 500;
    letter-spacing: 0.1em;
    text-transform: uppercase;
  }

  @media (max-width: 767px) {
    label {
      font-size: 12px;
    }
  }
</style>
