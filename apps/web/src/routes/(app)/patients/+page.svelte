<script lang="ts">
  import Icon from "#lib/components/atoms/Icon.svelte";
  import ListRow from "#lib/components/molecules/ListRow.svelte";
  import Panel from "#lib/components/organisms/Panel.svelte";
  import { patientDirectory as patients } from "#lib/mocks/patients.js";
</script>

<svelte:head>
  <title>RANKEDBOLT — Patient List</title>
</svelte:head>

<h1 class="title">Patient List</h1>

<Panel title="ALL PATIENTS" count="0{patients.length}">
  <ul class="rows">
    {#each patients as item (item.slug)}
      <li>
        <ListRow title={item.name} detail={item.detail} href={`/patients/${item.slug}`}>
          {#snippet trailing()}
            <span class="view">VIEW <Icon name="arrow-right" size={11} /></span>
          {/snippet}
        </ListRow>
      </li>
    {/each}
  </ul>
</Panel>

<style>
  .title {
    margin: 0;
    font-family: var(--font-display);
    font-size: 26px;
    line-height: 30px;
    font-weight: 700;
    letter-spacing: -0.01em;
    color: var(--on-surface);
  }

  .rows {
    margin: 0;
    padding: 0;
    list-style: none;
  }

  .view {
    font-size: 12px;
    font-weight: 700;
    letter-spacing: 0.08em;
    text-transform: uppercase;
    color: var(--primary);
    white-space: nowrap;
  }
</style>
