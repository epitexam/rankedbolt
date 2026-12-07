<script lang="ts">
  type Shade = 0 | 1 | 2 | 3;

  let {
    matrix,
    legend,
    rowLabels,
    colLabels,
  }: {
    matrix: number[][];
    legend?: { label: string; shade: Shade }[];
    rowLabels?: string[];
    colLabels?: string[];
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
  {#if colLabels}
    <div class="row cols">
      {#if rowLabels}<span class="row-label"></span>{/if}
      {#each colLabels as label, ci (ci)}
        <span class="col-label">{label}</span>
      {/each}
    </div>
  {/if}
  {#each matrix as row, y (y)}
    <div class="row">
      {#if rowLabels}<span class="row-label">{rowLabels[y]}</span>{/if}
      {#each row as shade, x (x)}
        <span class="cell s{clamp(shade)}" style:--i={y * row.length + x}></span>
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
    font-weight: 500;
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
  }

  .heatmap {
    display: flex;
    flex-direction: column;
    flex: 1;
    min-height: 0;
    max-width: 720px;
    gap: 4px;
  }

  .row {
    display: flex;
    flex: 1;
    min-height: 0;
    gap: 4px;
  }

  .row.cols {
    flex: none;
  }

  .col-label {
    flex: 1;
    text-align: center;
    font-family: var(--font-mono);
    font-size: 11px;
    font-weight: 500;
    letter-spacing: 0.04em;
    color: var(--on-surface-variant);
  }

  .row-label {
    display: inline-flex;
    align-items: center;
    justify-content: flex-end;
    flex: none;
    width: 3.2rem;
    font-family: var(--font-mono);
    font-size: 11px;
    font-weight: 500;
    letter-spacing: 0.04em;
    color: var(--on-surface-variant);
  }

  .cell {
    flex: 1;
    min-height: 14px;
    transition: box-shadow 120ms ease-out;
    animation: cell-in 200ms ease-out both;
    animation-delay: calc(min(var(--i), 24) * 16ms);
  }

  @keyframes cell-in {
    from {
      opacity: 0;
    }

    to {
      opacity: 1;
    }
  }

  .cell:hover {
    box-shadow: inset 0 0 0 1.5px var(--primary);
  }

  .s0 {
    background: #fcfcfc;
  }

  .s1 {
    background: #c0c8b0;
  }

  .s2 {
    background: #546437;
  }

  .s3 {
    background: #243414;
  }
</style>
