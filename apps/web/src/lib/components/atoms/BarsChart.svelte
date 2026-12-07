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

  .plot :global(rect) {
    transform-box: fill-box;
    transform-origin: bottom;
    animation: bar-in 300ms cubic-bezier(0.2, 0, 0, 1) both;
  }

  .plot :global(rect:nth-of-type(2)) {
    animation-delay: 45ms;
  }

  .plot :global(rect:nth-of-type(3)) {
    animation-delay: 90ms;
  }

  .plot :global(rect:nth-of-type(4)) {
    animation-delay: 135ms;
  }

  .plot :global(rect:nth-of-type(5)) {
    animation-delay: 180ms;
  }

  .plot :global(rect:nth-of-type(n + 6)) {
    animation-delay: 225ms;
  }

  @keyframes bar-in {
    from {
      opacity: 0;
      transform: scaleY(0.3);
    }

    to {
      opacity: 1;
      transform: scaleY(1);
    }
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
