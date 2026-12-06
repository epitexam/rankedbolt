<script lang="ts">
  import BarsChart from "#lib/components/atoms/BarsChart.svelte";
  import Heatmap from "#lib/components/atoms/Heatmap.svelte";
  import Icon from "#lib/components/atoms/Icon.svelte";
  import Meter from "#lib/components/atoms/Meter.svelte";
  import RadarChart from "#lib/components/atoms/RadarChart.svelte";
  import ScatterChart from "#lib/components/atoms/ScatterChart.svelte";
  import StatusChip from "#lib/components/atoms/StatusChip.svelte";
  import TrendChart from "#lib/components/atoms/TrendChart.svelte";
  import SubNav from "#lib/components/molecules/SubNav.svelte";
  import Panel from "#lib/components/organisms/Panel.svelte";
  import {
    aldehydeInflammationScatter,
    aldehydeTrend,
    biomarkerVolatility,
    demographicBenchmark,
    leadingIndicators,
    patientVisits,
    riskAmplification,
    riskScoreTrend,
    sideBySideComparison,
  } from "#lib/mocks/charts.js";

  const subnav = [
    "OVERVIEW",
    "BIOMARKER DETAILS",
    "LUNG FUNCTION",
    "ANALYTICS",
    "RISK SIMULATOR",
    "PATIENT HISTORY",
    "NOTES & ORDERS",
  ];
</script>

<svelte:head>
  <title>RANKEDBOLT — Deep Dive Analytics</title>
</svelte:head>

<SubNav sections={subnav} activeIndex={3} label="Analytics sections" />

