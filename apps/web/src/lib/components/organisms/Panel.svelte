<script lang="ts">
  import type { Snippet } from "svelte";

  let {
    index,
    title,
    aside,
    tone = "plain",
    children,
  }: {
    index?: string;
    title: string;
    aside?: Snippet;
    tone?: "plain" | "accent" | "ink";
    children: Snippet;
  } = $props();
</script>

<section class="panel {tone}" aria-label={title}>
  <header class="panel-head">
    <div class="head-left">
      {#if index}<span class="index">{index}</span>{/if}
      <h2>{title}</h2>
    </div>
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
    border: 1px solid var(--outline);
    background: var(--surface);
  }

  .panel-head {
    display: flex;
    align-items: center;
    justify-content: space-between;
    flex-wrap: wrap;
    gap: 0.5rem;
    padding: 0.5rem 0.9rem;
    border-bottom: 1px solid var(--outline-variant);
    background: var(--surface-low);
  }

  .head-left {
    display: flex;
    align-items: baseline;
    gap: 0.6rem;
    min-width: 0;
  }

  .index {
    font-family: var(--font-mono);
    font-size: 10px;
    font-weight: 600;
    color: var(--focus-ink);
  }

  h2 {
    margin: 0;
    font-family: var(--font-mono);
    font-size: 11px;
    font-weight: 600;
    letter-spacing: 0.1em;
    text-transform: uppercase;
    color: var(--on-surface);
  }

  .head-aside {
    display: flex;
    align-items: center;
    gap: 0.5rem;
  }

  .panel-body {
    flex: 1;
    padding: 1rem;
  }

  .accent {
    border-color: var(--primary);
  }

  .accent .panel-head {
    background: var(--accent);
    border-bottom-color: var(--primary);
  }

  .accent .index,
  .accent h2 {
    color: var(--primary);
  }

  .ink {
    border-color: var(--band);
    background: var(--band);
  }

  .ink .panel-head {
    background: var(--band);
    border-bottom-color: var(--on-band-variant);
  }

  .ink .index {
    color: var(--accent);
  }

  .ink h2 {
    color: var(--on-band);
  }

  @media (max-width: 767px) {
    .panel-body {
      padding: 0.75rem;
    }
  }
</style>
