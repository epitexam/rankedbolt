<script lang="ts">
  import { createApiClient } from "@rankedbolt/api-client";
  import { onMount } from "svelte";
  import { PUBLIC_API_URL } from "$app/env/public";
  import Icon from "#lib/components/atoms/Icon.svelte";
  import Heatmap from "#lib/components/atoms/Heatmap.svelte";
  import TrendChart from "#lib/components/atoms/TrendChart.svelte";
  import ViewLink from "#lib/components/atoms/ViewLink.svelte";
  import Panel from "#lib/components/organisms/Panel.svelte";
  import ListRow from "#lib/components/molecules/ListRow.svelte";
  import StageFlow from "#lib/components/molecules/StageFlow.svelte";
  import { timeToInsightTrend, upcomingWeek } from "#lib/mocks/charts.js";
  import { lowRatedCompanies, pendingModeration } from "#lib/mocks/companies.js";

  const api = createApiClient(PUBLIC_API_URL);
  let status = $state("loading...");

  onMount(async () => {
    const { data, error } = await api.health.get();
    status = error ? "unavailable" : data.status;
  });

  const quickAccess: { icon: "plus" | "chevrons-right"; label: string }[] = [
    { icon: "plus", label: "ADD COMPANY" },
    { icon: "chevrons-right", label: "ALL COMPANIES" },
    { icon: "chevrons-right", label: "GENERATE REPORT" },
    { icon: "chevrons-right", label: "IMPORT REVIEWS" },
  ];

  const pipelineStages = [
    { label: "RECEIVED", count: "12", active: false },
    { label: "SCREENING", count: "05", active: true },
    { label: "PUBLISHED", count: "31", active: false },
  ];

  const schedule = ["01:00 PM", "02:15 PM", "03:10 PM", "04:20 PM"];

  const days = ["MO", "TU", "WE", "TH", "FR", "SA", "SU"];

  const results = [
    { value: "01", label: "FLAGGED", tone: "plain" as const },
    { value: "04", label: "LOW-RATED", tone: "sage" as const },
    { value: "02", label: "NOMINAL", tone: "plain" as const },
  ];

  const readyCount = String(pendingModeration.length).padStart(2, "0");
  const lowRatedCount = String(lowRatedCompanies.length).padStart(2, "0");
</script>

<svelte:head>
  <title>RANKEDBOLT — Dashboard</title>
</svelte:head>

<div class="overview">
  <div>
    <h1>Today's Overview</h1>
    <p class="greeting">Hello, Moderator! You have 3 low-rated alerts.</p>
  </div>
  <div class="chips">
    <span class="chip sage">3 LOW-RATED ALERTS</span>
    <span class="chip sage">7 NEW REVIEWS READY</span>
    <span class="chip ink">TODAY <Icon name="chevron-down" size={11} /></span>
    <span class="chip plain">API: {status}</span>
  </div>
</div>

