<script lang="ts">
  import ListRow from "#lib/components/molecules/ListRow.svelte";
  import StatusChip from "#lib/components/atoms/StatusChip.svelte";
  import PageHeader from "#lib/components/organisms/PageHeader.svelte";
  import Panel from "#lib/components/organisms/Panel.svelte";
  import { activeRequests, analystNotes } from "#lib/mocks/reports.js";
</script>

<svelte:head>
  <title>RANKEDBOLT — Reviews & Moderation</title>
</svelte:head>

<PageHeader
  eyebrow="[COMPANY // NOVA SYSTEMS]"
  title="Reviews & Moderation"
  description="Analyst notes from the moderation team and currently active requests."
/>

<div class="layout">
  <Panel title="ANALYST NOTES" index="01" tone="sage" scroll="480px">
    <div class="notes">
      {#each analystNotes as note (note.date + note.title)}
        <ListRow title="{note.title} — {note.author}" detail="{note.date} — {note.detail}" />
      {/each}
    </div>
  </Panel>

  <Panel title="ACTIVE REQUESTS" index="02" scroll="480px">
    <div class="orders">
      {#each activeRequests as order (order.title)}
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
    border-bottom: 1px dashed var(--outline-variant);
  }

  .notes :global(.row:last-child),
  .orders :global(.row:last-child) {
    border-bottom: 0;
  }
</style>
