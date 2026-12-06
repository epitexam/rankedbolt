<script lang="ts">
  let {
    points,
    height = 56,
  }: {
    points: number[];
    height?: number;
  } = $props();

  const width = 240;

  const coords = $derived.by(() => {
    const min = Math.min(...points);
    const max = Math.max(...points);
    const range = max - min || 1;
    const step = points.length > 1 ? width / (points.length - 1) : 0;
    return points.map(
      (value, i) =>
        [
          (i * step).toFixed(1),
          (height - 4 - ((value - min) / range) * (height - 8)).toFixed(1),
        ] as const,
    );
  });

  const last = $derived(coords[coords.length - 1]);
</script>

<svg
  class="spark"
  viewBox="0 0 {width} {height}"
  preserveAspectRatio="none"
  role="img"
  aria-label="Score trend"
>
  <polyline points={coords.map(([x, y]) => `${x},${y}`).join(" ")} />
  <rect x={Number(last[0]) - 3} y={Number(last[1]) - 3} width="6" height="6" />
</svg>

<style>
  .spark {
    display: block;
    width: 100%;
    height: auto;
    color: currentColor;
  }

  polyline {
    fill: none;
    stroke: currentColor;
    stroke-width: 2;
  }

  rect {
    fill: currentColor;
  }
</style>
