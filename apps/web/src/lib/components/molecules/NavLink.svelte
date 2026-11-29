<script lang="ts">
  import type { Snippet } from "svelte";

  let {
    href,
    active = false,
    variant = "plain",
    onclick,
    children,
  }: {
    href: string;
    active?: boolean;
    variant?: "plain" | "solid" | "soft";
    onclick?: (event: MouseEvent) => void;
    children: Snippet;
  } = $props();
</script>

<a {href} {onclick} class="nav-link {variant}" class:active aria-current={active ? "page" : undefined}>
  {#if active}[&nbsp;{/if}{@render children()}{#if active}&nbsp;]{/if}
</a>

<style>
  .nav-link {
    display: inline-flex;
    align-items: center;
    justify-content: center;
    min-height: 32px;
    padding: 0.45rem 0.9rem;
    border: 1px solid transparent;
    font-family: var(--font-mono);
    font-size: 10px;
    font-weight: 600;
    letter-spacing: 0.08em;
    text-decoration: none;
    text-transform: uppercase;
    color: var(--on-surface);
    white-space: nowrap;
    transition:
      background-color 120ms linear,
      border-color 120ms linear,
      color 120ms linear;
  }

  .plain {
    padding: 0.3rem 0.6rem;
    font-weight: 500;
    color: var(--on-surface-variant);
  }

  .plain:hover,
  .plain.active {
    color: var(--on-surface);
    text-decoration: underline;
    text-underline-offset: 4px;
  }

  .solid {
    background: var(--primary);
    border-color: var(--primary);
    color: var(--on-primary);
  }

  .soft {
    background: var(--surface-container);
    border: 1px dashed var(--outline);
  }

  .soft:hover {
    background: var(--accent);
    border-color: var(--primary);
  }

  @media (max-width: 767px) {
    .nav-link {
      font-size: 9px;
    }
  }
</style>
