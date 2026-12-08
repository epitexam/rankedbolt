<script lang="ts">
  import BarsChart from "#lib/components/atoms/BarsChart.svelte";
  import ChartSplit from "#lib/components/molecules/ChartSplit.svelte";
  import ComparisonBars from "#lib/components/atoms/ComparisonBars.svelte";
  import Heatmap from "#lib/components/atoms/Heatmap.svelte";
  import Icon from "#lib/components/atoms/Icon.svelte";
  import StatStrip from "#lib/components/atoms/StatStrip.svelte";
  import RadarChart from "#lib/components/atoms/RadarChart.svelte";
  import ScatterChart from "#lib/components/atoms/ScatterChart.svelte";
  import StatusChip from "#lib/components/atoms/StatusChip.svelte";
  import TrendChart from "#lib/components/atoms/TrendChart.svelte";
  import Panel from "#lib/components/organisms/Panel.svelte";
  import {
    payTurnoverScatter,
    ratingTrend,
    ratingVolatility,
    reviewsByTenure,
    scoreTrend,
    sectorBenchmark,
    sideBySideComparison,
  } from "#lib/mocks/charts.js";
  import { trendStats } from "#lib/trend-stats.js";

  const ratingTrendStats = (() => {
    const last = ratingTrend[ratingTrend.length - 1];
    const delta = last.value - ratingTrend[0].value;
    const peak = ratingTrend.reduce((best, item) => (item.value > best.value ? item : best));
    return [
      { label: "CURRENT", value: String(last.value) },
      { label: "Δ YTD", value: `${delta >= 0 ? "+" : ""}${delta} PTS`, direction: (delta >= 0 ? "up" : "down") as "up" | "down" },
      { label: "PEAK", value: peak.label },
    ];
  })();

  const volatilityStats = [
    { label: "PEAK MONTH", value: ratingVolatility.summary.peakMonth },
    { label: "MOST VOLATILE", value: ratingVolatility.summary.topDimension },
    { label: "FLAGGED CELLS", value: ratingVolatility.summary.flaggedCells },
  ];

  const corrStats = [
    { label: "CORRELATION", value: "0.82" },
    { label: "SAMPLES", value: String(payTurnoverScatter.points.length) },
    { label: "STRENGTH", value: "HIGH" },
  ];

  const scoreStats = (() => {
    const stats = trendStats(scoreTrend.points);
    return [
      { label: "CURRENT", value: String(stats.current) },
      { label: "Δ 90D", value: `${stats.delta >= 0 ? "+" : ""}${stats.delta} PTS`, direction: (stats.delta >= 0 ? "up" : "down") as "up" | "down" },
      { label: "LOW", value: String(stats.low) },
      { label: "PEAK", value: String(stats.high) },
    ];
  })();

  const tenureTotal = reviewsByTenure.reduce((total, item) => total + item.value, 0);
  const tenurePeak = reviewsByTenure.reduce((best, item) => (item.value > best.value ? item : best));
  const tenureStats = [
    { label: "TOTAL REVIEWS", value: String(tenureTotal) },
    { label: "PEAK TENURE", value: tenurePeak.label },
    { label: "TENURE BANDS", value: String(reviewsByTenure.length) },
  ];
</script>

<svelte:head>
  <title>RANKEDBOLT — Analytics</title>
</svelte:head>

<div class="head">
  <h1>Deep Dive Analytics</h1>
  <div class="chips">
    <StatusChip tone="ink">RATING TREND</StatusChip>
    <StatusChip tone="neutral">12M TREND</StatusChip>
  </div>
</div>

<div class="filters">
  <button class="filter-btn" type="button">
    <Icon name="filter" size={13} />
    FILTERS
    <Icon name="chevron-down" size={11} />
  </button>
  <button class="filter-btn" type="button">
    SORT BY: POPULAR
    <Icon name="chevron-down" size={11} />
  </button>
</div>

