<script lang="ts">
  import Icon from "#lib/components/atoms/Icon.svelte";
  import ChartSplit from "#lib/components/molecules/ChartSplit.svelte";
  import StatStrip from "#lib/components/atoms/StatStrip.svelte";
  import TrendChart from "#lib/components/atoms/TrendChart.svelte";
  import PageHeader from "#lib/components/organisms/PageHeader.svelte";
  import Panel from "#lib/components/organisms/Panel.svelte";
  import { leadingIndicators, scoreAmplification, scoreTrend } from "#lib/mocks/charts.js";
  import { trendStats } from "#lib/trend-stats.js";

  const scoreStats = (() => {
    const stats = trendStats(scoreTrend.points);
    return [
      { label: "CURRENT", value: String(stats.current) },
      { label: "Δ 90D", value: `${stats.delta >= 0 ? "+" : ""}${stats.delta} PTS`, direction: (stats.delta >= 0 ? "up" : "down") as "up" | "down" },
      { label: "LOW", value: String(stats.low) },
      { label: "PEAK", value: String(stats.high) },
    ];
  })();

  const sections = [
    { title: "ANALYTICS", detail: "SECTOR BENCHMARK, TRENDS & CORRELATIONS", href: "/reports/analytics" },
    {
      title: "RATING DETAILS",
      detail: "DIMENSION VALUES, VOLATILITY & COMPARISON",
      href: "/reports/rating-details",
    },
    { title: "KEY METRICS", detail: "METRICS SNAPSHOT & SCORE TREND", href: "/reports/key-metrics" },
    { title: "RANK SIMULATOR", detail: "WHAT-IF SCENARIOS ON THE RANKEDBOLT SCORE", href: "/reports/rank-simulator" },
    { title: "COMPANY HISTORY", detail: "IMPORTS, ALERTS & BENCHMARK CHRONOLOGY", href: "/reports/company-history" },
    { title: "REVIEWS & MODERATION", detail: "ANALYST NOTES AND ACTIVE REQUESTS", href: "/reports/reviews-moderation" },
  ];
</script>

<svelte:head>
  <title>RANKEDBOLT — Report Overview</title>
</svelte:head>

<PageHeader
  eyebrow="[COMPANY // NOVA SYSTEMS]"
  title="Report Overview"
  description="RankedBolt score status, 90-day trajectory and quick access to every report section."
/>

