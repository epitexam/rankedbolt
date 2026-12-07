<script lang="ts">
  import { area as d3Area, curveMonotoneX, line as d3Line } from "d3-shape";

  let {
    points,
    height = 56,
  }: {
    points: number[];
    height?: number;
  } = $props();

  let plot = $state<HTMLElement | null>(null);
  let width = $state(0);

  const pad = 5;

  const yMax = $derived(Math.max(...points) * 1.1 || 1);
  const plotHeight = $derived(height - pad * 2);

  const coords = $derived.by(() => {
    if (width === 0) return [];
    const step = points.length > 1 ? (width - pad * 2) / (points.length - 1) : 0;
    return points.map((value, i) => ({
      x: pad + i * step,
      y: pad + (1 - value / yMax) * plotHeight,
      value,
    }));
  });

  const linePath = $derived(
    d3Line<{ x: number; y: number }>()
      .x((c) => c.x)
      .y((c) => c.y)
      .curve(curveMonotoneX)(coords) ?? "",
  );

  const areaPath = $derived(
    d3Area<{ x: number; y: number }>()
      .x((c) => c.x)
      .y1((c) => c.y)
      .y0(pad + plotHeight)
      .curve(curveMonotoneX)(coords) ?? "",
  );

  const last = $derived(coords[coords.length - 1]);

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

<div class="spark" bind:this={plot} style:height="{height}px">
  {#if width > 0}
    <svg viewBox="0 0 {width} {height}" width={width} height={height} role="img" aria-label="Score trend">
      <line class="grid" x1={0} x2={width} y1={pad + plotHeight * 0.5} y2={pad + plotHeight * 0.5} />
      <path class="area" d={areaPath} />
      <line class="baseline" x1={0} x2={width} y1={pad + plotHeight} y2={pad + plotHeight} />
      <path class="line" d={linePath} pathLength={1} />
      {#each coords as c, i (i)}
        {#if i < coords.length - 1}
          <circle class="node" cx={c.x} cy={c.y} r="2.5" />
        {/if}
      {/each}
      {#if last}
        <circle class="node end" cx={last.x} cy={last.y} r="3.5" />
      {/if}
    </svg>
  {/if}
</div>

<style>
  .spark {
    position: relative;
    min-height: 0;
  }

  svg {
    display: block;
  }

  .grid {
    stroke: rgb(248 248 244 / 18%);
    stroke-width: 1;
    stroke-dasharray: 2 4;
  }

  .baseline {
    stroke: rgb(248 248 244 / 35%);
    stroke-width: 1;
  }

  .area {
    fill: rgb(220 228 192 / 18%);
    animation: spark-fade 400ms ease-out 200ms both;
  }

  .line {
    fill: none;
    stroke: currentColor;
    stroke-width: 2.5;
    stroke-dasharray: 1;
    animation: spark-draw 500ms ease-out 100ms both;
  }

  @keyframes spark-draw {
    from {
      stroke-dashoffset: 1;
    }

    to {
      stroke-dashoffset: 0;
    }
  }

  @keyframes spark-fade {
    from {
      opacity: 0;
    }

    to {
      opacity: 1;
    }
  }

  .node {
    fill: var(--band);
    stroke: currentColor;
    stroke-width: 1.5;
  }

  .node.end {
    fill: currentColor;
  }
</style>