<div class="layout">
  <Panel title="SECTOR BENCHMARK" index="01">
    <div class="bench-grid">
      <div class="bench-plot">
        <RadarChart axes={sectorBenchmark.axes} />
      </div>
      <div class="bench-meta">
        <p class="bench-title">{sectorBenchmark.chartTitle}</p>
        <p class="bench-subtitle">{sectorBenchmark.subtitle}</p>
        <div class="legend">
          {#each sectorBenchmark.legend as item (item.label)}
            <span class="legend-item">
              <span class="swatch {item.series}"></span>
              {item.label}
            </span>
          {/each}
        </div>
      </div>
    </div>
  </Panel>

  <Panel title="RATING TREND" index="02" tone="sage">
    <ChartSplit>
      {#snippet aside()}
        <StatStrip stats={ratingTrendStats} />
        <p class="note">
          SIGNIFICANT DOWNWARD TREND SINCE Q3 CORRELATES WITH THE LAYOFF ANNOUNCEMENT, SUGGESTING A
          RESTRUCTURING TRIGGER.
        </p>
      {/snippet}
      <BarsChart items={ratingTrend} />
    </ChartSplit>
  </Panel>

  <Panel title="RATING VOLATILITY" index="03">
    <p class="mini-subtitle">12M HEATMAP</p>
    <StatStrip stats={volatilityStats} />
    <div class="heatmap-plot">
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

  <Panel title="CORR. PAY &amp; TURNOVER" index="04">
    <ChartSplit>
      {#snippet aside()}
        <StatStrip stats={corrStats} />
        <p class="note">
          CORRELATION (R=0.82) SUGGESTS PAY SENTIMENT DRIVES TURNOVER SIGNAL. EACH DOT IS ONE
          AGGREGATED REVIEW WINDOW.
        </p>
      {/snippet}
      <ScatterChart
        points={payTurnoverScatter.points}
        xLabel={payTurnoverScatter.xLabel}
        yLabel={payTurnoverScatter.yLabel}
        domain={payTurnoverScatter.domain}
      />
    </ChartSplit>
  </Panel>

  <Panel title="SIDE-BY-SIDE COMPARISON" index="05">
    <ComparisonBars items={sideBySideComparison} />
    <p class="note">
      PAY &amp; BENEFITS AND CAREER GROWTH DRAG THE SCORE BELOW THE SECTOR ON EVERY DIMENSION SHOWN.
    </p>
  </Panel>

  <Panel title="AI SCORE: 90-DAY TREND" index="06">
    <ChartSplit>
      {#snippet aside()}
        <StatStrip stats={scoreStats} />
        <p class="note">
          DIPS IN THE TRAJECTORY CORRELATE WITH MODERATION WAVES AND REVIEW SPIKES.
        </p>
      {/snippet}
      <TrendChart points={scoreTrend.points} labels={scoreTrend.labels} />
    </ChartSplit>
  </Panel>

  <Panel title="REVIEWS BY TENURE" index="07">
    <ChartSplit>
      {#snippet aside()}
        <StatStrip stats={tenureStats} />
        <p class="note">
          REVIEW ACTIVITY PEAKS IN THE 3-5Y BAND, WHERE EMPLOYMENT EXPECTATIONS ARE MOST STABLE.
        </p>
      {/snippet}
      <BarsChart items={reviewsByTenure} />
    </ChartSplit>
  </Panel>
</div>

<style>
  .head {
    display: flex;
    align-items: center;
    justify-content: space-between;
    flex-wrap: wrap;
    gap: 1rem;
    padding: 0.5rem 0.25rem 0;
  }

  h1 {
    margin: 0;
    font-family: var(--font-display);
    font-size: 24px;
    line-height: 30px;
    font-weight: 500;
    letter-spacing: -0.3px;
    color: var(--on-surface);
  }

  .chips {
    display: flex;
    align-items: center;
    flex-wrap: wrap;
    gap: 0.5rem;
  }

  .filters {
    display: flex;
    align-items: center;
    flex-wrap: wrap;
    gap: 0.5rem;
    padding: 0.25rem 0;
  }

  .filter-btn {
    display: inline-flex;
    align-items: center;
    gap: 0.45rem;
    padding: 0.45rem 0.9rem;
    border: 1px solid var(--outline-variant);
    border-radius: var(--radius-pill);
    background: var(--surface);
    font-family: var(--font-mono);
    font-size: 12px;
    font-weight: 500;
    letter-spacing: 0.06em;
    text-transform: uppercase;
    color: var(--on-surface-variant);
    transition:
      border-color 120ms linear,
      color 120ms linear;
  }

  .filter-btn:hover {
    border-color: var(--primary);
    color: var(--primary);
  }

  .layout {
    display: flex;
    flex-direction: column;
    gap: 1rem;
    min-width: 0;
  }

  .bench-grid {
    display: grid;
    grid-template-columns: minmax(280px, 460px) 1fr;
    gap: 2rem;
    align-items: center;
  }

  .bench-plot {
    display: flex;
    justify-content: center;
  }

  .bench-meta {
    display: flex;
    flex-direction: column;
    gap: 0.75rem;
    border-left: 1px dashed var(--outline-variant);
    padding-left: 2rem;
    align-self: stretch;
    justify-content: center;
  }

  .bench-subtitle {
    margin: 0;
    font-family: var(--font-mono);
    font-size: 12px;
    font-weight: 500;
    letter-spacing: 0.06em;
    text-transform: uppercase;
    color: var(--on-surface-variant);
  }

  .bench-title {
    margin: 0;
    font-family: var(--font-display);
    font-size: 22px;
    font-weight: 500;
    letter-spacing: -0.01em;
    text-transform: uppercase;
    color: var(--on-surface);
  }

  .legend {
    display: flex;
    flex-direction: column;
    align-items: flex-start;
    gap: 0.6rem;
    margin-top: 0.75rem;
  }

  .legend-item {
    display: inline-flex;
    align-items: center;
    gap: 0.4rem;
    font-family: var(--font-mono);
    font-size: 12px;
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
    background: rgb(37 55 22 / 12%);
    border: 2px solid var(--primary);
  }

  .swatch.sector {
    background: rgb(92 98 87 / 14%);
    border: 1.5px dashed var(--on-surface-variant);
  }

  .note {
    max-width: 68ch;
    margin: 0.9rem 0 0;
    font-size: 14px;
    line-height: 1.65;
    color: var(--on-surface-variant);
  }

  .heatmap-plot {
    display: flex;
    flex-direction: column;
    flex: 1;
    min-height: 320px;
    margin-top: 1.1rem;
  }

  .heatmap-plot :global(.heatmap) {
    max-width: 100%;
  }

  .mini-subtitle {
    margin: 0;
    font-family: var(--font-mono);
    font-size: 12px;
    font-weight: 500;
    letter-spacing: 0.08em;
    text-transform: uppercase;
    color: var(--on-surface-variant);
  }


  @media (max-width: 1023px) {
    .bench-grid {
      grid-template-columns: 1fr;
    }

    .bench-grid,
    .bench-meta {
      border-left: 0;
      border-top: 1px dashed var(--outline-variant);
      padding-left: 0;
      padding-top: 1.25rem;
    }
  }

  @media (max-width: 1023px) {
    .layout {
      grid-template-columns: 1fr;
      gap: 0.75rem;
    }
  }
</style>
