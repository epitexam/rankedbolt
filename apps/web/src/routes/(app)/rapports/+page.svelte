<script lang="ts">
import Stat from "#lib/components/atoms/Stat.svelte";
import StatusChip from "#lib/components/atoms/StatusChip.svelte";
import DataTable from "#lib/components/molecules/DataTable.svelte";
import ListRow from "#lib/components/molecules/ListRow.svelte";
import PageHeader from "#lib/components/organisms/PageHeader.svelte";
import Panel from "#lib/components/organisms/Panel.svelte";

const sections = [
  { id: "synthese", label: "SYNTHÈSE" },
  { id: "volumes", label: "VOLUMES" },
  { id: "regions", label: "RÉGIONS" },
  { id: "attention", label: "POINTS D'ATTENTION" },
];

const summary = [
  { value: "24", label: "Analyses cette semaine", tone: "neutral" as const },
  { value: "92 %", label: "Précision du scoring", tone: "normal" as const },
  { value: "2 j", label: "Délai moyen d'analyse", tone: "neutral" as const },
  { value: "07", label: "Résultats à relire", tone: "caution" as const },
];

const volumes = [
  { label: "Semaine 49", detail: "Classements traités", value: "08" },
  { label: "Semaine 48", detail: "Classements traités", value: "06" },
  { label: "Semaine 47", detail: "Classements traités", value: "05" },
  { label: "Semaine 46", detail: "Classements traités", value: "05" },
];

const regions = [
  { name: "Nord", rankings: "12", entries: "48", status: "STABLE", tone: "normal" as const },
  { name: "Sud", rankings: "09", entries: "31", status: "STABLE", tone: "normal" as const },
  { name: "Est", rankings: "07", entries: "22", status: "À SURVEILLER", tone: "caution" as const },
  { name: "Ouest", rankings: "10", entries: "35", status: "STABLE", tone: "normal" as const },
];

const attention = [
  { title: "Données Est incomplètes", detail: "3 saisies en attente depuis 5 jours" },
  { title: "Écarts répétés Sud", detail: "2 variations supérieures à 10 points" },
  { title: "Fraîcheur T3", detail: "Dernière source intégrée il y a 9 jours" },
];
</script>

<svelte:head>
  <title>Rapports — Ranked-Bolt</title>
</svelte:head>

<PageHeader
  eyebrow="ANALYSE"
  title="Rapports"
  description="Synthèse des volumes, écarts et points d'attention de la période."
>
  {#snippet actions()}
    <StatusChip tone="neutral">CETTE SEMAINE</StatusChip>
    <StatusChip tone="neutral">DONNÉES DE DÉMONSTRATION</StatusChip>
  {/snippet}
</PageHeader>

<nav class="subnav" aria-label="Sections du rapport">
  {#each sections as section (section.id)}
    <a class="subnav-link" href="#{section.id}">{section.label}</a>
  {/each}
</nav>

<div class="layout">
  <Panel title="Synthèse" count="4">
    <div class="stats">
      {#each summary as item (item.label)}
        <Stat value={item.value} label={item.label} tone={item.tone} />
      {/each}
    </div>
  </Panel>

  <Panel title="Volumes d'analyses">
    <ul class="rows">
      {#each volumes as volume (volume.label)}
        <li>
          <ListRow title={volume.label} detail={volume.detail}>
            {#snippet trailing()}
              <span class="metric">{volume.value}</span>
            {/snippet}
          </ListRow>
        </li>
      {/each}
    </ul>
  </Panel>

  <Panel title="Classements par région" count={regions.length}>
    <DataTable columns={["Région", "Classements", "Entrées", "Tendance"]} items={regions}>
      {#snippet row(region: (typeof regions)[number])}
        <td class="cell-name">{region.name}</td>
        <td>{region.rankings}</td>
        <td>{region.entries}</td>
        <td><StatusChip tone={region.tone}>{region.status}</StatusChip></td>
      {/snippet}
    </DataTable>
  </Panel>

  <Panel title="Points d'attention" count="0{attention.length}" tone="accent">
    <ul class="rows">
      {#each attention as item (item.title)}
        <li>
          <ListRow title={item.title} detail={item.detail} />
        </li>
      {/each}
    </ul>
  </Panel>
</div>

<style>
  .subnav {
    display: flex;
    align-items: center;
    flex-wrap: wrap;
    gap: 0.25rem;
    padding: 0.25rem 0;
  }

  .subnav-link {
    padding: 0.3rem 0.75rem;
    border-radius: var(--radius-pill);
    font-family: var(--font-body);
    font-size: 11px;
    font-weight: 600;
    letter-spacing: 0.06em;
    text-transform: uppercase;
    text-decoration: none;
    color: var(--on-surface-variant);
    transition:
      background-color 120ms linear,
      color 120ms linear;
  }

  .subnav-link:hover {
    background: var(--accent);
    color: var(--primary);
  }

  .layout {
    display: flex;
    flex-direction: column;
    gap: 1rem;
  }

  .stats {
    display: grid;
    grid-template-columns: repeat(4, 1fr);
    gap: 0.75rem;
  }

  .rows {
    margin: 0;
    padding: 0;
    list-style: none;
  }

  .metric {
    font-family: var(--font-body);
    font-size: 13px;
    font-weight: 700;
    color: var(--primary);
  }

  .cell-name {
    font-weight: 600;
  }

  @media (max-width: 767px) {
    .stats {
      grid-template-columns: repeat(2, 1fr);
    }
  }
</style>
