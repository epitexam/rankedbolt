<script lang="ts">
  import { createApiClient } from "@rankedbolt/api-client";
  import { onMount } from "svelte";
  import { PUBLIC_API_URL } from "$app/env/public";
  import Heatmap from "#lib/components/atoms/Heatmap.svelte";
  import TrendChart from "#lib/components/atoms/TrendChart.svelte";
  import Panel from "#lib/components/organisms/Panel.svelte";
  import ListRow from "#lib/components/molecules/ListRow.svelte";

  const api = createApiClient(PUBLIC_API_URL);
  let status = $state("loading...");

  onMount(async () => {
    const { data, error } = await api.health.get();
    status = error ? "unavailable" : data.status;
  });

  const quickAccess = [
    { icon: "+", label: "NEW APPOINTMENT" },
    { icon: "»", label: "ALL PATIENTS" },
    { icon: "»", label: "GENERATE REPORT" },
    { icon: "»", label: "ORDER KITS" },
  ];

  const readyForReview = [
    { slug: "emily-smith", name: "EMILY SMITH" },
    { slug: "olivia-chen", name: "OLIVIA CHEN" },
    { slug: "ben-carter", name: "BEN CARTER" },
    { slug: "olivia-johnson", name: "OLIVIA JOHNSON" },
    { slug: "olivia-smith", name: "OLIVIA SMITH" },
  ];

  const highRisk = [
    { slug: "anna-k", name: "ANNA K.", condition: "LUNG RISK: HIGH" },
    { slug: "david-l", name: "DAVID L.", condition: "METABOLIC SHIFT" },
    { slug: "maria-g", name: "MARIA G.", condition: "INFLAMMATORY SPIKE" },
  ];

  const schedule = ["01:00 PM", "02:15 PM", "03:10 PM", "04:20 PM"];

  const days = ["MO", "TU", "WE", "TH", "FR", "SA", "SU"];

  const weekMatrix = [
    [1, 2, 0, 3, 3, 0, 0],
    [2, 1, 1, 2, 3, 0, 0],
    [0, 2, 3, 1, 2, 1, 0],
    [0, 1, 2, 2, 1, 0, 0],
  ];

  const weekLegend = [
    { label: "AVAILABLE", shade: 0 as const },
    { label: "2 PATIENTS", shade: 1 as const },
    { label: "3 PATIENTS", shade: 2 as const },
    { label: "FULLY BOOKED", shade: 3 as const },
  ];

  const results = [
    { value: "01", label: "CAUTION", tone: "plain" as const },
    { value: "04", label: "HIGH RISK", tone: "sage" as const },
    { value: "02", label: "NORMAL", tone: "plain" as const },
  ];
</script>

<svelte:head>
  <title>PULMIFY — Dashboard</title>
</svelte:head>

<div class="overview">
  <div>
    <h1>Today's Overview</h1>
    <p class="greeting">Hello, Dr. Chen! You have 3 high-risk alerts.</p>
  </div>
  <div class="chips">
    <span class="chip sage">3 HIGH-RISK ALERTS</span>
    <span class="chip sage">7 NEW RESULTS READY</span>
    <span class="chip ink">TODAY ▾</span>
    <span class="chip plain">API: {status}</span>
  </div>
</div>

