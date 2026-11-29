<script lang="ts">
  import type { Snippet } from "svelte";
  import Icon from "./Icon.svelte";

  let {
    href,
    icon,
    class: className = "",
    children,
  }: {
    href: string;
    icon?: "arrow-right" | "arrow-left";
    class?: string;
    children: Snippet;
  } = $props();
</script>

<a {href} class="action {className}">
  {#if icon === "arrow-left"}<Icon name="arrow-left" />{/if}
  {@render children()}
  {#if icon === "arrow-right"}<Icon name="arrow-right" />{/if}
</a>

<style>
  .action {
    display: inline-flex;
    align-items: center;
    gap: 0.35rem;
    font-family: var(--font-mono);
    font-size: 11px;
    font-weight: 500;
    letter-spacing: 0.1em;
    text-transform: uppercase;
    color: var(--on-surface);
    text-decoration: underline;
    text-underline-offset: 3px;
    transition: color 120ms linear;
  }

  .action:hover {
    color: var(--focus-ink);
  }

  @media (max-width: 767px) {
    .action {
      font-size: 10px;
    }
  }
</style>
