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
    min-height: 46px;
    display: flex;
    align-items: center;
    justify-content: center;
    gap: 0.6rem;
    padding: 0.6rem 0.75rem;
    font-family: var(--font-mono);
    font-size: 12px;
    font-weight: 600;
    letter-spacing: 0.08em;
    text-transform: uppercase;
    text-align: center;
    line-height: 1.3;
    border-radius: 0;
    transition:
      background-color 120ms linear,
      border-color 120ms linear,
      color 120ms linear;
  }

  .primary {
    border: 1px solid var(--primary);
    background: var(--primary);
    color: var(--on-primary);
  }

  .primary:hover:not(:disabled) {
    background: var(--primary-hover);
    box-shadow: inset 0 -2px 0 var(--accent);
  }

  .primary:disabled {
    opacity: 0.7;
  }

  .secondary {
    border: 1px dashed var(--outline);
    background: var(--accent-strong);
    color: var(--primary);
  }

  .secondary:hover {
    background: var(--accent);
    border-color: var(--primary);
    color: #131e12;
  }

  .compact {
    width: auto;
    min-height: 32px;
    padding: 0.35rem 0.7rem;
    font-size: 10px;
    white-space: nowrap;
  }

  @media (max-width: 767px) {
    .button {
      font-size: 10px;
      letter-spacing: 0.04em;
      white-space: normal;
    }
  }

  @media (max-width: 380px) {
    .button {
      font-size: 9px;
      gap: 0.4rem;
    }
  }
</style>
