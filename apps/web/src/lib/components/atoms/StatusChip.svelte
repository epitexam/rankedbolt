<script lang="ts">
  import type { Snippet } from "svelte";

  let {
    tone = "neutral",
    children,
  }: {
    tone?: "neutral" | "normal" | "caution" | "high" | "ink";
    children: Snippet;
  } = $props();
</script>

<span class="chip {tone}">{@render children()}</span>

<style>
  .chip {
    display: inline-flex;
    align-items: center;
    padding: 0.15rem 0.5rem;
    border: 1px solid var(--outline);
    background: var(--surface-container);
    font-family: var(--font-mono);
    font-size: 9px;
    font-weight: 600;
    letter-spacing: 0.08em;
    line-height: 1.6;
    text-transform: uppercase;
    white-space: nowrap;
    color: var(--on-surface);
  }

  .normal {
    border-color: var(--positive);
    background: var(--positive-container);
    color: var(--positive);
  }

  .caution {
    border-color: var(--caution);
    background: var(--caution-container);
    color: var(--caution);
  }

  .high {
    border-color: var(--error);
    background: var(--error-container);
    color: var(--error-ink);
  }

  .ink {
    border-color: var(--band);
    background: var(--band);
    color: var(--on-band);
  }
</style>
