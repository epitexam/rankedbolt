<script lang="ts">
  import type { Snippet } from "svelte";
  import BrandHeader from "../components/molecules/BrandHeader.svelte";
  import TerminalFooter from "../components/molecules/TerminalFooter.svelte";

  let {
    eyebrow,
    title,
    subtitle,
    children,
  }: {
    eyebrow: string;
    title: string;
    subtitle: string;
    children: Snippet;
  } = $props();
</script>

<main class="canvas">
  <section class="terminal" aria-label={title}>
    <BrandHeader />
    <div class="terminal-body">
      <p class="eyebrow">— {eyebrow} —</p>
      <h1>{title}</h1>
      <p class="subtitle">{subtitle}</p>
      {@render children()}
    </div>
    <TerminalFooter />
  </section>
  <p class="canvas-caption">TERMINAL SÉCURISÉ RANKED-BOLT <span>•</span> NODE EU-WEST-01</p>
</main>

<style>
  .canvas {
    min-height: 100vh;
    display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: center;
    gap: 2.5rem;
    padding: 3rem 1.25rem;
  }

  .terminal {
    width: min(100%, 680px);
    background: var(--surface);
    border: 1px solid var(--outline-variant);
    border-radius: var(--radius-lg);
    overflow: hidden;
    box-shadow: 0 12px 32px rgb(29 35 28 / 10%);
  }

  .terminal-body {
    padding: 2.5rem 3rem 2rem;
    text-align: center;
  }

  .eyebrow {
    margin: 0 0 0.75rem;
    font-family: var(--font-mono);
    font-size: 13px;
    letter-spacing: 0.1em;
    color: var(--on-surface-variant);
    text-transform: uppercase;
  }

  h1 {
    margin: 0 0 0.5rem;
    font-family: var(--font-display);
    font-size: 36px;
    line-height: 40px;
    font-weight: 700;
    letter-spacing: -0.02em;
  }

  .subtitle {
    margin: 0 0 2rem;
    font-size: 16px;
    line-height: 22px;
    color: var(--on-surface-variant);
  }

  .canvas-caption {
    margin: 0;
    font-family: var(--font-mono);
    font-size: 12px;
    letter-spacing: 0.12em;
    color: var(--on-surface-variant);
    text-align: center;
    text-transform: uppercase;
  }

  .canvas-caption span {
    color: var(--focus-ink);
  }

  @media (max-width: 1023px) {
    .terminal-body {
      padding: 2rem 2rem 1.75rem;
    }
  }

  @media (max-width: 767px) {
    .canvas {
      gap: 1.5rem;
      padding: 1rem;
    }

    .terminal-body {
      padding: 1.5rem 1rem 1rem;
    }

    .eyebrow {
      font-size: 11px;
    }

    h1 {
      font-size: 28px;
      line-height: 32px;
    }

    .subtitle {
      font-size: 14px;
      margin-bottom: 1.25rem;
    }

    .canvas-caption {
      font-size: 11px;
    }
  }
</style>
