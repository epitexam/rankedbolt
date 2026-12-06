<script lang="ts">
  import type { Snippet } from "svelte";

  let {
    title,
    count,
    aside,
    tone = "plain",
    children,
  }: {
    title: string;
    count?: string;
    aside?: Snippet;
    tone?: "plain" | "accent" | "ink";
    children: Snippet;
  } = $props();
</script>

<section class="panel {tone}" aria-label={title}>
  <header class="panel-head">
    <h2>{title}</h2>
    {#if count}<span class="count">{count}</span>{/if}
    {#if aside}
      <div class="head-aside">{@render aside()}</div>
    {/if}
  </header>
  <div class="panel-body">
    {@render children()}
  </div>
</section>

<style>
  .panel {
    display: flex;
    flex-direction: column;
    border-radius: var(--radius-lg);
    background: var(--surface);
    overflow: hidden;
  }

  .panel-head {
    display: flex;
    align-items: baseline;
    gap: 0.6rem;
    padding: 1rem 1.1rem 0.5rem;
  }

  h2 {
    margin: 0;
    font-family: var(--font-body);
    font-size: 12px;
    font-weight: 700;
    letter-spacing: 0.08em;
    text-transform: uppercase;
    color: var(--on-surface);
  }

  .count {
    font-family: var(--font-display);
    font-size: 22px;
    font-weight: 700;
    line-height: 1;
    color: var(--primary);
  }

  .head-aside {
    display: flex;
    align-items: center;
    gap: 0.5rem;
    margin-left: auto;
  }

  .panel-body {
    flex: 1;
    padding: 0.25rem 1.1rem 1rem;
  }

  .accent {
    background: var(--accent);
  }

  .accent .count {
    color: var(--primary);
  }

  .ink {
    background: var(--band);
  }

  .ink h2 {
    color: var(--on-band);
  }

  .ink .count {
    color: var(--accent-strong);
  }

  @media (max-width: 767px) {
    .panel-head {
      padding: 0.85rem 0.9rem 0.4rem;
    }

    .panel-body {
      padding: 0.25rem 0.9rem 0.85rem;
    }
  }
</style>
