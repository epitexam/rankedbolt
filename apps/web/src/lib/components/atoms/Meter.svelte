<script lang="ts">
  let {
    label,
    value,
    caption,
    tone = "default",
  }: {
    label: string;
    value: number;
    caption?: string;
    tone?: "default" | "high" | "caution";
  } = $props();

  const SEGMENTS = 20;
  const segments = Array.from({ length: SEGMENTS }, (_, i) => i);
  const filled = $derived(
    Math.round((Math.min(100, Math.max(0, value)) / 100) * SEGMENTS),
  );
</script>

<div class="meter">
  <div class="row-head">
    <span class="label">{label}</span>
    {#if caption}<span class="caption">{caption}</span>{/if}
  </div>
  <div class="row-body">
    <span class="swatch {tone}"></span>
    <div class="track" role="img" aria-label="{label}: {value}% of 100%">
      {#each segments as i (i)}
        <span class="segment" class:filled={i < filled} style:--i={i}></span>
      {/each}
    </div>
  </div>
</div>

<style>
  .meter {
    display: flex;
    flex-direction: column;
    gap: 0.35rem;
  }

  .row-head {
    display: flex;
    align-items: baseline;
    justify-content: space-between;
    gap: 0.5rem;
  }

  .label {
    font-family: var(--font-mono);
    font-size: 13px;
    font-weight: 500;
    letter-spacing: 0.03em;
    text-transform: uppercase;
    color: var(--on-surface);
  }

  .caption {
    font-family: var(--font-mono);
    font-size: 12px;
    font-weight: 400;
    letter-spacing: 0.03em;
    text-transform: uppercase;
    color: var(--on-surface-variant);
  }

  .row-body {
    display: flex;
    align-items: center;
    gap: 0.5rem;
  }

  .swatch {
    width: 8px;
    height: 8px;
    flex: none;
    background: var(--primary);
  }

  .swatch.high {
    background: var(--error);
  }

  .swatch.caution {
    background: var(--caution);
  }

  .track {
    display: flex;
    flex: 1;
    align-items: stretch;
    gap: 2px;
    height: 14px;
  }

  .segment {
    flex: 1;
    background: rgb(192 200 176 / 40%);
    transition: background-color 120ms ease-out;
    animation: segment-in 200ms cubic-bezier(0.2, 0, 0, 1) both;
    animation-delay: calc(var(--i) * 14ms);
  }

  @keyframes segment-in {
    from {
      opacity: 0;
      transform: scaleY(0.3);
    }

    to {
      opacity: 1;
      transform: scaleY(1);
    }
  }

  .segment.filled {
    background: var(--primary);
  }
</style>