<div class="columns">
  <Panel title="QUICK ACCESS" tone="ink">
    <ul class="quick">
      {#each quickAccess as item (item.label)}
        <li>
          <span class="quick-icon">{item.icon}</span>
          {item.label}
        </li>
      {/each}
    </ul>
  </Panel>

  <Panel title="READY FOR REVIEW" count="05">
    <ul class="rows">
      {#each readyForReview as item (item.slug)}
        <li>
          <ListRow title={item.name} href={`/patients/${item.slug}`}>
            {#snippet trailing()}
              <span class="view">VIEW →</span>
            {/snippet}
          </ListRow>
        </li>
      {/each}
    </ul>
  </Panel>

  <Panel title="HIGH-RISK PATIENTS" count="03">
    <ul class="rows">
      {#each highRisk as item (item.slug)}
        <li>
          <ListRow title={item.name} detail={item.condition} href={`/patients/${item.slug}`}>
            {#snippet trailing()}
              <span class="view">VIEW →</span>
            {/snippet}
          </ListRow>
        </li>
      {/each}
    </ul>
  </Panel>

  <Panel title="TIME TO INSIGHT" tone="sage">
    {#snippet aside()}
      <span class="insight-aside">WEEKLY AVERAGE</span>
    {/snippet}
    <p class="insight-value">2.4 <span>DAYS</span></p>
    <TrendChart points={[8, 12, 9, 14, 11, 16, 13]} labels={["M", "T", "W", "T", "F", "S", "S"]} />
  </Panel>
</div>

<div class="bottom">
  <Panel title="TODAY'S SCHEDULE">
    <ul class="schedule">
      <li>
        <span class="slot active">10:00 AM – 10:30 AM</span>
      </li>
      {#each schedule as time (time)}
        <li class="slot-row">{time}</li>
      {/each}
    </ul>
  </Panel>

  <Panel title="UPCOMING WEEK">
    <Heatmap matrix={weekMatrix} legend={weekLegend} />
    <div class="day-labels">
      {#each days as day (day)}
        <span>{day}</span>
      {/each}
    </div>
  </Panel>

  <Panel title="TODAY'S RESULTS">
    <ul class="results">
      {#each results as item (item.label)}
        <li class="result {item.tone}">
          <span class="result-value">{item.value}</span>
          <span class="result-label">{item.label}</span>
        </li>
      {/each}
    </ul>
  </Panel>
</div>

<style>
  .overview {
    display: flex;
    align-items: flex-end;
    justify-content: space-between;
    flex-wrap: wrap;
    gap: 1rem;
    padding: 0.5rem 0.25rem 0;
  }

  h1 {
    margin: 0;
    font-family: var(--font-display);
    font-size: 30px;
    line-height: 34px;
    font-weight: 700;
    letter-spacing: -0.01em;
    color: var(--on-surface);
  }

  .greeting {
    margin: 0.4rem 0 0;
    font-size: 14px;
    color: var(--on-surface-variant);
  }

  .chips {
    display: flex;
    align-items: center;
    flex-wrap: wrap;
    gap: 0.5rem;
  }

  .chip {
    display: inline-flex;
    align-items: center;
    padding: 0.4rem 0.9rem;
    border-radius: var(--radius-pill);
    font-family: var(--font-body);
    font-size: 11px;
    font-weight: 700;
    letter-spacing: 0.06em;
    text-transform: uppercase;
    white-space: nowrap;
  }

  .chip.sage {
    background: var(--accent);
    color: var(--primary);
  }

  .chip.ink {
    background: var(--primary);
    color: var(--on-primary);
  }

  .chip.plain {
    background: var(--surface);
    color: var(--on-surface-variant);
  }

  .columns {
    display: grid;
    grid-template-columns: 1.1fr 1fr 1.1fr 1fr;
    gap: 1rem;
    align-items: stretch;
  }

  .columns :global(.panel) {
    min-width: 0;
  }

  .quick {
    margin: 0;
    padding: 0;
    list-style: none;
  }

  .quick li {
    display: flex;
    align-items: center;
    gap: 0.6rem;
    padding: 0.6rem 0;
    border-bottom: 1px solid var(--outline-variant);
    font-size: 12px;
    font-weight: 600;
    letter-spacing: 0.06em;
    text-transform: uppercase;
  }

  .quick li:last-child {
    border-bottom: 0;
  }

  .quick-icon {
    display: inline-flex;
    align-items: center;
    justify-content: center;
    width: 20px;
    height: 20px;
    border-radius: var(--radius-pill);
    background: rgb(244 247 236 / 14%);
    font-size: 11px;
  }

  .rows {
    margin: 0;
    padding: 0;
    list-style: none;
  }

  .view {
    font-size: 10px;
    font-weight: 700;
    letter-spacing: 0.08em;
    text-transform: uppercase;
    color: var(--primary);
    white-space: nowrap;
  }

  .insight-aside {
    font-size: 9px;
    font-weight: 700;
    letter-spacing: 0.08em;
    text-transform: uppercase;
    color: var(--on-surface-variant);
  }

  .insight-value {
    margin: 0.25rem 0 0.5rem;
    font-family: var(--font-display);
    font-size: 30px;
    font-weight: 700;
    line-height: 1;
    color: var(--on-surface);
  }

  .insight-value span {
    font-size: 13px;
    letter-spacing: 0.06em;
    color: var(--on-surface-variant);
  }

  .bottom {
    display: grid;
    grid-template-columns: 1fr 1.6fr 1fr;
    gap: 1rem;
    align-items: stretch;
  }

  .bottom :global(.panel) {
    min-width: 0;
  }

  .schedule {
    margin: 0;
    padding: 0;
    list-style: none;
  }

  .schedule li {
    padding: 0.55rem 0;
    border-bottom: 1px dotted var(--outline);
    font-size: 13px;
    font-weight: 600;
    color: var(--on-surface);
  }

  .schedule li:last-child {
    border-bottom: 0;
  }

  .slot {
    display: inline-flex;
    padding: 0.45rem 0.9rem;
    border-radius: var(--radius-pill);
    background: var(--accent-strong);
    font-size: 12px;
    font-weight: 700;
    letter-spacing: 0.04em;
  }

  .slot.active {
    background: var(--primary);
    color: var(--on-primary);
  }

  .day-labels {
    display: flex;
    justify-content: space-around;
    margin-top: 0.5rem;
    font-size: 10px;
    font-weight: 700;
    letter-spacing: 0.06em;
    color: var(--on-surface-variant);
  }

  .day-labels span {
    flex: 1;
    text-align: center;
  }

  .results {
    margin: 0;
    padding: 0;
    list-style: none;
    display: flex;
    flex-direction: column;
    gap: 0.6rem;
  }

  .result {
    display: flex;
    align-items: center;
    gap: 0.9rem;
    padding: 0.7rem 0.9rem;
    border-radius: var(--radius-sm);
    background: var(--surface-low);
  }

  .result.sage {
    background: var(--accent);
  }

  .result-value {
    font-family: var(--font-display);
    font-size: 24px;
    font-weight: 700;
    line-height: 1;
  }

  .result-label {
    font-size: 11px;
    font-weight: 700;
    letter-spacing: 0.08em;
    text-transform: uppercase;
    color: var(--on-surface-variant);
  }

  @media (max-width: 1023px) {
    .columns {
      grid-template-columns: repeat(2, 1fr);
    }

    .bottom {
      grid-template-columns: 1fr;
    }
  }

  @media (max-width: 767px) {
    h1 {
      font-size: 24px;
      line-height: 28px;
    }

    .columns {
      grid-template-columns: 1fr;
    }
  }
</style>
