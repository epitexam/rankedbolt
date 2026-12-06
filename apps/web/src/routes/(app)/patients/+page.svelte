<script lang="ts">
  import ViewLink from "#lib/components/atoms/ViewLink.svelte";
  import ListRow from "#lib/components/molecules/ListRow.svelte";
  import Panel from "#lib/components/organisms/Panel.svelte";
  import { patientDirectory as patients } from "#lib/mocks/patients.js";

  const count = String(patients.length).padStart(2, "0");
</script>

<svelte:head>
  <title>RANKEDBOLT — Patient List</title>
</svelte:head>

<h1 class="title">Patient List</h1>

<Panel title="ALL PATIENTS" index="01" count={count}>
  <ul class="rows">
    {#each patients as item (item.slug)}
      <li>
        <ListRow title={item.name} detail={item.detail} href={`/patients/${item.slug}`}>
          {#snippet trailing()}
            <ViewLink />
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
</style>
