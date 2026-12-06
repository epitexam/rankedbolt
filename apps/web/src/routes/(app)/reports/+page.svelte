<script lang="ts">
  import BarsChart from "#lib/components/atoms/BarsChart.svelte";
  import Heatmap from "#lib/components/atoms/Heatmap.svelte";
  import StatusChip from "#lib/components/atoms/StatusChip.svelte";
  import TrendChart from "#lib/components/atoms/TrendChart.svelte";
  import SubNav from "#lib/components/molecules/SubNav.svelte";
  import Panel from "#lib/components/organisms/Panel.svelte";
  import {
    aldehydeTrend,
    biomarkerVolatility,
    patientVisits,
    riskScoreTrend,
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

<div class="layout">
  <Panel title="ALDEHYDE TREND" tone="sage">
    <p class="note">
      SIGNIFICANT UPWARD TREND SINCE Q3 CORRELATES WITH HIGH LOCAL AIR POLLUTION, SUGGESTING AN
      ENVIRONMENTAL TRIGGER.
    </p>
    <BarsChart items={aldehydeTrend} />
  </Panel>

  <div class="pair">
    <Panel title="BIOMARKER VOLATILITY">
      <Heatmap matrix={biomarkerVolatility.matrix} legend={biomarkerVolatility.legend} />
    </Panel>

    <Panel title="AI RISK SCORE: 90-DAY TREND">
      <TrendChart points={riskScoreTrend.points} labels={riskScoreTrend.labels} />
    </Panel>
  </div>

  <Panel title="PATIENT VISITS [FEMALES]">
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

  .layout {
    display: grid;
    grid-template-columns: 1.4fr 1fr;
    gap: 1rem;
    align-items: stretch;
  }

  .pair {
    display: flex;
    flex-direction: column;
    gap: 1rem;
    min-width: 0;
  }

  .pair :global(.panel) {
    flex: 1;
    min-height: 0;
  }

  .note {
    max-width: 68ch;
    margin: 0 0 1.15rem;
    font-size: 13px;
    line-height: 1.65;
    color: var(--on-surface);
  }

  .layout > :global(.panel:nth-child(3)) {
    animation-delay: 60ms;
  }

  .pair :global(.panel:nth-child(2)) {
    animation-delay: 120ms;
  }

  @media (max-width: 1023px) {
    .layout {
      grid-template-columns: 1fr;
    }
  }
</style>
