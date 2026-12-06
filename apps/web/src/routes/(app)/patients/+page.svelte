<script lang="ts">
  import ListRow from "#lib/components/molecules/ListRow.svelte";
  import Panel from "#lib/components/organisms/Panel.svelte";

  const patients = [
    { slug: "anna-k", name: "ANNA K.", detail: "LUNG RISK: HIGH" },
    { slug: "david-l", name: "DAVID L.", detail: "METABOLIC SHIFT" },
    { slug: "maria-g", name: "MARIA G.", detail: "INFLAMMATORY SPIKE" },
    { slug: "emily-smith", name: "EMILY SMITH", detail: "READY FOR REVIEW" },
    { slug: "olivia-chen", name: "OLIVIA CHEN", detail: "READY FOR REVIEW" },
    { slug: "ben-carter", name: "BEN CARTER", detail: "READY FOR REVIEW" },
    { slug: "olivia-johnson", name: "OLIVIA JOHNSON", detail: "READY FOR REVIEW" },
    { slug: "olivia-smith", name: "OLIVIA SMITH", detail: "READY FOR REVIEW" },
  ];
</script>

<svelte:head>
  <title>PULMIFY — Patient List</title>
</svelte:head>

<h1 class="title">Patient List</h1>

<Panel title="ALL PATIENTS" count="0{patients.length}">
  <ul class="rows">
    {#each patients as item (item.slug)}
      <li>
        <ListRow title={item.name} detail={item.detail} href={`/patients/${item.slug}`}>
          {#snippet trailing()}
            <span class="view">VIEW →</span>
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
    font-size: 10px;
    font-weight: 700;
    letter-spacing: 0.08em;
    text-transform: uppercase;
    color: var(--primary);
    white-space: nowrap;
  }
</style>
