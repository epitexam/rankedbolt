<script lang="ts">
  import BarsChart from "#lib/components/atoms/BarsChart.svelte";
  import Meter from "#lib/components/atoms/Meter.svelte";
  import StatStrip from "#lib/components/atoms/StatStrip.svelte";
  import TrendChart from "#lib/components/atoms/TrendChart.svelte";
  import PageHeader from "#lib/components/organisms/PageHeader.svelte";
  import Panel from "#lib/components/organisms/Panel.svelte";
  import { keyMetricsSnapshot, scoreTrend12m } from "#lib/mocks/reports.js";
  import { trendStats } from "#lib/trend-stats.js";

  const trendStatsRow = (() => {
    const stats = trendStats(scoreTrend12m.points);
    return [
      { label: "START", value: String(stats.start) },
      { label: "CURRENT", value: String(stats.current) },
      { label: "Δ 12M", value: `${stats.delta >= 0 ? "+" : ""}${stats.delta} PTS`, direction: (stats.delta >= 0 ? "up" : "down") as "up" | "down" },
      { label: "LOW", value: String(stats.low) },
      { label: "HIGH", value: String(stats.high) },
    ];
  })();
</script>

<svelte:head>
  <title>RANKEDBOLT — Key Metrics</title>
</svelte:head>

<PageHeader
  eyebrow="[COMPANY // NOVA SYSTEMS]"
  title="Key Metrics"
  description="Aggregated metrics snapshot and 12-month score trajectory."
/>

<div class="layout">
  <Panel title="METRICS SNAPSHOT" index="01">
    <BarsChart items={keyMetricsSnapshot} />
    <p class="note">
      SALARY INDEX REMAINS BELOW THE 80% MARKET THRESHOLD, CONSISTENT WITH A MODERATE PAY GAP.
    </p>
  </Panel>

  <Panel title="SCORE TREND (12M)" index="02">
    <StatStrip stats={trendStatsRow} />
    <div class="plot">
      <TrendChart points={scoreTrend12m.points} labels={scoreTrend12m.labels} />
    </div>
    <p class="note">
      STEADY +16 PT RECOVERY SINCE JANUARY. PROGRESSION STALLED IN Q3 DURING THE RESTRUCTURING
      WINDOW.
    </p>
  </Panel>

  <Panel title="GOAL TRACKING" index="03">
    <div class="goals">
      <Meter label="SALARY TARGET 80% MARKET" value={74} caption="74% OF 80% TARGET" tone="default" />
      <Meter label="REVIEW SATISFACTION (30D)" value={83} caption="25 OF 30 DAYS" tone="high" />
      <Meter label="DATA COVERAGE (30D)" value={91} caption="91% OF 100%" tone="default" />
    </div>
  </Panel>
</div>

<style>
  .layout {
    display: flex;
    flex-direction: column;
    gap: 1rem;
    min-width: 0;
  }

  .plot {
    display: flex;
    flex-direction: column;
    flex: 1;
    min-height: 130px;
    margin-top: 1.1rem;
  }

  .goals {
    display: flex;
    flex-direction: column;
    gap: 1.5rem;
  }

  .note {
    max-width: 68ch;
    margin: 0.9rem 0 0;
    font-size: 13px;
    line-height: 1.65;
    color: var(--on-surface-variant);
  }
</style>
