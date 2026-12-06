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
  {@render children()}
</a>

<style>
  .nav-link {
    display: inline-flex;
    align-items: center;
    justify-content: center;
    min-height: 32px;
    padding: 0.4rem 0.9rem;
    border-radius: var(--radius-pill);
    font-family: var(--font-mono);
    font-size: 13px;
    font-weight: 500;
    letter-spacing: 0.06em;
    text-decoration: none;
    text-transform: uppercase;
    color: var(--primary);
    white-space: nowrap;
    transition:
      background-color 120ms linear,
      color 120ms linear;
  }

  .plain {
    padding: 0.3rem 0.6rem;
    font-weight: 500;
    color: var(--on-surface-variant);
  }

  .plain::before {
    content: "[ ";
    white-space: pre;
  }

  .plain::after {
    content: " ]";
    white-space: pre;
  }

  .plain:hover,
  .plain.active {
    color: var(--primary);
  }

  .solid {
    background: var(--primary);
    color: var(--on-primary);
  }

  .solid:hover {
    background: var(--primary-hover);
  }

  .soft {
    background: var(--accent);
    color: var(--primary);
  }

  .soft:hover {
    background: var(--accent-strong);
  }
</style>
