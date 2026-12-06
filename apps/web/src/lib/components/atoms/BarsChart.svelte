<script lang="ts">
  import { scaleBand } from "d3-scale";
  import { Bars, Chart, Svg } from "layerchart";

  let {
    items,
    max = 100,
  }: {
    items: { label: string; value: number }[];
    max?: number;
  } = $props();

  const data = $derived(items.map((item, i) => ({ ...item, i })));
</script>

<div class="bars">
  <div class="plot">
    <Chart
      {data}
      x="i"
      y="value"
      xScale={scaleBand().padding(0.2)}
      yDomain={[0, max]}
      padding={0}
    >
      <Svg>
        <Bars fill="var(--surface-low)" rounded="all" radius={2} />
        <Bars fill="var(--primary)" rounded="edge" radius={2} />
      </Svg>
    </Chart>
  </div>
  <div class="labels">
    {#each items as item, i (i)}
      <span>{item.label}</span>
    {/each}
  </div>
</div>

<style>
  .bars {
    display: flex;
    flex-direction: column;
    flex: 1;
    min-height: 0;
    gap: 0.3rem;
  }

  .plot {
    flex: 1;
    min-height: 240px;
  }

  .labels {
    display: flex;
    justify-content: space-around;
    font-family: var(--font-mono);
    font-size: 11px;
    font-weight: 500;
    letter-spacing: 0.06em;
    text-transform: uppercase;
    color: var(--on-surface-variant);
  }

  @media (max-width: 767px) {
    .plot {
      min-height: 90px;
    }
  }
</style>
