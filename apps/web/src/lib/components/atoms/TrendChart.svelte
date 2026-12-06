<script lang="ts">
  import { area as d3Area, curveMonotoneX, line as d3Line } from "d3-shape";

  let {
    points,
    labels,
  }: {
    points: number[];
    labels?: string[];
  } = $props();

  let plot = $state<HTMLElement | null>(null);
  let width = $state(0);
  let height = $state(0);

  const padX = 36;
  const padY = 14;

  const yMin = $derived(Math.min(...points));
  const yMax = $derived(Math.max(...points));
  const span = $derived(yMax - yMin || 1);
  const lo = $derived(yMin - span * 0.08);
  const hi = $derived(yMax + span * 0.08);

  const coords = $derived.by(() => {
    if (width === 0 || height === 0) return [];

    const plotHeight = height - padY * 2;
    const step = points.length > 1 ? (width - padX * 2) / (points.length - 1) : 0;
    return points.map((value, i) => ({
      x: padX + i * step,
      y: padY + (1 - (value - lo) / (hi - lo)) * plotHeight,
      value,
    }));
  });

  const linePath = $derived(
    d3Line<{ x: number; y: number }>()
      .x((c) => c.x)
      .y((c) => c.y)
      .curve(curveMonotoneX)(coords) ?? "",
  );

  const baselineY = $derived(height - padY);

  const areaPath = $derived(
    d3Area<{ x: number; y: number }>()
      .x((c) => c.x)
      .y1((c) => c.y)
      .y0(baselineY)
      .curve(curveMonotoneX)(coords) ?? "",
  );

  const last = $derived(coords[coords.length - 1]);
  const gridLevels = $derived([0, 1 / 3, 2 / 3, 1]);
  const chipLeft = $derived(last ? Math.min(Math.max(last.x, 34), width - 34) : 0);

  function measure() {
    if (!plot) return;

    width = plot.clientWidth;
    height = plot.clientHeight;
  }

  $effect(() => {
    if (!plot) return;

    const observer = new ResizeObserver(measure);
    observer.observe(plot);
    measure();

    return () => observer.disconnect();
  });
</script>

<div class="trend">
  <div class="plot" bind:this={plot}>
    {#if width > 0 && height > 0}
      <svg viewBox="0 0 {width} {height}" width={width} height={height} role="img" aria-label="Trend chart">
        {#each gridLevels as level (level)}
          <line
            class="grid"
            x1={0}
            x2={width}
            y1={padY + level * (height - padY * 2)}
            y2={padY + level * (height - padY * 2)}
          />
        {/each}
        <path class="area" d={areaPath} />
        <line class="baseline" x1={0} x2={width} y1={baselineY} y2={baselineY} />
        <path class="line" d={linePath} />
        {#each coords as c, i (i)}
          {#if i < coords.length - 1}
            <circle class="node" cx={c.x} cy={c.y} r="3" />
          {/if}
        {/each}
        {#if last}
          <circle class="node end" cx={last.x} cy={last.y} r="4" />
        {/if}
      </svg>
      {#if last}
        <span class="readout" style:left="{chipLeft}px" style:top="{Math.max(last.y - 30, 0)}px">
          {Math.round(last.value)}
        </span>
      {/if}
      <span class="axis max">{Math.round(hi)}</span>
      <span class="axis min">{Math.round(lo)}</span>
    {/if}
  </div>
  {#if labels}
    <div class="labels">
      {#each labels as label, i (i)}
        <span>{label}</span>
      {/each}
    </div>
  {/if}
</div>

<style>
  .trend {
    display: flex;
    flex-direction: column;
    flex: 1;
    min-height: 200px;
    gap: 0.4rem;
  }

  .plot {
    position: relative;
    flex: 1;
    min-height: 0;
  }

  .plot svg {
    position: absolute;
    inset: 0;
  }

  .grid {
    stroke: var(--outline-variant);
    stroke-width: 1;
    stroke-dasharray: 2 4;
  }

  .baseline {
    stroke: var(--outline);
    stroke-width: 2;
  }

  .area {
    fill: rgb(220 228 192 / 35%);
  }

  .line {
    fill: none;
    stroke: var(--primary);
    stroke-width: 2.5;
  }

  .node {
    fill: var(--surface-container);
    stroke: var(--primary);
    stroke-width: 1.5;
  }

  .node.end {
    fill: var(--primary);
  }

  .readout {
    position: absolute;
    padding: 0.15rem 0.45rem;
    background: var(--primary);
    font-family: var(--font-mono);
    font-size: 11px;
    font-weight: 500;
    line-height: 1;
    transform: translateX(-50%);
    color: var(--on-primary);
  }

  .axis {
    position: absolute;
    left: 0;
    font-family: var(--font-mono);
    font-size: 11px;
    letter-spacing: 0.06em;
    text-transform: uppercase;
    color: var(--on-surface-variant);
  }

  .axis.max {
    top: 0;
  }

  .axis.min {
    bottom: 0;
  }

  .labels {
    display: flex;
    justify-content: space-between;
    font-family: var(--font-mono);
    font-size: 11px;
    letter-spacing: 0.06em;
    text-transform: uppercase;
    color: var(--on-surface-variant);
  }
</style>
