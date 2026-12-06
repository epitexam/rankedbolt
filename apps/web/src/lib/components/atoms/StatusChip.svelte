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
    padding: 0.15rem 0.6rem;
    border: 1px dotted var(--outline-variant);
    border-radius: var(--radius-pill);
    background: var(--surface-container);
    font-family: var(--font-mono);
    font-size: 12px;
    font-weight: 500;
    letter-spacing: 0.06em;
    line-height: 1.6;
    text-transform: uppercase;
    white-space: nowrap;
    color: var(--on-surface-variant);
  }

  .chip::before {
    content: "[\00a0";
  }

  .chip::after {
    content: "\00a0]";
  }

  .normal {
    background: var(--positive-container);
    color: var(--positive);
  }

  .caution {
    background: var(--caution-container);
    color: var(--caution);
  }

  .high {
    background: var(--error-container);
    color: var(--error-ink);
  }

  .ink {
    background: var(--band);
    border-color: var(--band);
    color: var(--on-band);
  }
</style>
