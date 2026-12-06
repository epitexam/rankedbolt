<script lang="ts">
  import BarsChart from "#lib/components/atoms/BarsChart.svelte";
  import Meter from "#lib/components/atoms/Meter.svelte";
  import TrendChart from "#lib/components/atoms/TrendChart.svelte";
  import PageHeader from "#lib/components/organisms/PageHeader.svelte";
  import Panel from "#lib/components/organisms/Panel.svelte";
  import { fev1Trend, spirometrySnapshot } from "#lib/mocks/reports.js";
</script>

<svelte:head>
  <title>RANKEDBOLT — Lung Function</title>
</svelte:head>

<PageHeader
  eyebrow="[REPORT // ANNA K.]"
  title="Lung Function"
  description="Spirometry snapshot and 12-month FEV1 trajectory."
/>

<div class="layout">
  <Panel title="SPIROMETRY SNAPSHOT" index="01">
    <BarsChart items={spirometrySnapshot} />
    <p class="note">
      FEV1/FVC RATIO REMAINS BELOW THE 0.7 CLINICAL THRESHOLD, CONSISTENT WITH MODERATE OBSTRUCTIVE
      PATTERN.
    </p>
  </Panel>

  <Panel title="FEV1 TREND (12M)" index="02">
    <TrendChart points={fev1Trend.points} labels={fev1Trend.labels} />
    <p class="note">
      STEADY +16 PT RECOVERY SINCE JANUARY. PROGRESSION STALLED IN Q3 DURING THE HIGH-POLLUTION
      WINDOW.
    </p>
  </Panel>

  <Panel title="GOAL TRACKING" index="03">
    <div class="goals">
      <Meter label="FEV1 TARGET 80% PRED." value={74} caption="74% OF 80% TARGET" tone="default" />
      <Meter label="SYMPTOM-FREE DAYS (30D)" value={83} caption="25 OF 30 DAYS" tone="high" />
      <Meter label="ADHERENCE (30D)" value={91} caption="91% OF 100%" tone="default" />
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
