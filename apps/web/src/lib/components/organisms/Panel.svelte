<script lang="ts">
  import type { Snippet } from "svelte";

  let {
    title,
    index,
    count,
    aside,
    tone = "paper",
    scroll,
    children,
  }: {
    title: string;
    index?: string;
    count?: string;
    aside?: Snippet;
    tone?: "paper" | "ink" | "sage";
    scroll?: string;
    children: Snippet;
  } = $props();

  let body = $state<HTMLElement | null>(null);
  let expanded = $state(false);
  let overflowing = $state(false);

  const cappedHeight = $derived(scroll ? `min(${scroll}, 60vh)` : undefined);

  function measure() {
    if (!body || !scroll || expanded) {
      overflowing = false;
      return;
    }

    overflowing = body.scrollHeight > body.clientHeight + 2;
  }

  $effect(() => {
    if (!body || !scroll) return;

    let cancelled = false;
    const observer = new ResizeObserver(measure);
    observer.observe(body);
    window.addEventListener("resize", measure);
    document.fonts?.ready.then(() => {
      if (!cancelled) measure();
    });

    return () => {
      cancelled = true;
      observer.disconnect();
      window.removeEventListener("resize", measure);
    };
  });
</script>

<section class="panel {tone}" aria-label={title}>
  <header class="panel-head">
    {#if index}<span class="index">[{index}]</span>{/if}
    <h2>{title}</h2>
    {#if count}<span class="count">{count}</span>{/if}
    {#if aside}
      <div class="head-aside">{@render aside()}</div>
    {/if}
  </header>
  <div
    bind:this={body}
    class="panel-body"
    class:scrollable={scroll !== undefined && !expanded}
    style={!scroll || expanded ? undefined : `max-height: ${cappedHeight}`}
  >
    {@render children()}
  </div>
  {#if scroll && (overflowing || expanded)}
    <button
      class="expand"
      type="button"
      aria-expanded={expanded}
      onclick={() => (expanded = !expanded)}
    >
      {expanded ? "[ SHOW LESS ]" : "[ SHOW ALL ]"}
    </button>
  {/if}
</section>

<style>
  .panel {
    position: relative;
    display: flex;
    flex-direction: column;
    border: 1px dashed var(--outline-variant);
    background: var(--surface-highest);
    color: var(--on-surface);
    overflow: hidden;
    animation: panel-in 200ms cubic-bezier(0.2, 0, 0, 1) both;
  }

  .panel::before,
  .panel::after {
    content: "";
    position: absolute;
    width: 9px;
    height: 9px;
    pointer-events: none;
  }

  .panel::before {
    top: 0;
    left: 0;
    border-top: 2px solid var(--outline);
    border-left: 2px solid var(--outline);
  }

  .panel::after {
    right: 0;
    bottom: 0;
    border-right: 2px solid var(--outline);
    border-bottom: 2px solid var(--outline);
  }

  .index {
    padding: 0.2rem 0.45rem;
    background: var(--primary);
    font-family: var(--font-mono);
    font-size: 10px;
    font-weight: 500;
    letter-spacing: 0.1em;
    color: var(--on-primary);
  }

  @keyframes panel-in {
    from {
      opacity: 0;
      transform: translateY(8px);
    }

    to {
      opacity: 1;
      transform: translateY(0);
    }
  }

  .panel-head {
    position: relative;
    display: flex;
    flex-wrap: wrap;
    align-items: center;
    gap: 0.6rem;
    padding: 1rem 1.1rem 0.7rem;
    border-bottom: 1px solid var(--outline);
  }

  .panel-head::after {
    content: "";
    position: absolute;
    bottom: -3px;
    left: 1.1rem;
    width: 72px;
    height: 5px;
    background: repeating-linear-gradient(90deg, var(--outline) 0 1px, transparent 1px 7px);
  }

  h2 {
    margin: 0;
    font-family: var(--font-mono);
    font-size: 12px;
    font-weight: 500;
    letter-spacing: 0.05em;
    text-transform: uppercase;
    color: var(--on-surface);
  }

  .count {
    font-family: var(--font-display);
    font-size: 24px;
    font-weight: 500;
    line-height: 1;
    color: var(--on-surface);
  }

  .head-aside {
    display: flex;
    align-items: center;
    gap: 0.5rem;
    margin-left: auto;
  }

  .panel-body {
    display: flex;
    flex-direction: column;
    flex: 1;
    min-height: 0;
    padding: 1rem 1.1rem 1.2rem;
  }

  .panel-body.scrollable {
    overflow-y: auto;
  }

  .expand {
    padding: 0.55rem 1.1rem;
    border-top: 1px dashed var(--outline-variant);
    background: transparent;
    font-family: var(--font-mono);
    font-size: 11px;
    font-weight: 500;
    letter-spacing: 0.1em;
    text-transform: uppercase;
    text-align: left;
    color: var(--on-surface-variant);
    transition: color 120ms linear;
  }

  .expand:hover {
    color: var(--primary);
  }

  .ink .expand {
    color: var(--on-band-variant);
  }

  .ink .expand:hover {
    color: var(--accent);
  }

  .ink {
    border: 1px solid var(--band);
    background: var(--band);
    --on-surface: var(--on-band);
    --on-surface-variant: var(--on-band-variant);
    --outline: rgb(248 248 244 / 35%);
    --outline-variant: rgb(248 248 244 / 30%);
    --surface-container: rgb(248 248 244 / 10%);
  }

  .ink h2 {
    color: var(--on-band);
  }

  .ink .count {
    color: var(--accent);
  }

  .ink .index {
    background: var(--accent);
    color: var(--on-surface);
  }

  .ink::before,
  .ink::after {
    border-color: var(--accent);
  }

  .ink :global(.button.secondary) {
    width: 100%;
    background: transparent;
    border-color: var(--on-band-variant);
    color: var(--on-band);
  }

  .ink :global(.button.secondary:hover) {
    background: rgb(248 248 244 / 12%);
    border-color: var(--on-band);
    color: var(--on-band);
  }

  .sage {
    border-color: var(--outline-variant);
    background: var(--accent-strong);
  }

  @media (max-width: 767px) {
    .panel-head {
      padding: 0.85rem 0.9rem 0.4rem;
    }

    .panel-body {
      padding: 0.4rem 0.9rem 0.95rem;
    }
  }
</style>
