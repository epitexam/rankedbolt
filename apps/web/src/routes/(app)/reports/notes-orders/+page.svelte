<script lang="ts">
  import ListRow from "#lib/components/molecules/ListRow.svelte";
  import StatusChip from "#lib/components/atoms/StatusChip.svelte";
  import PageHeader from "#lib/components/organisms/PageHeader.svelte";
  import Panel from "#lib/components/organisms/Panel.svelte";
  import { activeOrders, clinicalNotes } from "#lib/mocks/reports.js";
</script>

<svelte:head>
  <title>RANKEDBOLT — Notes & Orders</title>
</svelte:head>

<PageHeader
  eyebrow="[REPORT // ANNA K.]"
  title="Notes & Orders"
  description="Clinical notes from the care team and currently active orders."
/>

<div class="layout">
  <Panel title="CLINICAL NOTES" index="01" tone="sage">
    <div class="notes">
      {#each clinicalNotes as note (note.date + note.title)}
        <ListRow title="{note.title} — {note.author}" detail="{note.date} — {note.detail}" />
      {/each}
    </div>
  </Panel>

  <Panel title="ACTIVE ORDERS" index="02">
    <div class="orders">
      {#each activeOrders as order (order.title)}
        <ListRow title={order.title} detail={order.detail}>
          {#snippet trailing()}
            <StatusChip tone={order.tone}>{order.status}</StatusChip>
          {/snippet}
        </ListRow>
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

  .notes :global(.row),
  .orders :global(.row) {
    border-bottom: 1px dotted var(--outline);
  }

  .notes :global(.row:last-child),
  .orders :global(.row:last-child) {
    border-bottom: 0;
  }
</style>