<div class="layout">
  <Panel title="AI SCORE: 90-DAY TREND" index="01">
    <ChartSplit>
      {#snippet aside()}
        <StatStrip stats={scoreStats} />
        <p class="note">
          MOMENTUM ACCELERATED OVER THE LAST 30 DAYS AS PUBLISHED REVIEW VOLUME RECOVERED.
        </p>
      {/snippet}
      <TrendChart points={scoreTrend.points} labels={scoreTrend.labels} />
    </ChartSplit>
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

  <Panel title="SCORE AMPLIFICATION" index="03">
    <div class="amp-grid">
      <div class="amp-head">
        <p class="mini-subtitle">{scoreAmplification.subtitle}</p>
        <p class="amp-value">
          {scoreAmplification.value}
          <Icon name="arrow-up" size={20} />
        </p>
      </div>
      <div class="amp-bars">
        {#each scoreAmplification.bars as bar (bar.label)}
          <div class="amp-row">
            <span class="amp-label">{bar.label}</span>
            <div class="amp-track">
              <span
                class="amp-bar"
                class:hatch={bar.label.includes("BASELINE")}
                style:width="{bar.value}%"
              ></span>
            </div>
            <span class="amp-value">{bar.value}</span>
          </div>
        {/each}
      </div>
    </div>
    <p class="note">{scoreAmplification.note}</p>
  </Panel>

  <Panel title="REPORT SECTIONS" index="04" count={String(sections.length).padStart(2, "0")}>
    <div class="section-grid">
      {#each sections as section, i (section.href)}
        <a class="section-card" href={section.href}>
          <span class="card-index">[{String(i + 1).padStart(2, "0")}]</span>
          <span class="card-title">{section.title}</span>
          <span class="card-detail">{section.detail}</span>
          <span class="card-open">OPEN <Icon name="chevrons-right" size={11} /></span>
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
    border: 1px dashed var(--outline-variant);
    background: var(--surface-container);
  }

  .indicator-label {
    font-family: var(--font-mono);
    font-size: 13px;
    font-weight: 500;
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
    font-weight: 500;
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
    border-right: 1px dashed var(--outline-variant);
    padding-right: 2rem;
    align-self: stretch;
    justify-content: center;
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

  .amp-value {
    display: flex;
    align-items: center;
    gap: 0.4rem;
    margin: 0;
    font-family: var(--font-display);
    font-size: 44px;
    font-weight: 500;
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

  .amp-row {
    display: grid;
    grid-template-columns: minmax(150px, 220px) 1fr 48px;
    align-items: center;
    gap: 1rem;
    min-width: 0;
  }

  .amp-label {
    font-family: var(--font-mono);
    font-size: 12px;
    font-weight: 500;
    letter-spacing: 0.05em;
    text-transform: uppercase;
    color: var(--on-surface-variant);
  }

  .amp-track {
    height: 12px;
    border: 1px solid var(--outline-variant);
    background: var(--surface-container);
  }

  .amp-bar {
    display: block;
    height: 100%;
    background: var(--primary);
    transform-origin: left;
    animation: amp-in 400ms cubic-bezier(0.2, 0, 0, 1) 150ms both;
  }

  .amp-row:nth-child(2) .amp-bar {
    animation-delay: 230ms;
  }

  .amp-row:nth-child(3) .amp-bar {
    animation-delay: 310ms;
  }

  .amp-row:nth-child(n + 4) .amp-bar {
    animation-delay: 390ms;
  }

  @keyframes amp-in {
    from {
      transform: scaleX(0);
    }

    to {
      transform: scaleX(1);
    }
  }

  .amp-bar.hatch {
    background: repeating-linear-gradient(
      45deg,
      var(--primary) 0 1.5px,
      transparent 1.5px 5px
    );
  }

  .amp-value {
    font-family: var(--font-display);
    font-size: 16px;
    font-weight: 500;
    text-align: right;
    color: var(--on-surface);
  }

  .note {
    max-width: 68ch;
    margin: 0.9rem 0 0;
    font-size: 14px;
    line-height: 1.65;
    color: var(--on-surface-variant);
  }

  .section-grid {
    display: grid;
    grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
    gap: 1rem;
  }

  .section-card {
    display: flex;
    flex-direction: column;
    gap: 0.5rem;
    padding: 1.1rem 1.25rem;
    border: 1px dashed var(--outline-variant);
    background: var(--surface-low);
    text-decoration: none;
    transition:
      background-color 120ms linear,
      border-color 120ms linear;
  }

  .section-card:hover {
    border: 1px solid var(--primary);
    background: var(--accent);
  }

  .card-index {
    font-family: var(--font-mono);
    font-size: 11px;
    font-weight: 500;
    letter-spacing: 0.08em;
    color: var(--on-surface-variant);
  }

  .card-title {
    font-family: var(--font-mono);
    font-size: 14px;
    font-weight: 500;
    letter-spacing: 0.06em;
    text-transform: uppercase;
    color: var(--on-surface);
  }

  .card-detail {
    flex: 1;
    font-size: 13px;
    line-height: 1.55;
    color: var(--on-surface-variant);
  }

  .card-open {
    display: inline-flex;
    align-items: center;
    gap: 0.3rem;
    margin-top: 0.75rem;
    padding-top: 0.75rem;
    border-top: 1px dashed var(--outline-variant);
    font-family: var(--font-mono);
    font-size: 11px;
    font-weight: 500;
    letter-spacing: 0.08em;
    color: var(--on-surface);
  }

  @media (max-width: 1023px) {
    .amp-grid {
      grid-template-columns: 1fr;
    }

    .amp-head {
      border-right: 0;
      border-bottom: 1px dashed var(--outline-variant);
      padding-right: 0;
      padding-bottom: 1.25rem;
    }
  }

  @media (max-width: 767px) {
    .amp-row {
      grid-template-columns: 1fr auto;
      grid-template-areas:
        "label value"
        "track track";
      row-gap: 0.4rem;
    }

    .amp-label {
      grid-area: label;
    }

    .amp-value {
      grid-area: value;
    }

    .amp-track {
      grid-area: track;
    }
  }
</style>
