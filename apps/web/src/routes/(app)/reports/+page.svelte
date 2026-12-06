<script lang="ts">
  import BarsChart from "#lib/components/atoms/BarsChart.svelte";
  import Heatmap from "#lib/components/atoms/Heatmap.svelte";
  import StatusChip from "#lib/components/atoms/StatusChip.svelte";
  import TrendChart from "#lib/components/atoms/TrendChart.svelte";
  import Panel from "#lib/components/organisms/Panel.svelte";

  const subnav = [
    "OVERVIEW",
    "BIOMARKER DETAILS",
    "LUNG FUNCTION",
    "ANALYTICS",
    "RISK SIMULATOR",
    "PATIENT HISTORY",
    "NOTES & ORDERS",
  ];

  const aldehydeTrend = [
    { label: "J", value: 42 },
    { label: "F", value: 46 },
    { label: "M", value: 51 },
    { label: "A", value: 55 },
    { label: "M", value: 62 },
    { label: "J", value: 68 },
    { label: "J", value: 74 },
    { label: "A", value: 79 },
    { label: "S", value: 84 },
    { label: "O", value: 88 },
    { label: "N", value: 93 },
    { label: "D", value: 97 },
  ];

  const volatility = [
    [1, 2, 3, 2, 1, 0, 1],
    [2, 3, 2, 3, 2, 1, 0],
    [1, 2, 3, 3, 2, 1, 1],
    [0, 1, 2, 3, 2, 1, 0],
  ];
</script>

<svelte:head>
  <title>PULMIFY — Deep Dive Analytics</title>
</svelte:head>

<nav class="subnav" aria-label="Analytics sections">
  {#each subnav as section, index (section)}
    <a class="subnav-link" class:active={index === 3} href="#analytics">{section}</a>
  {/each}
</nav>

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
      <Heatmap
        matrix={volatility}
        legend={[
          { label: "LOW", shade: 0 },
          { label: "MODERATE", shade: 1 },
          { label: "HIGH", shade: 2 },
          { label: "CRITICAL", shade: 3 },
        ]}
      />
    </Panel>

    <Panel title="AI RISK SCORE: 90-DAY TREND">
      <TrendChart
        points={[38, 42, 40, 47, 45, 53, 58]}
        labels={["D-90", "D-60", "D-30", "TODAY"]}
      />
    </Panel>
  </div>

  <Panel title="PATIENT VISITS [FEMALES]">
    <BarsChart
      items={[
        { label: "18-29", value: 24 },
        { label: "30-39", value: 46 },
        { label: "40-49", value: 62 },
        { label: "50-59", value: 55 },
        { label: "60+", value: 38 },
      ]}
    />
  </Panel>
</div>

<style>
  .subnav {
    display: flex;
    align-items: center;
    flex-wrap: wrap;
    gap: 0.25rem;
    padding: 0.25rem 0;
  }

  .subnav-link {
    padding: 0.3rem 0.75rem;
    border-radius: var(--radius-pill);
    font-size: 11px;
    font-weight: 600;
    letter-spacing: 0.06em;
    text-transform: uppercase;
    text-decoration: none;
    color: var(--on-surface-variant);
    transition:
      background-color 120ms linear,
      color 120ms linear;
  }

  .subnav-link:hover {
    background: var(--accent);
    color: var(--primary);
  }

  .subnav-link.active {
    background: var(--primary);
    color: var(--on-primary);
  }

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
    align-items: start;
  }

  .pair {
    display: flex;
    flex-direction: column;
    gap: 1rem;
    min-width: 0;
  }

  .note {
    margin: 0 0 0.9rem;
    font-size: 12px;
    line-height: 1.5;
    color: var(--on-surface);
  }

  @media (max-width: 1023px) {
    .layout {
      grid-template-columns: 1fr;
    }
  }
</style>
