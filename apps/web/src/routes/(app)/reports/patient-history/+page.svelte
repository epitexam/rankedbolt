<script lang="ts">
  import ListRow from "#lib/components/molecules/ListRow.svelte";
  import PageHeader from "#lib/components/organisms/PageHeader.svelte";
  import Panel from "#lib/components/organisms/Panel.svelte";
  import { patientHistory } from "#lib/mocks/reports.js";
</script>

<svelte:head>
  <title>RANKEDBOLT — Patient History</title>
</svelte:head>

<PageHeader
  eyebrow="[REPORT // ANNA K.]"
  title="Patient History"
  description="Chronology of sessions, alerts and benchmark updates."
/>

<div class="layout">
  <Panel title="TIMELINE — LAST 90 DAYS" index="01">
    <div class="timeline">
      {#each patientHistory as entry (entry.date + entry.title)}
        <ListRow title={entry.title} detail="{entry.date} — {entry.detail}" />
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

  .timeline :global(.row) {
    border-bottom: 1px dotted var(--outline);
  }

  .timeline :global(.row:last-child) {
    border-bottom: 0;
  }
</style>
