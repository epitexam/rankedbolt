<script lang="ts">
  let {
    items,
    max = 100,
  }: {
    items: { label: string; company: number; sector: number }[];
    max?: number;
  } = $props();

  const pct = (value: number): number => Math.max(0, Math.min(100, (value / max) * 100));
</script>

<div class="compare">
  <div class="legend">
    <span class="legend-item"><span class="swatch company"></span> COMPANY</span>
    <span class="legend-item"><span class="swatch sector"></span> SECTOR AVERAGE</span>
  </div>
  {#each items as item, i (item.label)}
    <div class="row" style:--i={i}>
      <span class="label">{item.label}</span>
      <div class="bars">
        <div class="track">
          <span class="bar company" style="width: {pct(item.company)}%"></span>
          <span class="value">{item.company}</span>
        </div>
        <div class="track">
          <span class="bar sector" style="width: {pct(item.sector)}%"></span>
          <span class="value dim">{item.sector}</span>
        </div>
      </div>
      <span class="delta" class:neg={item.company - item.sector < 0}>
        {item.company - item.sector > 0 ? "+" : ""}{item.company - item.sector}
      </span>
    </div>
  {/each}
</div>

<style>
  .row {
    animation: row-in 240ms cubic-bezier(0.2, 0, 0, 1) both;
    animation-delay: calc(min(var(--i), 6) * 70ms);
  }

  @keyframes row-in {
    from {
      opacity: 0;
      transform: translateY(6px);
    }

    to {
      opacity: 1;
      transform: translateY(0);
    }
  }

  .bar {
    transform-origin: left;
    animation: bar-grow 350ms cubic-bezier(0.2, 0, 0, 1) both;
    animation-delay: calc(min(var(--i), 6) * 70ms + 120ms);
  }

  @keyframes bar-grow {
    from {
      transform: scaleX(0);
    }

    to {
      transform: scaleX(1);
    }
  }

  .legend {
    display: flex;
    gap: 1.25rem;
    margin-bottom: 0.9rem;
  }

  .legend-item {
    display: inline-flex;
    align-items: center;
    gap: 0.4rem;
    font-family: var(--font-mono);
    font-size: 11px;
    font-weight: 500;
    letter-spacing: 0.06em;
    text-transform: uppercase;
    color: var(--on-surface-variant);
  }

  .swatch {
    width: 10px;
    height: 10px;
  }

  .swatch.company {
    background: var(--primary);
  }

  .swatch.sector {
    border: 1px solid var(--outline-variant);
    background: repeating-linear-gradient(
      45deg,
      var(--primary) 0 1.5px,
      transparent 1.5px 5px
    );
  }

  .compare {
    display: flex;
    flex-direction: column;
    flex: 1;
    justify-content: space-evenly;
    gap: 0.9rem;
  }

  .row {
    display: grid;
    grid-template-columns: minmax(130px, 180px) 1fr minmax(48px, 64px);
    align-items: center;
    gap: 1rem;
    padding-bottom: 0.9rem;
    border-bottom: 1px dashed var(--outline-variant);
  }

  .row:last-child {
    border-bottom: 0;
    padding-bottom: 0;
  }

  .label {
    font-family: var(--font-mono);
    font-size: 12px;
    font-weight: 500;
    letter-spacing: 0.05em;
    text-transform: uppercase;
    color: var(--on-surface);
  }

  .bars {
    display: flex;
    flex-direction: column;
    gap: 5px;
  }

  .track {
    display: flex;
    align-items: center;
    gap: 0.6rem;
  }

  .bar {
    height: 12px;
  }

  .bar.company {
    background: var(--primary);
  }

  .bar.sector {
    border: 1px solid var(--outline-variant);
    background: repeating-linear-gradient(
      45deg,
      var(--primary) 0 1.5px,
      transparent 1.5px 5px
    );
  }

  .value {
    flex: none;
    font-family: var(--font-mono);
    font-size: 12px;
    font-weight: 500;
    color: var(--on-surface);
  }

  .value.dim {
    color: var(--on-surface-variant);
  }

  .delta {
    justify-self: end;
    padding: 0.25rem 0.55rem;
    background: var(--positive-container);
    font-family: var(--font-mono);
    font-size: 12px;
    font-weight: 500;
    color: var(--positive);
  }

  .delta.neg {
    background: var(--caution-container);
    color: var(--caution);
  }

  @media (max-width: 767px) {
    .row {
      grid-template-columns: 1fr;
      gap: 0.5rem;
    }

    .delta {
      justify-self: start;
    }
  }
</style>
