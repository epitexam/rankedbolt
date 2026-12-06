<script lang="ts">
  let {
    value,
    label,
    tone = "neutral",
  }: {
    value: string;
    label: string;
    tone?: "neutral" | "normal" | "caution" | "high";
  } = $props();
</script>

<div class="stat {tone}">
  <span class="value">{value}</span>
  <span class="label">{label}</span>
</div>

<style>
  .stat {
    display: flex;
    flex-direction: column;
    gap: 0.35rem;
    padding: 0.75rem 0.9rem;
    border-radius: var(--radius-md);
    background: var(--surface-low);
  }

  .value {
    font-family: var(--font-display);
    font-size: 26px;
    font-weight: 700;
    line-height: 1;
    color: var(--on-surface);
  }

  .label {
    font-family: var(--font-body);
    font-size: 10px;
    font-weight: 600;
    letter-spacing: 0.08em;
    text-transform: uppercase;
    color: var(--on-surface-variant);
  }

  .normal {
    background: var(--positive-container);
  }

  .normal .value,
  .normal .label {
    color: var(--positive);
  }

  .caution {
    background: var(--caution-container);
  }

  .caution .value,
  .caution .label {
    color: var(--caution);
  }

  .high {
    background: var(--error-container);
  }

  .high .value,
  .high .label {
    color: var(--error-ink);
  }
</style>
