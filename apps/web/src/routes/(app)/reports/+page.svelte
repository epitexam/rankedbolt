<script lang="ts">
  import Icon from "#lib/components/atoms/Icon.svelte";
  import ListRow from "#lib/components/molecules/ListRow.svelte";
  import ViewLink from "#lib/components/atoms/ViewLink.svelte";
  import TrendChart from "#lib/components/atoms/TrendChart.svelte";
  import Meter from "#lib/components/atoms/Meter.svelte";
  import PageHeader from "#lib/components/organisms/PageHeader.svelte";
  import Panel from "#lib/components/organisms/Panel.svelte";
  import { leadingIndicators, riskAmplification, riskScoreTrend } from "#lib/mocks/charts.js";

  const sections = [
    { title: "ANALYTICS", detail: "COHORT BENCHMARK, TRENDS & CORRELATIONS", href: "/reports/analytics" },
    {
      title: "BIOMARKER DETAILS",
      detail: "PANEL VALUES, VOLATILITY & COMPARISON",
      href: "/reports/biomarker-details",
    },
    { title: "LUNG FUNCTION", detail: "SPIROMETRY SNAPSHOT & FEV1 TREND", href: "/reports/lung-function" },
    { title: "RISK SIMULATOR", detail: "WHAT-IF SCENARIOS ON THE RISK SCORE", href: "/reports/risk-simulator" },
    { title: "PATIENT HISTORY", detail: "SESSIONS, ALERTS & BENCHMARK CHRONOLOGY", href: "/reports/patient-history" },
    { title: "NOTES & ORDERS", detail: "CLINICAL NOTES AND ACTIVE ORDERS", href: "/reports/notes-orders" },
  ];
</script>

<svelte:head>
  <title>RANKEDBOLT — Report Overview</title>
</svelte:head>

<PageHeader
  eyebrow="[REPORT // ANNA K.]"
  title="Report Overview"
  description="Lung risk status, 90-day trajectory and quick access to every report section."
/>

<div class="layout">
  <Panel title="AI RISK SCORE: 90-DAY TREND" index="01">
    <TrendChart points={riskScoreTrend.points} labels={riskScoreTrend.labels} />
  </Panel>

  <Panel title="LEADING INDICATORS" index="02">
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

  <Panel title="RISK AMPLIFICATION" index="03">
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

  <Panel title="REPORT SECTIONS" index="04">
    <div class="section-list">
      {#each sections as section (section.href)}
        <a class="section-link" href={section.href}>
          <ListRow title={section.title} detail={section.detail}>
            {#snippet trailing()}
              <ViewLink label="OPEN" />
            {/snippet}
          </ListRow>
        </a>
      {/each}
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

  .indicator-value.up {
    color: var(--error-ink);
  }

  .indicator-value.down {
    color: var(--caution);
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

  .mini-subtitle {
    margin: 0;
    font-family: var(--font-mono);
    font-size: 12px;
    font-weight: 700;
    letter-spacing: 0.08em;
    text-transform: uppercase;
    color: var(--on-surface-variant);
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

  .note {
    max-width: 68ch;
    margin: 0.9rem 0 0;
    font-size: 13px;
    line-height: 1.65;
    color: var(--on-surface-variant);
  }

  .section-list {
    display: grid;
    grid-template-columns: repeat(auto-fit, minmax(340px, 1fr));
    gap: 0.5rem;
  }

  .section-link {
    text-decoration: none;
  }

  @media (max-width: 1023px) {
    .amp-grid {
      grid-template-columns: 1fr;
    }

    .amp-head {
      border-right: 0;
      border-bottom: 1px dotted var(--outline);
      padding-right: 0;
      padding-bottom: 1.25rem;
    }
  }
</style>
