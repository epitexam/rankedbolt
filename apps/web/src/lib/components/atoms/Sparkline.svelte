<script lang="ts">
  let {
    points,
    height = 56,
  }: {
    points: number[];
    height?: number;
  } = $props();

  const width = 240;
  const pad = 4;

  const coords = $derived.by(() => {
    const min = Math.min(...points);
    const max = Math.max(...points);
    const range = max - min || 1;
    const step = points.length > 1 ? (width - pad * 2) / (points.length - 1) : 0;
    return points.map(
      (value, i) =>
        [
          (pad + i * step).toFixed(1),
          (height - pad - ((value - min) / range) * (height - pad * 2)).toFixed(1),
        ] as const,
    );
  });

  const last = $derived(coords[coords.length - 1]);
</script>

<svg
  class="spark"
  viewBox="0 0 {width} {height}"
  style:height="{height}px"
  preserveAspectRatio="none"
  role="img"
  aria-label="Score trend"
>
  <polyline
    vector-effect="non-scaling-stroke"
    points={coords.map(([x, y]) => `${x},${y}`).join(" ")}
  />
  <circle cx={Number(last[0])} cy={Number(last[1])} r="3" />
</svg>

<style>
  .spark {
    display: block;
    width: 100%;
    color: currentColor;
  }

  polyline {
    fill: none;
    stroke: currentColor;
    stroke-width: 2;
  }

  circle {
    fill: var(--canvas-base);
    stroke: currentColor;
    stroke-width: 2;
  }
</style>