<div class="head">
  <h1>Deep Dive Analytics</h1>
  <div class="chips">
    <StatusChip tone="ink">ALDEHYDE TREND</StatusChip>
    <StatusChip tone="neutral">12M HISTORY</StatusChip>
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
  <Panel title="DEMOGRAPHIC BENCHMARK" index="01">
    <div class="bench-grid">
      <div class="bench-plot">
        <RadarChart axes={demographicBenchmark.axes} />
      </div>
      <div class="bench-meta">
        <p class="bench-title">{demographicBenchmark.chartTitle}</p>
        <p class="bench-subtitle">{demographicBenchmark.subtitle}</p>
        <div class="legend">
          {#each demographicBenchmark.legend as item (item.label)}
            <span class="legend-item">
              <span class="swatch {item.series}"></span>
              {item.label}
            </span>
          {/each}
        </div>
      </div>
    </div>
  </Panel>

  <Panel title="ALDEHYDE TREND" index="02" tone="sage">
    <p class="note">
      SIGNIFICANT UPWARD TREND SINCE Q3 CORRELATES WITH HIGH LOCAL AIR POLLUTION, SUGGESTING AN
      ENVIRONMENTAL TRIGGER.
    </p>
    <BarsChart items={aldehydeTrend} />
  </Panel>

  <Panel title="BIOMARKER VOLATILITY" index="03">
    <p class="mini-subtitle">12M HEATMAP</p>
    <Heatmap matrix={biomarkerVolatility.matrix} legend={biomarkerVolatility.legend} />
    <p class="note">
      HEATMAP SHOWS ALDEHYDE/PENTANE SHIFT SINCE Q3, BUT STABLE METABOLIC MARKERS. ISSUE POINTS TO
      OXIDATIVE STRESS AND INFLAMMATION.
    </p>
  </Panel>

  <Panel title="BIOMARKER CORR. ALDEHYDES &amp; INFLAMMATION" index="04">
    <ScatterChart
      points={aldehydeInflammationScatter.points}
      xLabel={aldehydeInflammationScatter.xLabel}
      yLabel={aldehydeInflammationScatter.yLabel}
      domain={aldehydeInflammationScatter.domain}
    />
    <p class="note">
      CORRELATION (R=0.82) SUGGESTS INFLAMMATION CAUSES HIGH ALDEHYDE LEVELS.
    </p>
  </Panel>

  <Panel title="RISK AMPLIFICATION" index="05">
    <div class="amp-grid">
      <div class="amp-head">
        <p class="mini-subtitle">{riskAmplification.subtitle}</p>
        <p class="amp-value">
          {riskAmplification.value}
          <Icon name="arrow-up" size={20} />
        </p>
      </div>
      <div class="amp-bars">
        {#each riskAmplification.bars as bar (bar.label)}
          <Meter label={bar.label} value={bar.value} caption="{bar.value}% OF 100%" tone={bar.tone} />
        {/each}
      </div>
    </div>
    <p class="note">{riskAmplification.note}</p>
  </Panel>

  <Panel title="LEADING INDICATORS" index="06">
    <ul class="indicators">
      {#each leadingIndicators as indicator (indicator.label)}
        <li>
          <span class="indicator-label">{indicator.label}</span>
          <span class="indicator-value {indicator.direction}">
            {indicator.value}
            <Icon name={indicator.direction === "up" ? "arrow-up" : "arrow-down"} size={13} />
          </span>
        </li>
      {/each}
    </ul>
  </Panel>

  <Panel title="SIDE-BY-SIDE COMPARISON" index="07">
    <BarsChart items={sideBySideComparison} />
  </Panel>

  <Panel title="AI RISK SCORE: 90-DAY TREND" index="08">
    <TrendChart points={riskScoreTrend.points} labels={riskScoreTrend.labels} />
  </Panel>

  <Panel title="PATIENT VISITS [FEMALES]" index="09">
    <BarsChart items={patientVisits} />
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
    font-size: 26px;
    line-height: 30px;
    font-weight: 700;
    letter-spacing: -0.01em;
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
    font-weight: 700;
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
    border-left: 1px dotted var(--outline);
    padding-left: 2rem;
    align-self: stretch;
    justify-content: center;
  }

  .bench-subtitle {
    margin: 0;
    font-family: var(--font-mono);
    font-size: 12px;
    font-weight: 600;
    letter-spacing: 0.06em;
    text-transform: uppercase;
    color: var(--on-surface-variant);
  }

  .bench-title {
    margin: 0;
    font-family: var(--font-display);
    font-size: 22px;
    font-weight: 700;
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
    font-weight: 600;
    letter-spacing: 0.06em;
    text-transform: uppercase;
    color: var(--on-surface-variant);
  }

  .swatch {
    width: 10px;
    height: 10px;
  }

  .swatch.patient {
    background: rgb(37 55 22 / 12%);
    border: 2px solid var(--primary);
  }

  .swatch.cohort {
    background: rgb(92 98 87 / 14%);
    border: 1.5px dashed var(--on-surface-variant);
  }

  .note {
    max-width: 68ch;
    margin: 0.9rem 0 0;
    font-size: 13px;
    line-height: 1.65;
    color: var(--on-surface-variant);
  }

  .mini-subtitle {
    margin: 0;
    font-family: var(--font-mono);
    font-size: 12px;
    font-weight: 700;
    letter-spacing: 0.08em;
    text-transform: uppercase;
    color: var(--on-surface-variant);
  }

  .amp-grid {
    display: grid;
    grid-template-columns: minmax(200px, 280px) 1fr;
    gap: 2rem;
    align-items: center;
  }

  .amp-head {
    display: flex;
    flex-direction: column;
    gap: 0.5rem;
    border-right: 1px dotted var(--outline);
    padding-right: 2rem;
    align-self: stretch;
    justify-content: center;
  }

  .amp-value {
    display: flex;
    align-items: center;
    gap: 0.4rem;
    margin: 0;
    font-family: var(--font-display);
    font-size: 44px;
    font-weight: 700;
    line-height: 1;
    color: var(--on-surface);
  }

  .amp-value :global(svg) {
    color: var(--error-ink);
  }

  .amp-bars {
    display: flex;
    flex-direction: column;
    justify-content: center;
    gap: 1.5rem;
  }

  .indicators {
    display: grid;
    grid-template-columns: repeat(auto-fit, minmax(260px, 1fr));
    gap: 1rem;
    flex: 1;
    margin: 0;
    padding: 0;
    list-style: none;
  }

  .indicators li {
    display: flex;
    flex-direction: column;
    justify-content: space-between;
    gap: 1.5rem;
    padding: 1.1rem 1.25rem;
    border: 1px dotted var(--outline);
    background: var(--surface-container);
  }

  .indicator-label {
    font-family: var(--font-mono);
    font-size: 13px;
    font-weight: 600;
    letter-spacing: 0.06em;
    text-transform: uppercase;
    color: var(--on-surface-variant);
  }

  .indicator-value {
    display: inline-flex;
    align-items: center;
    gap: 0.3rem;
    font-family: var(--font-display);
    font-size: 30px;
    font-weight: 700;
    line-height: 1;
  }


  @media (max-width: 1023px) {
    .bench-grid,
    .amp-grid {
      grid-template-columns: 1fr;
    }

    .bench-meta {
      border-left: 0;
      border-top: 1px dotted var(--outline);
      padding-left: 0;
      padding-top: 1.25rem;
    }

    .amp-head {
      border-right: 0;
      border-bottom: 1px dotted var(--outline);
      padding-right: 0;
      padding-bottom: 1.25rem;
    }
  }

  .indicator-value.up {
    color: var(--error-ink);
  }

  .indicator-value.down {
    color: var(--caution);
  }

  @media (max-width: 1023px) {
    .layout {
      grid-template-columns: 1fr;
    }
  }
</style>
