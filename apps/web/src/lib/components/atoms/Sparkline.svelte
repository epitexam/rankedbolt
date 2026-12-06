<script lang="ts">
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
    coords.map((c, i) => `${i === 0 ? "M" : "L"}${c.x.toFixed(1)} ${c.y.toFixed(1)}`).join(" "),
  );

  const areaPath = $derived.by(() => {
    if (coords.length === 0) return "";
    const baseline = pad + plotHeight;
    const first = coords[0];
    const last = coords[coords.length - 1];
    return `M${first.x.toFixed(1)} ${baseline} ${coords
      .map((c) => `L${c.x.toFixed(1)} ${c.y.toFixed(1)}`)
      .join(" ")} L${last.x.toFixed(1)} ${baseline} Z`;
  });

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
      <path class="line" d={linePath} />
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

  .area {
    fill: rgb(220 228 192 / 12%);
  }

  .line {
    fill: none;
    stroke: currentColor;
    stroke-width: 2;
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
