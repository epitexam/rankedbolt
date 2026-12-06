<script lang="ts">
  import ComparisonBars from "#lib/components/atoms/ComparisonBars.svelte";
  import Heatmap from "#lib/components/atoms/Heatmap.svelte";
  import StatStrip from "#lib/components/atoms/StatStrip.svelte";
  import ListRow from "#lib/components/molecules/ListRow.svelte";
  import StatusChip from "#lib/components/atoms/StatusChip.svelte";
  import PageHeader from "#lib/components/organisms/PageHeader.svelte";
  import Panel from "#lib/components/organisms/Panel.svelte";
  import { ratingVolatility, sideBySideComparison } from "#lib/mocks/charts.js";
  import { ratingIndex } from "#lib/mocks/reports.js";

  const volatilityStats = [
    { label: "PEAK MONTH", value: ratingVolatility.summary.peakMonth },
    { label: "MOST VOLATILE", value: ratingVolatility.summary.topDimension },
    { label: "FLAGGED CELLS", value: ratingVolatility.summary.flaggedCells },
  ];

  const comparisonGap = (() => {
    const gaps = sideBySideComparison.map((item) => item.company - item.sector);
    const worst = sideBySideComparison[gaps.indexOf(Math.min(...gaps))];
    return { label: worst.label, value: String(Math.min(...gaps)) };
  })();

  const comparisonStats = [
    { label: "DIMENSIONS", value: String(sideBySideComparison.length) },
    { label: "BELOW SECTOR", value: "4/6" },
    { label: "BIGGEST GAP", value: comparisonGap.label },
  ];
</script>

<svelte:head>
  <title>RANKEDBOLT — Rating Details</title>
</svelte:head>

<PageHeader
  eyebrow="[COMPANY // NOVA SYSTEMS]"
  title="Rating Details"
  description="Full rating dimensions, 12-month volatility and sector comparison."
/>

<div class="layout">
  <Panel title="RATING INDEX" index="01">
    <div class="matrix">
      {#each ratingIndex as entry (entry.label)}
        <ListRow title={entry.label} detail="{entry.value} — Δ {entry.delta} PTS VS. LAST QUARTER">
          {#snippet trailing()}
            <StatusChip tone={entry.tone}>{entry.tone === "normal" ? "NOMINAL" : entry.tone === "caution" ? "DRIFT" : "CRITICAL"}</StatusChip>
          {/snippet}
        </ListRow>
      {/each}
    </div>
  </Panel>

  <Panel title="RATING VOLATILITY" index="02">
    <p class="mini-subtitle">12M HEATMAP</p>
    <StatStrip stats={volatilityStats} />
    <div class="plot">
      <Heatmap
        matrix={ratingVolatility.matrix}
        legend={ratingVolatility.legend}
        rowLabels={ratingVolatility.rowLabels}
        colLabels={ratingVolatility.colLabels}
      />
    </div>
    <p class="note">
      HEATMAP SHOWS A MANAGEMENT/CAREER-GROWTH SHIFT SINCE Q3, BUT STABLE PAY MARKERS. ISSUE POINTS
      TO RESTRUCTURING AND UNCERTAINTY.
    </p>
  </Panel>

  <Panel title="SIDE-BY-SIDE COMPARISON" index="03">
    <StatStrip stats={comparisonStats} />
    <div class="plot">
      <ComparisonBars items={sideBySideComparison} />
    </div>
    <p class="note">
      PAY &amp; BENEFITS AND CAREER GROWTH DRAG THE SCORE BELOW THE SECTOR ON EVERY DIMENSION SHOWN.
    </p>
  </Panel>
</div>

<style>
  .layout {
    display: flex;
    flex-direction: column;
    gap: 1rem;
    min-width: 0;
  }

  .matrix {
    display: grid;
    grid-template-columns: repeat(auto-fit, minmax(min(420px, 100%), 1fr));
    gap: 0 2rem;
  }

  .plot {
    display: flex;
    flex-direction: column;
    flex: 1;
    min-height: 320px;
    margin-top: 1.1rem;
  }

  .plot :global(.heatmap) {
    max-width: 100%;
  }

  .note {
    max-width: 68ch;
    margin: 0.9rem 0 0;
    font-size: 13px;
    line-height: 1.65;
    color: var(--on-surface-variant);
  }

  .mini-subtitle {
    margin: 0 0 0.75rem;
    font-family: var(--font-mono);
    font-size: 12px;
    font-weight: 700;
    letter-spacing: 0.08em;
    text-transform: uppercase;
    color: var(--on-surface-variant);
  }

  .note {
    max-width: 68ch;
    margin: 0.9rem 0 0;
    font-size: 13px;
    line-height: 1.65;
    color: var(--on-surface-variant);
  }
</style>
