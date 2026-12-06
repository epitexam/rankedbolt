<script lang="ts">
  import type { Snippet } from "svelte";
  import Icon from "#lib/components/atoms/Icon.svelte";

  let {
    title,
    detail,
    href,
    trailing,
  }: {
    title: string;
    detail?: string;
    href?: string;
    trailing?: Snippet;
  } = $props();
</script>

{#if href}
  <a class="row" {href}>
    <span class="text">
      <span class="title">{title}</span>
      {#if detail}<span class="detail">{detail}</span>{/if}
    </span>
    {#if trailing}{@render trailing()}{:else}<span class="view">VIEW <Icon name="arrow-up-right" size={12} /></span>{/if}
  </a>
{:else}
  <div class="row">
    <span class="text">
      <span class="title">{title}</span>
      {#if detail}<span class="detail">{detail}</span>{/if}
    </span>
    {#if trailing}{@render trailing()}{/if}
  </div>
{/if}

<style>
  .row {
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 0.75rem;
    width: 100%;
    padding: 0.75rem 0;
    border-bottom: 1px solid var(--outline-variant);
    text-decoration: none;
    color: inherit;
  }

  .row:last-child {
    border-bottom: 0;
    padding-bottom: 0;
  }

  a.row:hover .title {
    color: var(--primary);
    text-decoration: underline;
    text-underline-offset: 3px;
  }

  a.row {
    transition: transform 120ms ease;
  }

  a.row:hover {
    transform: translateX(3px);
  }

  .text {
    display: flex;
    flex-direction: column;
    gap: 0.25rem;
    min-width: 0;
  }

  .title {
    font-family: var(--font-mono);
    font-size: 14px;
    font-weight: 500;
    line-height: 1.4;
    color: var(--on-surface);
  }

  .detail {
    font-family: var(--font-mono);
    font-size: 13px;
    line-height: 1.4;
    letter-spacing: 0.04em;
    text-transform: uppercase;
    color: var(--on-surface-variant);
  }

  .view {
    display: inline-flex;
    align-items: center;
    gap: 0.3rem;
    flex: none;
    font-family: var(--font-mono);
    font-size: 12px;
    font-weight: 500;
    letter-spacing: 0.06em;
    text-transform: uppercase;
    color: var(--on-surface-variant);
    transition: color 120ms ease-out;
  }

  a.row:hover .view {
    color: var(--primary);
  }
</style>
