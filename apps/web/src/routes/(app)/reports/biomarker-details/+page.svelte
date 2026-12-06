<script lang="ts">
  import BarsChart from "#lib/components/atoms/BarsChart.svelte";
  import Heatmap from "#lib/components/atoms/Heatmap.svelte";
  import ListRow from "#lib/components/molecules/ListRow.svelte";
  import StatusChip from "#lib/components/atoms/StatusChip.svelte";
  import PageHeader from "#lib/components/organisms/PageHeader.svelte";
  import Panel from "#lib/components/organisms/Panel.svelte";
  import { biomarkerVolatility, sideBySideComparison } from "#lib/mocks/charts.js";
  import { biomarkerIndex } from "#lib/mocks/reports.js";
</script>

<svelte:head>
  <title>RANKEDBOLT — Biomarker Details</title>
</svelte:head>

<PageHeader
  eyebrow="[REPORT // ANNA K.]"
  title="Biomarker Details"
  description="Full breath panel values, 12-month volatility and cohort comparison."
/>

<div class="layout">
  <Panel title="BIOMARKER INDEX" index="01">
    <div class="matrix">
      {#each biomarkerIndex as entry (entry.label)}
        <ListRow title={entry.label} detail="{entry.value} — Δ {entry.delta} PPB VS. LAST PANEL">
          {#snippet trailing()}
            <StatusChip tone={entry.tone}>{entry.tone === "normal" ? "NOMINAL" : entry.tone === "caution" ? "DRIFT" : "CRITICAL"}</StatusChip>
          {/snippet}
        </ListRow>
      {/each}
    </div>
  </Panel>

  <Panel title="BIOMARKER VOLATILITY" index="02">
    <p class="mini-subtitle">12M HEATMAP</p>
    <Heatmap matrix={biomarkerVolatility.matrix} legend={biomarkerVolatility.legend} />
    <p class="note">
      HEATMAP SHOWS ALDEHYDE/PENTANE SHIFT SINCE Q3, BUT STABLE METABOLIC MARKERS. ISSUE POINTS TO
      OXIDATIVE STRESS AND INFLAMMATION.
    </p>
  </Panel>

  <Panel title="SIDE-BY-SIDE COMPARISON" index="03">
    <BarsChart items={sideBySideComparison} />
  </Panel>
</div>

<style>
  .layout {
    display: flex;
    flex-direction: column;
    gap: 1rem;
    min-width: 0;
  }

  .matrix {
    display: grid;
    grid-template-columns: repeat(auto-fit, minmax(420px, 1fr));
    gap: 0 2rem;
  }

  .mini-subtitle {
    margin: 0 0 0.75rem;
    font-family: var(--font-mono);
    font-size: 12px;
    font-weight: 700;
    letter-spacing: 0.08em;
    text-transform: uppercase;
    color: var(--on-surface-variant);
  }

  .note {
    max-width: 68ch;
    margin: 0.9rem 0 0;
    font-size: 13px;
    line-height: 1.65;
    color: var(--on-surface-variant);
  }
</style>
