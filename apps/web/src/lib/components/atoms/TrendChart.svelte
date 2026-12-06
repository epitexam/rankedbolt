<script lang="ts">
  let {
    points,
    labels,
    height = 220,
  }: {
    points: number[];
    labels?: string[];
    height?: number;
  } = $props();

  let plot = $state<HTMLElement | null>(null);
  let width = $state(0);

  const padTop = 14;
  const padBottom = 10;
  const padX = 10;
  const plotHeight = $derived(height - padTop - padBottom);
  const yMax = $derived(Math.max(...points) * 1.1 || 1);

  const coords = $derived.by(() => {
    if (width === 0) return [];
    const step = points.length > 1 ? (width - padX * 2) / (points.length - 1) : 0;
    return points.map((value, i) => {
      const x = padX + i * step;
      const y = padTop + (1 - value / yMax) * plotHeight;
      return { x, y, value };
    });
  });

  const linePath = $derived(
    coords.map((c, i) => `${i === 0 ? "M" : "L"}${c.x.toFixed(1)} ${c.y.toFixed(1)}`).join(" "),
  );

  const areaPath = $derived.by(() => {
    if (coords.length === 0) return "";
    const baseline = padTop + plotHeight;
    const first = coords[0];
    const last = coords[coords.length - 1];
    return `M${first.x.toFixed(1)} ${baseline} ${coords
      .map((c) => `L${c.x.toFixed(1)} ${c.y.toFixed(1)}`)
      .join(" ")} L${last.x.toFixed(1)} ${baseline} Z`;
  });

  const last = $derived(coords[coords.length - 1]);
  const gridLevels = $derived([0.25, 0.5, 0.75]);
  const chipLeft = $derived(last ? Math.min(Math.max(last.x, 34), width - 34) : 0);

  function measure() {
    if (!plot) return;

    width = plot.clientWidth;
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
  <div class="frame" bind:this={plot} style:height="{height}px">
    {#if width > 0}
      <svg class="plot" viewBox="0 0 {width} {height}" width={width} height={height} role="img" aria-label="Trend chart">
        {#each gridLevels as level (level)}
          <line
            class="grid"
            x1={0}
            x2={width}
            y1={padTop + level * plotHeight}
            y2={padTop + level * plotHeight}
          />
        {/each}
        <path class="area" d={areaPath} />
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
        <span class="readout" style:left="{chipLeft}px" style:top="{Math.max(last.y - 30, 2)}px">
          {Math.round(last.value)}
        </span>
      {/if}
      <span class="axis max">{Math.round(yMax)}</span>
      <span class="axis min">0</span>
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
    min-height: 0;
    gap: 0.4rem;
  }

  .frame {
    position: relative;
    border: 1px solid var(--outline-variant);
    background: var(--surface-container);
  }

  .plot {
    display: block;
  }

  .grid {
    stroke: var(--outline-variant);
    stroke-width: 1;
    stroke-dasharray: 2 4;
  }

  .area {
    fill: rgb(220 228 192 / 45%);
  }

  .line {
    fill: none;
    stroke: var(--primary);
    stroke-width: 2;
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
    left: 0.35rem;
    font-family: var(--font-mono);
    font-size: 11px;
    letter-spacing: 0.06em;
    color: var(--on-surface-variant);
  }

  .axis.max {
    top: 0.25rem;
  }

  .axis.min {
    bottom: 0.25rem;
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
