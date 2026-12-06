<script lang="ts">
  import ViewLink from "#lib/components/atoms/ViewLink.svelte";
  import ListRow from "#lib/components/molecules/ListRow.svelte";
  import Panel from "#lib/components/organisms/Panel.svelte";
  import { companyDirectory as companies } from "#lib/mocks/companies.js";

  const count = String(companies.length).padStart(2, "0");
</script>

<svelte:head>
  <title>RANKEDBOLT — Company List</title>
</svelte:head>

<h1 class="title">Company List</h1>

<Panel title="ALL COMPANIES" index="01" count={count} scroll="560px">
  <ul class="rows">
    {#each companies as item (item.slug)}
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

<style>
  .title {
    margin: 0;
    font-family: var(--font-display);
    font-size: 26px;
    line-height: 30px;
    font-weight: 600;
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
