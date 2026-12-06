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
</script>

<div class="meter">
  <div class="row-head">
    <span class="label">{label}</span>
    {#if caption}<span class="caption">{caption}</span>{/if}
  </div>
  <div class="track" role="img" aria-label="{label} : {value}% sur 100%">
    <div class="fill {tone}" style="width: {Math.min(100, Math.max(0, value))}%"></div>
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
    font-weight: 700;
    letter-spacing: 0.06em;
    text-transform: uppercase;
    color: var(--on-surface);
  }

  .caption {
    font-family: var(--font-mono);
    font-size: 12px;
    font-weight: 600;
    letter-spacing: 0.04em;
    text-transform: uppercase;
    color: var(--on-surface-variant);
  }

  .track {
    height: 8px;
    border-radius: var(--radius-pill);
    background: var(--surface-dim);
  }

  .fill {
    height: 100%;
    border-radius: var(--radius-pill);
    background: var(--primary);
  }

  .fill.high {
    background: var(--error);
  }

  .fill.caution {
    background: var(--caution);
  }
</style>
