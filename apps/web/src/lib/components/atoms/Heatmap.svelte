<script lang="ts">
  type Shade = 0 | 1 | 2 | 3;

  let {
    matrix,
    legend,
    rowLabels,
  }: {
    matrix: number[][];
    legend?: { label: string; shade: Shade }[];
    rowLabels?: string[];
  } = $props();

  const clamp = (value: number): Shade =>
    (Math.min(3, Math.max(0, Math.trunc(value))) as Shade);
</script>

{#if legend}
  <div class="legend">
    {#each legend as item (item.label)}
      <span class="legend-item">
        <span class="swatch s{item.shade}"></span>
        {item.label}
      </span>
    {/each}
  </div>
{/if}

<div class="heatmap" role="img" aria-label="Heatmap">
  {#each matrix as row, y (y)}
    <div class="row">
      {#if rowLabels}<span class="row-label">{rowLabels[y]}</span>{/if}
      {#each row as shade, x (x)}
        <span class="cell s{clamp(shade)}"></span>
      {/each}
    </div>
  {/each}
</div>

<style>
  .legend {
    display: flex;
    flex-wrap: wrap;
    gap: 0.75rem;
    margin-bottom: 0.75rem;
  }

  .legend-item {
    display: inline-flex;
    align-items: center;
    gap: 0.35rem;
    font-family: var(--font-mono);
    font-size: 12px;
    font-weight: 600;
    letter-spacing: 0.06em;
    text-transform: uppercase;
    color: var(--on-surface-variant);
  }

  .swatch,
  .cell {
    display: inline-block;
  }

  .swatch {
    width: 12px;
    height: 12px;
    border-radius: 2px;
  }

  .heatmap {
    display: flex;
    flex-direction: column;
    flex: 1;
    min-height: 0;
    gap: 4px;
  }

  .row {
    display: flex;
    flex: 1;
    min-height: 0;
    gap: 4px;
  }

  .row-label {
    display: inline-flex;
    align-items: center;
    justify-content: flex-end;
    flex: none;
    width: 3.2rem;
    font-family: var(--font-mono);
    font-size: 11px;
    font-weight: 600;
    letter-spacing: 0.04em;
    color: var(--on-surface-variant);
  }

  .cell {
    flex: 1;
    aspect-ratio: 1;
    border-radius: 2px;
  }

  .s0 {
    background: #edf0e2;
  }

  .s1 {
    background: #c9d4a8;
  }

  .s2 {
    background: #6e7853;
  }

  .s3 {
    background: #253716;
  }
</style>
