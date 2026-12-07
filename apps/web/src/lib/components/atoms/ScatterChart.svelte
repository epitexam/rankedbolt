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

  .plot :global(circle) {
    transform-box: fill-box;
    transform-origin: center;
    animation: point-in 200ms ease-out both;
  }

  .plot :global(circle:nth-of-type(2)) {
    animation-delay: 40ms;
  }

  .plot :global(circle:nth-of-type(3)) {
    animation-delay: 80ms;
  }

  .plot :global(circle:nth-of-type(4)) {
    animation-delay: 120ms;
  }

  .plot :global(circle:nth-of-type(5)) {
    animation-delay: 160ms;
  }

  .plot :global(circle:nth-of-type(n + 6)) {
    animation-delay: 200ms;
  }

  @keyframes point-in {
    from {
      opacity: 0;
      transform: scale(0.4);
    }

    to {
      opacity: 1;
      transform: scale(1);
    }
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
    font-weight: 500;
    letter-spacing: 0.06em;
    text-transform: uppercase;
    color: var(--on-surface-variant);
  }
</style>
