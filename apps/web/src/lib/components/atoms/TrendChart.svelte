<script lang="ts">
  let {
    points,
    labels,
  }: {
    points: number[];
    labels?: string[];
  } = $props();
</script>

<div class="trend">
  <svg viewBox="0 0 100 40" preserveAspectRatio="none" role="img" aria-label="Trend">
    <polyline
      class="line"
      points={points.map((p, i) => `${(i / (points.length - 1)) * 100},${40 - p * 0.9}`).join(" ")}
    />
    {#each points as p, i (i)}
      <circle class="dot" cx={(i / (points.length - 1)) * 100} cy={40 - p * 0.9} r="1.4" />
    {/each}
  </svg>
  {#if labels}
    <div class="labels">
      {#each labels as label (label)}
        <span>{label}</span>
      {/each}
    </div>
  {/if}
</div>

<style>
  .trend {
    display: flex;
    flex-direction: column;
    gap: 0.4rem;
  }

  svg {
    width: 100%;
    height: 90px;
  }

  .line {
    fill: none;
    stroke: var(--primary);
    stroke-width: 1.2;
  }

  .dot {
    fill: var(--accent);
    stroke: var(--primary);
    stroke-width: 0.8;
  }

  .labels {
    display: flex;
    justify-content: space-between;
    font-family: var(--font-body);
    font-size: 9px;
    letter-spacing: 0.06em;
    text-transform: uppercase;
    color: var(--on-surface-variant);
  }
</style>
