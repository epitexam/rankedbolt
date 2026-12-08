<script lang="ts">
  import Checkbox from "#lib/components/atoms/Checkbox.svelte";
  import ChartSplit from "#lib/components/molecules/ChartSplit.svelte";
  import Meter from "#lib/components/atoms/Meter.svelte";
  import StatStrip from "#lib/components/atoms/StatStrip.svelte";
  import TrendChart from "#lib/components/atoms/TrendChart.svelte";
  import PageHeader from "#lib/components/organisms/PageHeader.svelte";
  import Panel from "#lib/components/organisms/Panel.svelte";
  import { scoreTrend } from "#lib/mocks/charts.js";
  import { trendStats } from "#lib/trend-stats.js";
  import { baselineScore, simulatorScenarios } from "#lib/mocks/reports.js";

  let scenarios = $state(simulatorScenarios.map((scenario) => ({ ...scenario })));

  const simulatedScore = $derived(
    Math.max(
      0,
      Math.min(
        100,
        baselineScore + scenarios.reduce((total, scenario) => (scenario.checked ? total + scenario.delta : total), 0),
      ),
    ),
  );

  const scoreTone = $derived(simulatedScore >= 85 ? "high" : simulatedScore >= 60 ? "caution" : "default");

  const scoreStats = (() => {
    const stats = trendStats(scoreTrend.points);
    return [
      { label: "CURRENT", value: String(stats.current) },
      { label: "Δ 90D", value: `${stats.delta >= 0 ? "+" : ""}${stats.delta} PTS`, direction: (stats.delta >= 0 ? "up" : "down") as "up" | "down" },
      { label: "LOW", value: String(stats.low) },
      { label: "PEAK", value: String(stats.high) },
    ];
  })();

  function reset() {
    scenarios = simulatorScenarios.map((scenario) => ({ ...scenario, checked: false }));
  }
</script>

<svelte:head>
  <title>RANKEDBOLT — Rank Simulator</title>
</svelte:head>

<PageHeader
  eyebrow="[COMPANY // NOVA SYSTEMS]"
  title="Rank Simulator"
  description="Project the RankedBolt score under hypothetical company scenarios."
/>

<div class="layout">
  <Panel title="SIMULATION PARAMETERS" index="01">
    <div class="scenarios">
      {#each scenarios as scenario (scenario.id)}
        <Checkbox bind:checked={scenario.checked}>{scenario.label} ({scenario.delta > 0 ? "+" : ""}{scenario.delta} PTS)</Checkbox>
      {/each}
      <button class="reset" type="button" onclick={reset}>RESET SCENARIOS</button>
    </div>
  </Panel>

  <Panel title="PROJECTED RANKEDBOLT SCORE" index="02" tone="sage">
    <div class="result">
      <p class="result-value">
        {simulatedScore}
        <span class="result-unit">/100</span>
      </p>
      <div class="result-meter">
        <Meter label="PROJECTED RANKEDBOLT SCORE" value={simulatedScore} caption="BASELINE {baselineScore} — SIMULATED {simulatedScore}" tone={scoreTone} />
      </div>
    </div>
    <p class="note">
      PROJECTION COMBINES THE CURRENT BASELINE WITH THE SELECTED SCENARIOS. VALUES ARE INDICATIVE
      AND DO NOT REPLACE FIRST-HAND EMPLOYEE REVIEWS.
    </p>
  </Panel>

  <Panel title="AI SCORE: 90-DAY TREND" index="03">
    <ChartSplit>
      {#snippet aside()}
        <StatStrip stats={scoreStats} />
        <p class="note">
          HISTORICAL 90-DAY TRAJECTORY USED AS THE SIMULATION BASELINE.
        </p>
      {/snippet}
      <TrendChart points={scoreTrend.points} labels={scoreTrend.labels} />
    </ChartSplit>
  </Panel>
</div>

<style>
  .layout {
    display: flex;
    flex-direction: column;
    gap: 1rem;
    min-width: 0;
  }

  .scenarios {
    display: grid;
    grid-template-columns: repeat(auto-fit, minmax(280px, 1fr));
    gap: 1rem;
    align-items: center;
  }

  .reset {
    justify-self: start;
    padding: 0.45rem 0.9rem;
    border: 1px dashed var(--outline-variant);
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

  .reset:hover {
    border-color: var(--primary);
    color: var(--primary);
  }

  .result {
    display: grid;
    grid-template-columns: minmax(200px, 280px) 1fr;
    gap: 2rem;
    align-items: center;
  }

  .result-value {
    display: flex;
    align-items: baseline;
    gap: 0.4rem;
    margin: 0;
    font-family: var(--font-display);
    font-size: 56px;
    font-weight: 500;
    line-height: 1;
    color: var(--on-surface);
  }

  .result-unit {
    font-family: var(--font-mono);
    font-size: 14px;
    font-weight: 500;
    letter-spacing: 0.08em;
    color: var(--on-surface-variant);
  }

  .result-meter {
    display: flex;
    flex-direction: column;
    gap: 1.5rem;
  }

  .note {
    max-width: 68ch;
    margin: 0.9rem 0 0;
    font-size: 14px;
    line-height: 1.65;
    color: var(--on-surface-variant);
  }

  @media (max-width: 1023px) {
    .result {
      grid-template-columns: 1fr;
      gap: 0.75rem;
    }
  }
</style>
