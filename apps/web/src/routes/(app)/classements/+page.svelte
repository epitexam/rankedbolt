<script lang="ts">
import Button from "#lib/components/atoms/Button.svelte";
import Stat from "#lib/components/atoms/Stat.svelte";
import StatusChip from "#lib/components/atoms/StatusChip.svelte";
import ListRow from "#lib/components/molecules/ListRow.svelte";
import PageHeader from "#lib/components/organisms/PageHeader.svelte";
import Panel from "#lib/components/organisms/Panel.svelte";

const rankings = [
  { id: "mensuel", name: "Classement mensuel", detail: "12 entrées", status: "PRÊT", tone: "normal" as const },
  { id: "ligue-regionale", name: "Ligue régionale", detail: "8 entrées", status: "À RELIRE", tone: "caution" as const },
  { id: "coupe-printemps", name: "Coupe de printemps", detail: "21 entrées", status: "PRÊT", tone: "normal" as const },
  { id: "t3", name: "Rapport T3", detail: "5 entrées", status: "À RELIRE", tone: "caution" as const },
  { id: "hebdo", name: "Classement hebdo", detail: "9 entrées", status: "PRÊT", tone: "normal" as const },
];

const summary = [
  { value: "55", label: "Entrées suivies", tone: "neutral" as const },
  { value: "02", label: "À relire", tone: "caution" as const },
  { value: "03", label: "Prêts", tone: "normal" as const },
];
</script>

<svelte:head>
  <title>Classements — Ranked-Bolt</title>
</svelte:head>

<PageHeader
  eyebrow="SUIVI"
  title="Classements"
  description="Tous les classements suivis par votre espace, avec leur état de revue."
>
  {#snippet actions()}
    <StatusChip tone="neutral">DONNÉES DE DÉMONSTRATION</StatusChip>
    <Button compact variant="primary">NOUVELLE ANALYSE</Button>
  {/snippet}
</PageHeader>

<div class="layout">
  <div class="summary">
    {#each summary as item (item.label)}
      <Stat value={item.value} label={item.label} tone={item.tone} />
    {/each}
  </div>

  <Panel title="Classements suivis" count="0{rankings.length}">
    <ul class="rows">
      {#each rankings as item (item.id)}
        <li>
          <ListRow title={item.name} detail={item.detail} href={`/classements/${item.id}`}>
            {#snippet trailing()}
              <StatusChip tone={item.tone}>{item.status}</StatusChip>
            {/snippet}
          </ListRow>
        </li>
      {/each}
    </ul>
  </Panel>
</div>

<style>
  .layout {
    display: flex;
    flex-direction: column;
    gap: 1rem;
  }

  .summary {
    display: grid;
    grid-template-columns: repeat(3, 1fr);
    gap: 0.75rem;
  }

  .rows {
    margin: 0;
    padding: 0;
    list-style: none;
  }

  @media (max-width: 767px) {
    .summary {
      grid-template-columns: 1fr;
    }
  }
</style>
