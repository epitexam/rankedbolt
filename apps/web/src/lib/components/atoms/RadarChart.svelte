<script lang="ts">
  let {
    axes,
    max = 100,
  }: {
    axes: { label: string; company: number; sector: number }[];
    max?: number;
  } = $props();

  const size = 280;
  const center = size / 2;
  const radius = 104;

  const angleAt = (index: number): number =>
    (Math.PI * 2 * index) / axes.length - Math.PI / 2;

  const pointAt = (index: number, value: number): [number, number] => {
    const distance = (Math.min(max, Math.max(0, value)) / max) * radius;
    return [
      center + distance * Math.cos(angleAt(index)),
      center + distance * Math.sin(angleAt(index)),
    ];
  };

  const polygonFor = (series: "company" | "sector"): string =>
    axes.map((axis, index) => pointAt(index, axis[series]).join(",")).join(" ");

  const rings = [0.25, 0.5, 0.75, 1];

  const ringPoints = (ratio: number): string =>
    axes.map((_, index) => pointAt(index, max * ratio).join(",")).join(" ");

  const labelPosition = (
    index: number,
  ): { x: number; y: number; anchor: "start" | "middle" | "end" } => {
    const angle = angleAt(index);
    const cosine = Math.cos(angle);
    return {
      x: center + (radius + 26) * cosine,
      y: center + (radius + 26) * Math.sin(angle),
      anchor: cosine > 0.35 ? "start" : cosine < -0.35 ? "end" : "middle",
    };
  };
</script>

<div class="radar">
  <svg viewBox="0 0 {size} {size}" role="img" aria-label="Radar chart">
    {#each rings as ratio, ri (ratio)}
      <polygon class="ring" points={ringPoints(ratio)} style:--i={ri} />
    {/each}
    {#each axes as axis, index (axis.label)}
      {@const [x, y] = pointAt(index, max)}
      <line class="axis" x1={center} y1={center} x2={x} y2={y} />
    {/each}
    <polygon class="sector" points={polygonFor("sector")} />
    <polygon class="company" points={polygonFor("company")} style:--i={0} />
    {#each axes as axis, index (axis.label)}
      {@const position = labelPosition(index)}
      <text
        class="axis-label"
        x={position.x}
        y={position.y}
        text-anchor={position.anchor}
        dominant-baseline="middle"
      >
        {axis.label}
      </text>
    {/each}
  </svg>
</div>

<style>
  .radar {
    display: flex;
    justify-content: center;
  }

  svg {
    width: min(100%, 420px);
  }

  .ring {
    fill: none;
    stroke: var(--outline-variant);
    stroke-width: 1;
    animation: fade-in 200ms ease-out both;
    animation-delay: calc(var(--i) * 60ms);
  }

  .axis {
    stroke: var(--outline-variant);
    stroke-width: 1;
    animation: fade-in 200ms ease-out 180ms both;
  }

  .sector {
    fill: rgb(92 98 87 / 14%);
    stroke: var(--on-surface-variant);
    stroke-width: 1.5;
    stroke-dasharray: 4 3;
    transform-box: fill-box;
    transform-origin: center;
    animation: shape-in 300ms cubic-bezier(0.2, 0, 0, 1) 250ms both;
  }

  .company {
    fill: rgb(37 55 22 / 12%);
    stroke: var(--primary);
    stroke-width: 2;
    transform-box: fill-box;
    transform-origin: center;
    animation: shape-in 300ms cubic-bezier(0.2, 0, 0, 1) 350ms both;
  }

  @keyframes fade-in {
    from {
      opacity: 0;
    }

    to {
      opacity: 1;
    }
  }

  @keyframes shape-in {
    from {
      opacity: 0;
      transform: scale(0.5);
    }

    to {
      opacity: 1;
      transform: scale(1);
    }
  }

  .axis-label {
    font-family: var(--font-mono);
    font-size: 11px;
    font-weight: 500;
    letter-spacing: 0.08em;
    fill: var(--on-surface-variant);
  }
</style>
