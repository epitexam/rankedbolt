<script lang="ts">
  import { curveLinear } from "d3-shape";
  import { Chart, Points, Spline, Svg } from "layerchart";

  let {
    points,
    labels,
  }: {
    points: number[];
    labels?: string[];
  } = $props();

  const data = $derived(points.map((value, i) => ({ i, value })));
  const yMax = $derived(Math.max(...points) * 1.25);
</script>

<div class="trend">
  <div class="plot">
    <Chart
      {data}
      x="i"
      y="value"
      xDomain={[0, points.length - 1]}
      yDomain={[0, yMax]}
      padding={0}
    >
      <Svg>
        <Spline curve={curveLinear} stroke="var(--primary)" strokeWidth={2} />
        <Points
          r={3}
          fill="var(--accent)"
          stroke="var(--primary)"
          strokeWidth={1}
        />
      </Svg>
    </Chart>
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

  .plot {
    flex: 1;
    min-height: 210px;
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
