<script lang="ts">
  import { Points, Chart, Svg } from "layerchart";

  let {
    points,
    xLabel,
    yLabel,
    domain,
  }: {
    points: { x: number; y: number }[];
    xLabel: string;
    yLabel: string;
    domain: [number, number];
  } = $props();
</script>

<div class="scatter">
  <div class="plot">
    <Chart data={points} x="x" y="y" xDomain={domain} yDomain={domain} padding={0}>
      <Svg>
        <Points r={4} fill="var(--primary)" stroke="var(--primary)" strokeWidth={0.5} />
      </Svg>
    </Chart>
  </div>
  <div class="axis-labels">
    <span>{yLabel}</span>
    <span>{xLabel}</span>
  </div>
</div>

<style>
  .scatter {
    display: flex;
    flex-direction: column;
    flex: 1;
    min-height: 0;
    gap: 0.4rem;
  }

  .plot {
    flex: 1;
    min-height: 320px;
  }

  .axis-labels {
    display: flex;
    justify-content: space-between;
    font-family: var(--font-mono);
    font-size: 11px;
    font-weight: 600;
    letter-spacing: 0.06em;
    text-transform: uppercase;
    color: var(--on-surface-variant);
  }
</style>
