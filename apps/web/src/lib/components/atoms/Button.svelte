<script lang="ts">
  import type { Snippet } from "svelte";

  let {
    variant = "primary",
    type = "button",
    disabled = false,
    compact = false,
    onclick,
    children,
  }: {
    variant?: "primary" | "secondary";
    type?: "button" | "submit";
    disabled?: boolean;
    compact?: boolean;
    onclick?: (event: MouseEvent) => void;
    children: Snippet;
  } = $props();
</script>

<button {type} {disabled} {onclick} class="button {variant}" class:compact>
  {@render children()}
</button>

<style>
  .button {
    width: 100%;
    min-height: 44px;
    display: flex;
    align-items: center;
    justify-content: center;
    gap: 0.5rem;
    padding: 0.55rem 0.9rem;
    font-family: var(--font-mono);
    font-size: 13px;
    font-weight: 500;
    letter-spacing: 0.06em;
    text-transform: uppercase;
    text-align: center;
    line-height: 1.3;
    border-radius: var(--radius-md);
    transition:
      background-color 120ms linear,
      border-color 120ms linear,
      color 120ms linear;
  }

  .button:active:not(:disabled) {
    transform: translateY(1px);
  }

  .primary {
    border: 1px solid var(--primary);
    background: var(--primary);
    color: var(--on-primary);
  }

  .primary:hover:not(:disabled) {
    background: var(--primary-hover);
  }

  .primary:disabled {
    opacity: 0.7;
  }

  .secondary {
    border: 1px solid var(--outline-variant);
    background: var(--accent);
    color: var(--on-surface);
  }

  .secondary:hover:not(:disabled) {
    border-color: var(--outline);
    background: var(--accent-strong);
  }

  .compact {
    width: auto;
    min-height: 32px;
    padding: 0.3rem 0.75rem;
    font-size: 13px;
    white-space: nowrap;
    border-radius: var(--radius-pill);
  }

  @media (max-width: 767px) {
    .button {
      font-size: 13px;
      letter-spacing: 0.04em;
      white-space: normal;
    }

    .button.compact {
      min-height: 44px;
      padding: 0.4rem 0.9rem;
    }
  }
</style>