<div class="columns">
  <Panel title="QUICK ACCESS" index="01" tone="ink">
    <ul class="quick">
      {#each quickAccess as item (item.label)}
        <li>
          <span class="quick-icon"><Icon name={item.icon} size={12} /></span>
          {item.label}
        </li>
      {/each}
    </ul>
  </Panel>

  <Panel title="PENDING MODERATION" index="02" count={readyCount} scroll="300px">
    <ul class="rows">
      {#each pendingModeration as item (item.slug)}
        <li>
          <ListRow title={item.name} href={`/companies/${item.slug}`}>
            {#snippet trailing()}
              <ViewLink />
            {/snippet}
          </ListRow>
        </li>
      {/each}
    </ul>
  </Panel>

  <Panel title="LOW-RATED COMPANIES" index="03" count={lowRatedCount} scroll="300px">
    <ul class="rows">
      {#each lowRatedCompanies as item (item.slug)}
        <li>
          <ListRow title={item.name} detail={item.detail} href={`/companies/${item.slug}`}>
            {#snippet trailing()}
              <ViewLink />
            {/snippet}
          </ListRow>
        </li>
      {/each}
    </ul>
  </Panel>

  <Panel title="TIME TO INSIGHT" index="04" tone="sage">
    {#snippet aside()}
      <span class="insight-aside">WEEKLY AVERAGE</span>
    {/snippet}
    <p class="insight-value">2.4 <span>DAYS</span></p>
    <TrendChart points={timeToInsightTrend.points} labels={timeToInsightTrend.labels} />
  </Panel>
</div>

<div class="bottom">
  <Panel title="TODAY'S PIPELINE" index="05">
    <StageFlow stages={pipelineStages} />
    <ul class="schedule">
      <li>
        <span class="slot active">10:00 AM – 10:30 AM</span>
      </li>
      {#each schedule as time (time)}
        <li class="slot-row">{time}</li>
      {/each}
    </ul>
  </Panel>

  <Panel title="UPCOMING WEEK" index="06">
    <div class="week-plot">
      <Heatmap matrix={upcomingWeek.matrix} legend={upcomingWeek.legend} rowLabels={upcomingWeek.rowLabels} />
    </div>
    <div class="day-labels">
      {#each days as day (day)}
        <span>{day}</span>
      {/each}
    </div>
  </Panel>

  <Panel title="TODAY'S RESULTS" index="07">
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
    font-size: 32px;
    line-height: 38px;
    font-weight: 400;
    letter-spacing: -0.3px;
    color: var(--on-surface);
  }

  .greeting {
    margin: 0.4rem 0 0;
    font-size: 15px;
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
    gap: 0.35rem;
    padding: 0.4rem 0.9rem;
    border-radius: var(--radius-pill);
    font-family: var(--font-mono);
    font-size: 13px;
    font-weight: 500;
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
    grid-template-columns: 1fr 1.2fr 1.2fr 1.3fr;
    gap: 1rem;
    align-items: stretch;
  }

  .columns :global(.panel) {
    min-width: 0;
  }

  .quick {
    display: flex;
    flex-direction: column;
    flex: 1;
    margin: 0;
    padding: 0;
    list-style: none;
  }

  .quick li {
    display: flex;
    flex: 1;
    align-items: center;
    gap: 0.6rem;
    margin: 0 -0.75rem;
    padding: 0.6rem 0.75rem;
    border-bottom: 1px solid var(--outline-variant);
    font-family: var(--font-mono);
    font-size: 12px;
    font-weight: 500;
    letter-spacing: 0.06em;
    text-transform: uppercase;
    transition: background-color 120ms linear;
  }

  .quick li:hover {
    background: var(--surface-container);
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
    font-size: 13px;
  }

  .rows {
    display: flex;
    flex-direction: column;
    flex: 1;
    margin: 0;
    padding: 0;
    list-style: none;
  }

  .rows li {
    display: flex;
    flex: 1;
  }

  .rows li :global(.view svg) {
    transition: transform 120ms ease;
  }

  .rows li:hover :global(.view svg) {
    transform: translateX(2px);
  }

  .insight-aside {
    font-family: var(--font-mono);
    font-size: 11px;
    font-weight: 500;
    letter-spacing: 0.08em;
    text-transform: uppercase;
    color: var(--on-surface-variant);
  }

  .insight-value {
    margin: 0.25rem 0 0.5rem;
    font-family: var(--font-display);
    font-size: 30px;
    font-weight: 500;
    line-height: 1;
    color: var(--on-surface);
  }

  .insight-value span {
    font-size: 14px;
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
    display: flex;
    flex-direction: column;
    flex: 1;
    margin: 0;
    padding: 1rem 0 0;
    border-top: 1px dashed var(--outline-variant);
    list-style: none;
  }

  .schedule li {
    display: flex;
    flex: 1;
    align-items: center;
    padding: 0.7rem 0;
    border-bottom: 1px dashed var(--outline-variant);
    font-family: var(--font-mono);
    font-size: 13px;
    font-weight: 500;
    color: var(--on-surface);
  }

  .schedule li:last-child {
    border-bottom: 0;
  }

  .slot {
    display: inline-flex;
    padding: 0.45rem 0.9rem;
    border-radius: var(--radius-pill);
    background: var(--surface-container);
    font-size: 13px;
    font-weight: 500;
    letter-spacing: 0.04em;
  }

  .slot.active {
    background: var(--primary);
    color: var(--on-primary);
  }

  .week-plot {
    display: flex;
    flex-direction: column;
    flex: 1;
    min-height: 240px;
  }

  .day-labels {
    display: flex;
    justify-content: space-around;
    margin-top: 0.5rem;
    font-family: var(--font-mono);
    font-size: 11px;
    font-weight: 500;
    letter-spacing: 0.06em;
    color: var(--on-surface-variant);
  }

  .day-labels span {
    flex: 1;
    text-align: center;
  }

  .results {
    display: flex;
    flex-direction: column;
    flex: 1;
    margin: 0;
    padding: 0;
    list-style: none;
    gap: 0.6rem;
  }

  .result {
    display: flex;
    flex: 1;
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
    font-weight: 500;
    line-height: 1;
  }

  .result-label {
    font-family: var(--font-mono);
    font-size: 12px;
    font-weight: 500;
    letter-spacing: 0.08em;
    text-transform: uppercase;
    color: var(--on-surface-variant);
  }

  .columns :global(.panel:nth-child(2)),
  .bottom :global(.panel:nth-child(2)) {
    animation-delay: 50ms;
  }

  .columns :global(.panel:nth-child(3)),
  .bottom :global(.panel:nth-child(3)) {
    animation-delay: 100ms;
  }

  .columns :global(.panel:nth-child(4)) {
    animation-delay: 150ms;
  }

  @media (max-width: 1279px) {
    .columns {
      grid-template-columns: repeat(2, minmax(0, 1fr));
    }

    .bottom {
      grid-template-columns: repeat(2, minmax(0, 1fr));
    }

    .bottom :global(.panel:nth-child(2)) {
      grid-column: 1 / -1;
    }
  }

  @media (max-width: 767px) {
    h1 {
      font-size: 24px;
      line-height: 28px;
    }

    .columns,
    .bottom {
      grid-template-columns: 1fr;
      gap: 0.75rem;
    }

    .bottom :global(.panel:nth-child(2)) {
      grid-column: auto;
    }
  }
</style>
