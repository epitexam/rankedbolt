<script lang="ts">
  import type { Snippet } from "svelte";
  import Icon from "./Icon.svelte";

  let {
    onclick,
    icon,
    children,
  }: {
    onclick: () => void;
    icon?: "eye" | "eye-off";
    children: Snippet;
  } = $props();
</script>

<button class="text-action" type="button" {onclick}>
  {#if icon}<Icon name={icon} />{/if}
  {@render children()}
</button>

<style>
  .text-action {
    display: inline-flex;
    align-items: center;
    gap: 0.35rem;
    border: 0;
    background: none;
    padding: 0;
    font-family: var(--font-mono);
    font-size: 13px;
    font-weight: 500;
    letter-spacing: 0.1em;
    text-transform: uppercase;
    color: var(--on-surface);
    text-decoration: underline;
    text-underline-offset: 3px;
    transition: color 120ms linear;
  }

  .text-action:hover {
    color: var(--focus-ink);
  }

  @media (max-width: 767px) {
    .text-action {
      font-size: 12px;
      padding: 0.45rem 0.6rem;
      margin: -0.45rem -0.6rem;
    }
  }
</style>
